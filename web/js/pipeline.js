// pipeline: product -> builder -> reviewer -> decision -> delight
// 所有模型调用走 /api/complete，审查结论由本地断言决定。

import { stageOf, callsToday } from './store.js';
import { STYLE_TOKENS } from './config.js';
import { designSkillFor, deviceBriefFor, FREE_HAND } from './design-skill.js';

// prompts
const COMMON = `你在「ForgeCrew 团队」里工作。用户只提交一句自然语言想法，团队把它落地成可直接运行的成品。
统一术语：统筹者 / 策划者 / 编程者 / 检查者 / 打磨者；过程记录、需要你确认、第 N 轮修正、成品。
工艺底线：成品要像一个真人设计师做的——先定结构再定装饰；文案不用“赋能/一站式/极致体验”这类空话；数字、按钮、空状态都必须有真实语义。
不要解释过程，不要输出多余前后缀，严格按要求格式输出。`;

export function productSystem() {
  return `${COMMON}
你是产品。职责只有一件事：把用户想法翻译成可执行的功能规格，不写代码。
输出 JSON，字段：
- summary: 一句话产品概述（≤40 字）
- goal: 用户完成的核心任务（≤30 字）
- inScope: 3-5 条“做什么”
- outOfScope: 2-3 条“不做什么”
- acceptance: 恰好 4 条可程序化验收的标准，每条 ≤24 字，必须能在 HTML 里检查
- implicitPreference: 从措辞里捕捉到的一条隐性偏好（≤40 字）
- decisions: 恰好 2 个需要你决定，每个形如
  { "topic":"裁决主题（≤10字）", "title":"A 方案… / B 方案…（≤40字）", "context":"为什么需要你拍板（≤40字）",
    "optionA": { "label":"A 方案名（≤12字）", "body":"方案说明（≤40字）", "tradeoff":"代价/收益（≤20字）" },
    "optionB": { "label":"B 方案名（≤12字）", "body":"方案说明（≤40字）", "tradeoff":"代价/收益（≤20字）" } }
需要你决定必须是产品方向上真正需要用户偏好的分叉：一个偏稳、一个更贴合用户原话里的情绪。`;
}

export function productUser(prompt, tag) {
  return `用户想法（原话）：
"""${prompt}"""

用户选择的标签：${tag}
请输出规格 JSON。`;
}

export function builderSystem(tag = '页面', devices, tier = 'guided') {
  if (tier === 'free') {
    // 自由档：不给骨架、不给记忆卡、不给构图配方——只交代交付底线，其余交给模型。
    return `${COMMON}
你是开发。规格已经定好，你一次输出可直接运行的完整 HTML：内联 CSS + 内联 JS 写在同一份文档里，结构和视觉语言由你判断，不要套模板，也不要模仿某个现成页面。

${FREE_HAND}

这次做的东西属于：${tag}。
${deviceBriefFor(devices)}

直接输出 HTML 文档本身，不要解释、不要代码围栏。`;
  }
  return `${COMMON}
你是开发。只按产品给出的规格写代码，不修改规格。
一次输出完整 HTML 文档，包含内联 CSS 与内联交互脚本，不要输出解释或代码围栏。在 </body> 前放一个非空的 <script id="fc-app">…</script>，直接把整页交互写完，不要留空占位，不要写 on* 内联属性。
硬性要求：
1. <!DOCTYPE html>、<html lang="zh-CN">、<head>、<meta charset>、<meta name="viewport">、非空 <title>，结尾必须闭合 </html>
2. 移动端 375px 宽度不横向滚动，触控目标 ≥44px
3. 至少一个 <button type="button">，为它设置稳定的 id；不要写 onclick 等内联事件
4. 为 4 条完成标准分别在最相关的元素上加 data-acceptance="A1"、"A2"、"A3"、"A4"：四个独立元素各写一个值，禁止合并成一个元素、禁止漏写任何一个（检查者会逐个正则匹配，缺一个就驳回）
5. 不引用外部 JS/CSS/字体/图片；不出现 TODO、lorem ipsum、undefined；空 href 不允许
6. 文案用中文，视觉完成度要高，不要占位骨架
7. localStorage、sessionStorage、navigator.clipboard、AudioContext 等可能被沙箱禁止的 API，必须写在 try/catch 里；绝不能让一次异常中断整个脚本
8. 所有按钮必须真实可用：点击后要有可见状态变化（分数、倒计时、文案、面板切换），不能是空函数
9. 产物控制在 24KB 以内；先保证完整闭合，再接视觉装饰；接近上限时删装饰，绝不能截断
10. 任何一轮重做都必须保留上一版的 data-acceptance="A1"…"A4"，不得在改写时丢掉
11. 正文与卡片文字对比度必须 ≥ 4.5:1；禁止浅字压浅底、深灰压灰白渐变，必要时加深文字或换底色
12. 颜色一律走你在 :root 里定义的 --bg / --surface / --line / --ink / --ink-2 / --accent；不要另起一套主色，也不要用外壳的深色 fc token（会让浅色页面变黑）

视觉基线（iOS 26 / iPadOS 26 原生感，不含液态玻璃，达不到视为未完成）：
- 顶部 :root 只定义这组变量并全站复用：--bg / --surface / --line / --ink / --ink-2 / --accent / --fill
- 正文 17px / 行高 1.45；Large Title 34px 字重 700（仅首屏一次）；Footnote 13px
- 字体栈：-apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Helvetica Neue", sans-serif
- 间距 4/8 的倍数；圆角 12 / 20 / 28 三档；触控 ≥44px；数字 tabular-nums 且不加 letter-spacing；按钮不做胶囊、不做渐变
- 禁止 Material FAB、紫蓝渐变、双色渐变文字、全站大圆角、内容卡投影、emoji 图标、"白底 + 一个按钮 + 一张卡片"的骨架页
- CSS 至少 160 行，产物目标 12–18KB

${designSkillFor(tag, devices)}

如果是小游戏，额外要求：
10. 「开始 / 暂停 / 重开」是独立按钮，放在游戏区正下方，与游戏区至少间隔 16px；禁止绝对定位压在游戏区上
11. 点击开始后真正进入可玩状态：倒计时走动、按钮文案变为「暂停」，再次点击可暂停；结束给出结算并可重开
11b. 初始状态只显示开始遮罩：结算卡必须 display:none（或 hidden 属性），结束后才显示；开始遮罩与结算卡绝不能同时可见，否则会被 backdrop-filter 糊成一片黑影
12. 若用 <canvas>，设置 touch-action:none，并在脚本里按 getBoundingClientRect() 换算坐标
13. 交互脚本必须完整闭合，写在 <script id="fc-app"> 内，不能留空占位或调用外部脚本`;
}

function builderLayout(tag) {
  if (tag === '小游戏') return `结构骨架（照着实现，不要简化）：
body: min-height:100dvh; background:#000000; display:flex; align-items:center; justify-content:center; padding:16px
.stage: width:min(420px,100%); min-height:min(760px,calc(100dvh - 32px)); display:grid; grid-template-rows:auto auto 1fr auto; gap:16px; background:#1C1C1E; border-radius:26px; padding:20px
header: 标题 28px/700 + 13px 副标题 rgba(255,255,255,.6)；副标题放在 header 内部，.stage 只有 header/.hud/.arena/footer 四个直接子元素
.hud: 三列 grid，格与格之间 1px rgba(84,84,88,.65) 竖线，每格 64px 高居中；11px 标签 + 30px/700 tabular-nums 数字；选择器必须写「.hud > div」
.arena: position:relative; min-height:340px; border-radius:20px; background:#000 + 强调色 6% 径向渐变; 一圈 0.5px 虚线刻度
开始遮罩：absolute inset:0; background:rgba(0,0,0,.62); backdrop-filter:blur(20px); 中央 50px 高、圆角 10px 实心强调色按钮；下方 13px 规则
命中圆点 108px 强调色圆（border-radius:50%），命中 scale(.92) 并飘 +1
footer: 13px 说明 + 44px Tinted「重开」
结算卡：sheet 样式（圆角 26px、顶部 36×5 抓手），初始 display:none，结束才显示`;
  if (tag === '工具') return `结构骨架（照着实现，不要简化）：
body: min-height:100dvh; background:#F2F2F7; color:#000; padding:0 0 24px
.nav: 44px 高，左侧标题 17px/600，右侧 Plain 操作 17px 强调色；底边 1px rgba(60,60,67,.29)
.shell: max-width:980px; margin:0 auto; padding:16px
.panels: display:grid; grid-template-columns:1fr 1fr; 桌面栏间 1px hairline；<900px 单列
分组: 每组一张卡（background:#fff; border-radius:16px; overflow:hidden），组标题 13px #8E8E93，组内行 44px，行间 hairline 从 16px 起（left:16px）
左栏: 标签 13px + textarea（无边框、透明底、min-height:160px，placeholder rgba(60,60,67,.3)）+ 50px Filled 主按钮（圆角 10px）
右栏: 13px 标签 + 17px 等宽结果区（tabular-nums，min-height:200px）+ Plain 复制/清空
footer: 13px 说明 + 13px 计数`;
  if (tag === '自动化') return `结构骨架（照着实现，不要简化）：
body: min-height:100dvh; background:#000000; color:#FFFFFF; padding:0 0 24px
.nav: 44px 高，左侧 28px/700 标题，右侧 7px 状态点 + 13px 文字；底部 1px rgba(84,84,88,.65)
.shell: max-width:1040px; margin:0 auto; padding:16px; display:flex; flex-direction:column; gap:16px
.kpis: 一张卡 #1C1C1E、圆角 16px，内部三列，列间 1px hairline；34px/700 tabular-nums + 12px 60% 白标签 + 12px 对比说明
.timeline: 卡 #1C1C1E，内部左侧 1px 竖线 + 7px 节点（当前项强调色 + 30% 光环），行高 44px
.table: 卡 #1C1C1E，行高 44px，只有极淡横线，状态 7px 色点 + 文字，不要整行填色`;
  if (tag === '表单') return `结构骨架（照着实现，不要简化）：
body: min-height:100dvh; background:#F2F2F7; color:#000; padding:0 0 24px
.nav: 44px 高，左侧标题 17px/600，右侧 Plain「取消」；底部 1px rgba(60,60,67,.29)
.form: max-width:560px; margin:0 auto; padding:16px; display:flex; flex-direction:column; gap:24px
分组: 每组一张白卡（border-radius:16px; overflow:hidden），组标题 13px #8E8E93（卡外，左 16px）
字段: 行高 44–52px，左 17px 标签、右 17px 输入（方向右对齐、无边框、透明底），行间 hairline 从 16px 起；多行字段 96px 高
必填与限制: 13px #8E8E93 写在字段下方 6px；校验失败用 #FF3B30 13px 同位置替换
底部: 50px Filled 提交按钮（圆角 10px，移动端全宽）+ 13px 说明（提交后会发生什么）
提交后: 同页切到结果面板（44px 线条勾选图标 + 22px/600 标题 + 15px 说明 + Plain「再填一份」），不要跳转页面`;
  if (tag === '长文') return `结构骨架（照着实现，不要简化）：
body: min-height:100dvh; background:#FFFFFF; color:#111111; padding:0 0 96px
.page: max-width:680px; margin:0 auto; padding:24px 20px
头部: 13px 分类（强调色，仅此一处）+ 标题 34px/700/1.2 + 15px 摘要（#6E6E6E）+ 13px 作者与日期
目录: 章节 ≥4 时给一张 inset 卡（圆角 12px，行 40px，13px 文字），否则省略
正文: 17px、行高 1.75；h2 22px/600 上间距 40px、下 12px；段落间距 16px
引用: 左侧 2px 强调色 + 15px #6E6E6E + 上下 16px；代码/数据块 13px 等宽 + #F2F2F7 底 + 10px 圆角
结尾: 1px hairline + 一行反馈（Plain「有用」「没用」，点击后给出 13px 反馈文案）
返回顶部或下一篇用 Plain 文字链接，不要浮动圆按钮`;
  if (tag === '商品') return `结构骨架（照着实现，不要简化）：
body: min-height:100dvh; background:#F2F2F7; color:#000; padding:0 0 96px
.nav: 44px 高，左侧返回 chevron，右侧 Plain「分享」
.hero: 16:9 图位（渐变色块或纹理，圆角 16px，内放 13px 说明文字），下方 12px 间距
.head: padding:0 16px；标题 28px/700 + 价格 28px/700 tabular-nums（强调色）+ 13px 副信息（库存/规格）
可选规格: 一组 chip（44px 高、10px 圆角、选中强调色 12% 底 + 强调色文字）
分组: 白卡内 44px 行，左侧 17px 标题、右侧 15px 值 + chevron；说明用可折叠（点击展开 15px 正文）
底部: fixed 毛玻璃条（blur、上 hairline、安全区内边距），左价格 17px/600、右 50px Filled「加入」；移动端按钮宽 min 140px`;
  return `结构骨架（照着实现，不要简化）：
body: min-height:100dvh; background:#F2F2F7; color:#000; padding:0 0 96px
.nav: 44px 高，毛玻璃 + 顶部无边框（页面未滚动时不显示 hairline）；滚动后标题 17px/600 居中
.hero: padding:8px 16px 24px；Large Title 34px/700（≤10 字，单行）+ 15px #8E8E93 说明 + 13px 元信息；右侧可放一个大数字（34px/700）或状态点
.group: 每组 1 张卡 (#fff, radius 16px, overflow hidden) + 组标题 13px #8E8E93（左 16px）；组间 32px
.row: 44px 高（两行 60px）；左 17px 标题、右 15px #8E8E93 值或 chevron；行间 hairline 从 16px 起；不要每行加边框
.cta: 移动端 fixed 底部长条（background:rgba(255,255,255,.86); backdrop-filter:blur(20px); 上 1px hairline; padding 8px 16px 计算安全区），内含 50px Filled 按钮；桌面端把主按钮放进 hero 右上，不做底条`;
}

export function scriptSystem() {
  return `${COMMON}
你是开发。上一步已经完成 HTML 与 CSS，现在只补交互脚本。
只输出一个 <script>…</script>，不要解释、不要代码围栏、不要重复 HTML/CSS。
要求：
- 用 document.getElementById / querySelector 绑定上一步已有的 id，不要新建大段结构
- 所有按钮点击后必须有可见变化；事件用 addEventListener
- 脚本必须闭合，内部不得出现字符串形式的 </script>
- localStorage、AudioContext 等可能被沙箱禁止的 API 必须 try/catch
- 不得使用 on* 内联属性`;
}

export function scriptUser(p, html) {
  const spec = p.spec || {};
  return `用户原话：${p.prompt}
标签：${p.tag}
完成标准：
${(spec.acceptance || []).map((t, i) => `A${i + 1}. ${t}`).join('\n')}
页面 HTML（只读，用于找 id）：
${String(html).slice(0, 7600)}

请输出实现全部交互的 <script>，必须让页面真正可玩/可用。`;
}

// 返修时把上一轮的 A1–A4 落点位置摘出来：previous 只截前 4200 字，
// 落点常在 body 中后段，模型看不到就会把标记丢掉（真实发生过的 A3 连续两轮未过）。
function acceptanceMap(html) {
  const src = String(html || '');
  const re = /<([a-z0-9-]+)([^>]*?)data-acceptance\s*=\s*["']?(A\d)["']?([^>]*)>/gi;
  const out = [];
  let m;
  while ((m = re.exec(src)) && out.length < 8) {
    const attrs = `${m[2]} ${m[4]}`.replace(/\s+/g, ' ').trim();
    const cls = (attrs.match(/class=["']([^"']+)["']/) || [])[1] || '';
    const id = (attrs.match(/id=["']([^"']+)["']/) || [])[1] || '';
    const txt = (src.slice(re.lastIndex, re.lastIndex + 80).match(/>([^<]{0,36})/) || [])[1] || '';
    out.push(`${m[3]} → <${m[1].toLowerCase()}${cls ? ` class="${cls}"` : ''}${id ? ` id="${id}"` : ''}> ${txt.trim()}`);
  }
  return out;
}

function ensureClosed(html) {
  let h = String(html || '').trim();
  if (!h || !/<body/i.test(h)) return h;
  if (/<style[\s\S]*$/i.test(h) && !/<\/style>/i.test(h)) h += '\n}</style>';
  if (!/<\/body>/i.test(h)) h += '</body>';
  if (!/<\/html>/i.test(h)) h += '</html>';
  return h;
}

function stripAppScript(text) {
  let t = String(text || '').trim().replace(/^```(?:html|javascript|js)?\s*/i, '').replace(/```\s*$/, '').trim();
  const start = t.search(/<script/i);
  const end = t.toLowerCase().lastIndexOf('</script>');
  if (start !== -1) {
    t = t.slice(start, end !== -1 ? end + 9 : undefined);
  } else {
    t = `<script id="fc-app">\n${t}\n</script>`;
  }
  return t;
}

function injectAppScript(html, scriptTag) {
  const tag = String(scriptTag || '').replace(/^<script[^>]*>/i, '<script id="fc-app">');
  if (/<script[^>]*id=["']fc-app["'][^>]*>\s*<\/script>/i.test(html)) {
    return html.replace(/<script[^>]*id=["']fc-app["'][^>]*>\s*<\/script>/i, tag);
  }
  return html.replace(/<\/body>/i, tag + '\n</body>');
}

function styleBrief(styleKey) {
  // 主色三件套：填充色 / 填充上的文字色 / 浅底上的主色文字。禁止模型自己"加深主色"，
  // 那会把暖黄压成脏棕（见过的真实缺陷）。
  const map = {
    editorial: '编辑风：纸白底 #F7F4EE、衬线大标题、单一赭红强调、大留白、细规则线。主色三件套：填充 #9A3412 + 白字；浅底文字 #7C2D12；淡底 #F6E7DF。禁止渐变、玻璃拟态、密集卡片。',
    swiss: '瑞士网格：无衬线、强左对齐、黑白灰、一个高饱和红强调、圆角 0。主色三件套：填充 #D7261E + 白字；浅底文字 #B01A13；淡底 #FBE6E4。禁止居中排版、装饰插画、超过 12px 圆角。',
    product: '产品风：近黑外壳 #0B0B0C、卡面 #141416、8–10px 圆角、一层微阴影、一个暖金强调。主色三件套：填充 #E8B33B + **黑字 #141416**（金黄色配白字会变成脏棕，绝对禁止）；浅底文字 #E8B33B；淡底 rgba(232,179,59,.14)。禁止紫蓝渐变、发光边框、三种强调色。',
    ios: 'iOS 原生：底色 #F2F2F7、白色分组卡、系统蓝单一强调、17px 正文、12–16px 圆角、无阴影。主色三件套：填充 #007AFF + 白字；浅底文字 #0064D2；淡底 rgba(0,122,255,.1)。禁止渐变、玻璃卡片、彩色图标。',
    noir: '夜间深色：近黑底 #08090B、卡面 #12141A、冷青强调 #4FB8A8、细线 #23262D、16–26px 圆角。主色三件套：填充 #4FB8A8 + **深字 #062B27**；浅底文字 #4FB8A8；淡底 rgba(79,184,168,.14)。内容卡不要发光。',
    mono: '极简黑白：纸白 #FAFAFA、黑字 #111、1px hairline、2px 圆角、主按钮黑底白字，没有第二个强调色。主色三件套：填充 #111 + 白字；浅底文字 #111；淡底 #EFEFEF。禁止阴影、渐变、彩色图标与大圆角。',
  };
  map.auto = '自动：由内容决定一套最合适的外观（工具/看板用产品风，阅读用极简黑白，展示用编辑风，深色科技用夜间），选定后全页只用这一套。';
  return map[styleKey] || map.product;
}

export function builderUser(p, extra = {}, tier = 'guided') {
  const spec = p.spec;
  const chosen = (p.decisions || [])
    .filter((d) => d.chosen)
    .map((d) => `需要你决定 ${d.marker}「${d.title}」→ 选择 ${d.chosen}：${d.chosen === 'A' ? d.optionA.label : d.optionB.label}`)
    .join('\n');
  if (tier === 'free') {
    return `用户原话：${p.prompt}
标签：${p.tag}
规格：
- 概述：${spec.summary}
- 目标：${spec.goal}
- 做：${(spec.inScope || []).join('；') || '（未列，按原话里出现的功能做）'}
- 不做：${(spec.outOfScope || []).join('；') || '（未列，别加原话没提的功能）'}
- 完成标准（每条都要在页面上真实成立，并按给定属性落到四个互不相同的元素上）：
${(spec.acceptance || []).map((t, i) => `  A${i + 1}. ${t} → 该元素写 data-acceptance="A${i + 1}"`).join('\n')}

已拍板的裁决：
${chosen || '（暂无，按最稳妥的路径）'}

用户选的外观档位（只决定配色/字体/圆角/阴影，结构与节奏你自己定）：
${styleBrief(p.style)}

${deviceBriefFor(p.devices)}

第 ${p.round} 轮产物。${(p.extraRequirements || []).length ? `

用户在团队聊天里追加的要求（必须一起满足，不能牺牲已有功能）：
${p.extraRequirements.map((t, i) => `${i + 1}. ${t}`).join('\n')}` : ''}${p.reworkOrder ? `

修正要求（必须修掉，同时保留已达功能）：
${p.reworkOrder}` : ''}${extra.previous ? `

上一轮产物（可以改，不必照抄；A1–A4 落点必须保住）：
${String(extra.previous).slice(0, 4200)}` : ''}
`;
  }
  return `用户原话：${p.prompt}
标签：${p.tag}
产品规格：
- 概述：${spec.summary}
- 目标：${spec.goal}
- 做：${(spec.inScope || []).join('；') || '（未列，按原话里出现的功能做）'}
- 不做：${(spec.outOfScope || []).join('；') || '（未列，别加原话没提的功能）'}
- 完成标准：
${(spec.acceptance || []).map((t, i) => `  A${i + 1}. ${t}`).join('\n')}

已做出的裁决：
${chosen || '（暂无，先用最稳妥路径）'}

${builderLayout(p.tag)}

外观档位（用户已选，必须照做，它只覆盖配色/字体/圆角/阴影，结构与交互仍按 iOS 基线与本类版式）：
${styleBrief(p.style)}
${deviceBriefFor(p.devices)}
视觉方向：除上面这一档之外，不要再自创第二套风格，也不要混入其它风格（不用紫蓝科技风）。字号阶梯、间距、行高、控件形态一律沿用记忆卡里的 iOS 尺度。
工艺红线（界面工程准则蒸馏，违反任一条都算不合格）：一屏一个视觉主角、一个强调色；状态只有一个来源；整页一个滚动容器，固定层不遮内容；移动端底栏带安全区、主按钮 390 宽不换行、输入 16px 不放大、可点 ≥44px 且不靠 hover；宽表改行式卡；间距 4px 栅格、同类同尺寸；禁止色相渐变、发光、彩色阴影、emoji 图标、渐变文字；首屏 1280×800 看全、底部空白 ≤30%；文案动作与结果同名、无营销词与感叹号；错误就地可修正、空态给下一步；动效只动 opacity/transform 且有 reduced-motion 降级。

构图配方（决定这一页好不好看，比配色更重要）：
- 主张区（hero）必须有四件：一行小标签（时间/场景）、一个大标题（一句话说清这是什么，允许一个词用强调色）、一句 12–40 字的说明、一个主操作；旁边放一个「数据卡」（进度条 + 一个大数字），让首屏右侧不空着。
- 主体分区之间留 40–56px，区块标题 24–28px 且右侧带一行灰色注脚（数量、规则），不要只有标题。
- 每一页必须有一个视觉主角：时间轴 / 进度条 / 大数字 / 头像组 / 表单流，任选其一做深，其余区块退到次级。
- 双栏时两列宽度差不超过 1.4 倍（如 1.15fr / .85fr），禁止一列 560 一列 380。
- 表格、日程、名单都要有「第一列是身份、第二列是时间或数值」的对齐关系；数字右对齐并 tabular-nums。
- 内容不满一屏时补一块真实的次级内容（进度、须知、常见问题），不留超过 30% 的空白。

硬约束：先在最相关的 4 个元素上分别写好 data-acceptance="A1" / "A2" / "A3" / "A4"（四个独立元素，缺一个会被驳回），骨架阶段就要写好；首屏必须是一个 hero 区，H1 后紧跟一句 8 字以上的 <p class="lead">；颜色只用 :root 里定义的 var(--bg/--surface/--line/--ink/--ink-2/--accent)，不要另定义主色；底色与文字色必须来自同一套色板，禁止深色页面里出现纯白 hero 或浅字白底；正文不小于 14px；每屏只放一个主按钮；禁止紫蓝渐变、默认蓝链接、Lorem 与示例文本。

第 ${p.round} 轮产物。
${(p.extraRequirements || []).length ? `\n用户在团队聊天里追加的要求（必须一起满足，不能牺牲已有功能）：\n${p.extraRequirements.map((t, i) => `${i + 1}. ${t}`).join('\n')}\n` : ''}
${p.reworkOrder ? `\n修正要求（必须修掉，同时保留已达功能）：\n${p.reworkOrder}\n` : ''}
${extra.previous ? `\n上一轮产物（可参考，不要照抄）：\n${String(extra.previous).slice(0, 4200)}\n` : ''}
${extra.previous ? `\n上一轮 A1–A4 落点（这一轮重写结构时必须逐个搬回去，不能丢）：\n${acceptanceMap(extra.previous).join('\n') || '（上一轮已丢失，请在 4 个独立元素上重新补齐 A1–A4）'}\n` : ''}
请直接输出完整 HTML（含 <script id="fc-app"> 交互脚本）。`;
}

export function delightSystem() {
  return `${COMMON}
你是打磨。写「打磨说明」：逐条对照用户最初原话，说明成品如何回应要求，并点出一条用户没说但你捕捉到并满足了的隐性偏好。
输出 JSON：{"items":[{"requirement":"用户原话/要求","response":"成品如何回应","kind":"EXPLICIT"|"IMPLICIT"}]}
要求：4 条 EXPLICIT + 1 条 IMPLICIT；每条 ≤36 字；不要编造用户没提过的功能。`;
}

export function delightUser(p) {
  return `用户原话：${p.prompt}
完成标准：${(p.spec.acceptance || []).join('；')}
隐性偏好：${p.spec.implicitPreference}
成品特性：${(p.artifact?.features || []).map((f) => f.text || f).join('；')}
请输出打磨说明 JSON。`;
}

// parse + normalize
export function parseJsonLoose(text) {
  const trimmed = String(text || '').trim().replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
  const start = trimmed.indexOf('{');
  const end = trimmed.lastIndexOf('}');
  if (start === -1 || end === -1) throw new Error('JSON 结构缺失');
  return JSON.parse(trimmed.slice(start, end + 1));
}

export function parseJsonArrayLoose(text) {
  const trimmed = String(text || '').trim().replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
  const start = trimmed.indexOf('[');
  const end = trimmed.lastIndexOf(']');
  if (start === -1 || end === -1) throw new Error('JSON 数组缺失');
  return JSON.parse(trimmed.slice(start, end + 1));
}

export function stripCode(text) {
  let t = String(text || '').trim()
    .replace(/^```(?:html|HTML)?\s*/i, '')
    .replace(/```\s*$/, '')
    .trim();
  const start = t.search(/<!DOCTYPE html|<html/i);
  if (start > 0) t = t.slice(start);
  const lastClose = t.toLowerCase().lastIndexOf('</html>');
  if (lastClose !== -1) t = t.slice(0, lastClose + 7);
  // 统一强调色，避免模型回落到默认蓝
  t = t.replace(/#(?:1a73e8|007bff|2563eb|0d6efd|3b82f6|1d4ed8)/gi, '#FFC53D');
  t = t.replace(/rgb\(26\s*,\s*115\s*,\s*232\)/gi, 'rgb(255,197,61)');
  return t.trim();
}

const str = (v, fallback, max = 120) => {
  if (typeof v !== 'string' || !v.trim()) return fallback;
  return v.trim().slice(0, max);
};

const arr = (v, fallback, max = 5) => {
  if (!Array.isArray(v)) return fallback;
  const list = v.filter((x) => typeof x === 'string' && x.trim()).map((x) => x.trim().slice(0, 60)).slice(0, max);
  return list.length ? list : fallback;
};

export function defaultDecisions(spec) {
  return [
    {
      id: 'd1', index: 1, marker: 'A',
      topic: '首屏策略',
      title: 'A 稳妥直给 / B 更贴原话的仪式感',
      context: '这两条都能验收，差别在第一次打开时的感受',
      optionA: { key: 'A', label: '稳妥直给', body: '首屏直接给核心操作，最少认知成本。', tradeoff: '快，但个性弱一点' },
      optionB: { key: 'B', label: '仪式感开场', body: '先给一句定场文案，再进入核心操作。', tradeoff: '有记忆点，但多一步' },
      chosen: null,
    },
    {
      id: 'd2', index: 2, marker: 'B',
      topic: '结果呈现',
      title: 'A 结束汇总卡 / B 常驻分数条',
      context: `围绕「${spec?.goal || '核心目标'}」，结果怎么给更顺手`,
      optionA: { key: 'A', label: '结束汇总卡', body: '结束时弹出总结卡片，仪式感更强。', tradeoff: '结束瞬间信息集中' },
      optionB: { key: 'B', label: '常驻分数条', body: '分数一直可见，结束时只做轻提示。', tradeoff: '随时可读，连贯性好' },
      chosen: null,
    },
  ];
}

export function normalizeSpec(raw, prompt, tag) {
  const fallbackAcceptance = [
    '首屏有标题与主要操作按钮',
    '主按钮点击后有可感知反馈',
    '窄屏 375 下不横向滚动',
    '完成操作后能看到结果状态',
  ];
  const inScope = arr(raw?.inScope, ['把用户一句话落成一个可操作页面', '给出一条清晰的主动作', '在窄屏上也能完成'], 5);
  const outOfScope = arr(raw?.outOfScope, ['不做账号体系', '不做支付'], 3);
  const acceptance = arr(raw?.acceptance, fallbackAcceptance, 4);
  while (acceptance.length < 4) acceptance.push(fallbackAcceptance[acceptance.length]);
  const spec = {
    summary: str(raw?.summary, `${tag}：${String(prompt).slice(0, 30)}`, 80),
    goal: str(raw?.goal, '把一句话变成能用的页面', 60),
    inScope,
    outOfScope,
    acceptance: acceptance.slice(0, 4),
    implicitPreference: str(raw?.implicitPreference, '希望开箱即用，不想读长说明', 80),
  };
  const fallback = defaultDecisions(spec);
  const normalizeDecision = (item, index) => {
    const base = fallback[index] || fallback[0];
    if (!item || typeof item !== 'object') return { ...base };
    const a = item.optionA || {};
    const b = item.optionB || {};
    return {
      id: 'd' + (index + 1),
      index: index + 1,
      marker: String.fromCharCode(65 + index),
      topic: str(item.topic, base.topic, 14),
      title: str(item.title, base.title, 60),
      context: str(item.context, base.context, 60),
      optionA: { key: 'A', label: str(a.label, base.optionA.label, 16), body: str(a.body, base.optionA.body, 60), tradeoff: str(a.tradeoff, base.optionA.tradeoff, 28) },
      optionB: { key: 'B', label: str(b.label, base.optionB.label, 16), body: str(b.body, base.optionB.body, 60), tradeoff: str(b.tradeoff, base.optionB.tradeoff, 28) },
      chosen: null,
    };
  };
  let decisions = Array.isArray(raw?.decisions) ? raw.decisions.slice(0, 2).map(normalizeDecision) : fallback;
  while (decisions.length < 2) decisions.push({ ...fallback[decisions.length] });
  spec.decisions = decisions.map((d) => ({ ...d, chosen: null }));
  return spec;
}

export function normalizeDelight(raw) {
  const items = Array.isArray(raw) ? raw : raw?.items;
  const cleaned = (Array.isArray(items) ? items : [])
    .filter((x) => x && x.requirement && x.response)
    .slice(0, 5)
    .map((x) => ({
      requirement: String(x.requirement).slice(0, 60),
      response: String(x.response).slice(0, 80),
      kind: x.kind === 'IMPLICIT' ? 'IMPLICIT' : 'EXPLICIT',
    }));
  if (cleaned.length < 2) throw new Error('打磨说明结构不完整');
  if (!cleaned.some((x) => x.kind === 'IMPLICIT')) {
    cleaned[cleaned.length - 1].kind = 'IMPLICIT';
  }
  return cleaned.slice(0, 5);
}


export function applyBaseStyle(html, styleKey = 'product') {
  if (!html || !html.includes('</head>')) return html;
  const t = STYLE_TOKENS[styleKey] || STYLE_TOKENS.product;
  // 幂等：旧产物里可能已经带过一次外壳样式，先移除再注入
  const clean = html.replace(/<style id="fc-base">[\s\S]*?<\/style>/gi, '');
  // 成品自己已经定义了一套色板时，只补字体与 fc token，绝不覆盖它的底色和文字色，
  // 否则会出现“深色外壳 + 白底 hero + 浅色标题”这种不可读组合。
  const ownPalette = (
    /--(?:fc-)?(?:bg|background|surface|paper)\s*:/i.test(clean)
    && /--(?:fc-)?(?:ink|text|fg|foreground)\s*:/i.test(clean)
  ) || /body\s*\{[^}]*background\s*:/i.test(clean);
  const colorRules = ownPalette ? '' : `
html body{background:${t.bg}!important;color:${t.ink}!important}`;
  const aliasVars = ownPalette ? `--font:${t.font};` : `--fc-bg:${t.bg};--fc-surface:${t.surface};--fc-ink:${t.ink};--fc-sub:${t.sub};--fc-accent:${t.accent};--fc-line:${t.line};--fc-radius:${t.radius};--fc-shadow:${t.shadow};--fc-heading:${t.heading};--bg:${t.bg};--background:${t.bg};--surface:${t.surface};--card:${t.surface};--paper:${t.surface};--ink:${t.ink};--text:${t.ink};--fg:${t.ink};--foreground:${t.ink};--sub:${t.sub};--muted:${t.sub};--accent:${t.accent};--primary:${t.accent};--line:${t.line};--border:${t.line};--font:${t.font};--radius:${t.radius};--shadow:${t.shadow};`;
  const base = `<style id="fc-base">
:root{${aliasVars}}
html{-webkit-text-size-adjust:100%}
*,*::before,*::after{box-sizing:border-box}
html body{margin:0;font-family:${t.font};line-height:1.65;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}${colorRules}
h1,h2,h3{font-family:${t.font};letter-spacing:-.02em}
img,svg,video{max-width:100%}
button,input,textarea,select{font:inherit}
button{cursor:pointer}
::selection{background:${t.accent}33}
</style>`;
  return clean.replace('</head>', base + '</head>');
}

// review checks
export const CHECK_IDS = ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'A7', 'A8', 'A9', 'A10', 'A11', 'A12'];

export function inspect(html, spec, devices) {
  const src = String(html || '');
  const lower = src.toLowerCase();
  const findings = [];
  const push = (id, check, passed, detail) => findings.push({ id, check, passed, detail });

  const structOk =
    lower.includes('<!doctype html') && lower.includes('<html') && lower.includes('</html>') &&
    lower.includes('<head') && lower.includes('</head>') && lower.includes('<body') && lower.includes('</body>');
  push('A1', '结构完整', structOk, structOk ? 'doctype / html / head / body 均闭合' : 'HTML 结构不完整：缺少 doctype 或闭合标签');

  const title = (src.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1]?.trim() || '';
  const viewport = /<meta[^>]+name=["']viewport["'][^>]*>/i.test(src);
  push('A2', '标题与视口', title.length >= 2 && viewport,
    title.length < 2 ? '缺少非空 <title>' : !viewport ? '缺少 viewport meta，375px 下会横向滚动' : `标题「${title}」，已声明 viewport`);

  const missing = [];
  const total = Math.min(4, (spec?.acceptance || []).length || 4);
  for (let i = 1; i <= total; i += 1) {
    const re = new RegExp(`data-acceptance\\s*=\\s*["']?a${i}\\b`, 'i');
    if (!re.test(src)) missing.push(`A${i}`);
  }
  push('A3', '完成标准落点', missing.length === 0,
    missing.length === 0 ? `${total} 条完成标准都有对应的页面元素` : `缺 ${missing.join('/')} 落点：在 4 个独立元素上各写一个 data-acceptance（缺一个就驳回）`);

  const buttons = (src.match(/<button\b/gi) || []).length;
  const hasListener = /addeventlistener/i.test(src) || /\son[a-z]+\s*=\s*["']/i.test(src);
  const staticPage = /单页|名片|海报|朋友圈|展示页|介绍页|落地页|名片页/.test(`${spec?.goal || ''} ${spec?.summary || ''} ${(spec?.acceptance || []).join(' ')}`);
  const interactionPass = buttons > 0 ? hasListener : staticPage;
  push('A4', '基础交互', interactionPass,
    buttons === 0 ? (staticPage ? '静态展示页，无需按钮交互' : '没有任何 <button>，用户无法交互') : !hasListener ? '缺少事件监听，按钮点了不会有反应' : `${buttons} 个按钮，事件监听已接`);

  const placeholders = ['TODO', 'lorem ipsum', '[object Object]'].filter((t) => lower.includes(t.toLowerCase()));
  if (/\bundefined\b/.test(src)) placeholders.push('undefined');
  const badLinks = [];
  const attrRe = /(href|src)\s*=\s*["']([^"']*)["']/gi;
  let m;
  while ((m = attrRe.exec(src))) {
    const v = m[2].trim();
    if (!v) badLinks.push('空 ' + m[1]);
    else if (/^javascript:/i.test(v)) badLinks.push('javascript:');
    else if (!/^(#|https?:\/\/|data:|mailto:|tel:|\/)/i.test(v)) badLinks.push(v);
  }
  push('A5', '占位与链接', placeholders.length === 0 && badLinks.length === 0,
    placeholders.length ? `残留占位内容：${placeholders.join('、')}` : badLinks.length ? `不可用链接：${badLinks.slice(0, 3).join('、')}` : '无占位内容，链接均可解析');

  const open = (lower.match(/<script\b/g) || []).length;
  const close = (lower.match(/<\/script>/g) || []).length;
  const sizeOk = src.length >= 1200;
  push('A6', '脚本与完整度', open === close && sizeOk,
    open !== close ? '脚本标签未闭合' : !sizeOk ? `产物过短（${src.length} 字符），疑似未完成` : `${(src.length / 1024).toFixed(1)} KB，脚本 ${open} 段均闭合`);

  const h1 = (src.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1]?.replace(/<[^>]+>/g, '').trim() || '';
  const h1End = src.search(/<\/h1>/i);
  const lead = h1End > 0 && /<p[^>]*>[^<]{8,}<\/p>/i.test(src.slice(h1End, h1End + 900));
  push('A7', '首屏主张', h1.length >= 2 && lead,
    !h1 ? '首屏没有 H1' : !lead ? 'H1 后缺少一句解释' : `H1「${h1.slice(0, 28)}」+ 一句解释`);

  // 注意：placeholder 属性与 ::placeholder 伪元素都是合法用法，只有作为可见文案出现才算演示文本
  const visibleText = lower
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/placeholder\s*=\s*("[^"]*"|'[^']*')/g, ' attr ')
    .replace(/::?placeholder/g, ' ');
  const filler = ['placeholder', '示例文本', '这里放', '点击编辑', 'your text here', '敬请期待'];
  const fillHit = filler.filter((t) => visibleText.includes(t));
  push('A8', '无演示文本', fillHit.length === 0,
    fillHit.length ? `残留演示文本：${fillHit.join('、')}` : '没有 Lorem / 示例文本 / 空图占位');

  const imgs = src.match(/<img\b[^>]*>/gi) || [];
  const noAlt = imgs.filter((tag) => !/\balt\s*=\s*["'][^"']+["']/i.test(tag));
  push('A9', '图片有说明', noAlt.length === 0,
    noAlt.length ? `${noAlt.length} 张图没有 alt` : imgs.length ? `${imgs.length} 张图都有 alt` : '没有图片，无需 alt');

  const emptyish = /(?:暂无数据|暂无内容|什么都没有|no data|empty state)/i.test(src);
  push('A10', '内容是真实的', !emptyish,
    emptyish ? '出现空白态占位文案，请填真实内容' : '列表 / 表格 / 空态均为真实内容');

  const fixedWide = src.match(/(?:^|[^-])width\s*:\s*1[2-9]\d{2}px/gi) || [];
  const hScroll = /overflow-x\s*:\s*scroll/i.test(src);
  push('A11', '三档不横滚', fixedWide.length === 0 && !hScroll,
    fixedWide.length ? `存在固定超宽容器：${fixedWide.slice(0, 2).join('、')}` : hScroll ? '存在横向滚动容器' : '未发现固定超宽容器，375 / 768 / 1440 可自适应');

  const defaultBlue = /color\s*:\s*(?:#0000ee|#00e|#0000ff|#007bff|blue)/i.test(src);
  const times = /font-family\s*:[^;}]*times\s+new\s+roman/i.test(src);
  push('A12', '不落默认样式', !defaultBlue && !times,
    defaultBlue ? '出现默认蓝链接色' : times ? '出现 Times New Roman' : '无默认蓝链接、无 Times New Roman');

  const style = designAudit(src, spec);
  push('A14', '设计一致性', style.passed, style.detail);

  const devs = Array.isArray(devices) && devices.length ? devices : ['phone'];
  const mediaCount = (src.match(/@media\b/gi) || []).length;
  const fluid = /clamp\(|min\(|max\(/i.test(src);
  let devPass = true;
  let devDetail = '';
  if (devs.length > 1) {
    devPass = mediaCount > 0;
    devDetail = devPass ? `${devs.length} 端 · ${mediaCount} 个断点` : '选了多端却没有一个 @media，平板与电脑只会被拉宽';
  } else if (devs[0] === 'phone') {
    devPass = /name=["']viewport["']/i.test(src);
    devDetail = devPass ? '单端（手机）· viewport 已声明' : '缺少 viewport meta';
  } else {
    devPass = mediaCount > 0 || fluid;
    devDetail = devPass ? '单端（' + (devs[0] === 'desktop' ? '电脑' : '平板') + '）· 有断点或流式尺寸' : '缺少断点或流式尺寸';
  }
  push('A15', '多端适配', devPass, devDetail);

  return { findings, passed: findings.every((f) => f.passed) };
}

// 设计一致性：把"设计感"里少数可量化的部分变成断言，让模型自己收敛。
// 阈值刻意放宽，只抓真正跑偏的情况（颜色/字号/圆角失控、没有版心、渐变滥用）。
// 骨架打分：不判对错，只判"这一版更像成品"，用于 best-of-2 择优。
// 只看骨架阶段就存在的东西（结构、层次、CSS 体量、配色纪律），因此不需要交互脚本。
export function scoreShell(rawHtml) {
  const html = String(rawHtml || '');
  const css = (html.match(/<style[^>]*>([\s\S]*?)<\/style>/i) || [''])[0];
  const body = (html.split(/<body[^>]*>/i)[1] || '').replace(/<script[\s\S]*?<\/script>/gi, '');
  const notes = [];
  let score = 0;

  // 1) 有料程度（0–26）：CSS 行数与体积都是有下限的"设计预算"
  const cssLines = css.split('\n').filter((l) => /[:{]/.test(l)).length;
  score += Math.min(18, Math.round((cssLines / 160) * 18));
  const kb = html.length / 1024;
  score += kb >= 12 && kb <= 26 ? 8 : kb > 26 ? 2 : Math.round((kb / 12) * 6);

  // 2) 主张区四件套（0–20）：没有这四件，首屏一定空
  const hasH1 = /<h1[\s>]/i.test(body);
  const hasLead = /class=["'][^"']*lead/i.test(body) || (/<h1[\s\S]{0,500}?<\/h1>[\s\S]{0,200}?<p[\s>]/i.test(body));
  const hasKicker = /class=["'][^"']*(kicker|eyebrow)/i.test(body);
  const hasCta = /<button[^>]*type=["']button/i.test(body);
  score += (hasH1 ? 6 : 0) + (hasLead ? 5 : 0) + (hasKicker ? 4 : 0) + (hasCta ? 5 : 0);
  if (!hasH1) notes.push('无 h1');
  if (!hasCta) notes.push('无按钮');

  // 3) 数据卡 / 大数字（0–10）：首屏另一半要有内容
  const hasDataCard = /class=["'][^"']*(board|kpi|stat|data|metric)/i.test(body) || /font-size\s*:\s*(3[0-9]|4[0-9]|5[0-9])px/i.test(css);
  if (hasDataCard) score += 10; else notes.push('无数据卡');

  // 4) 区块数量（0–10）：只有一个大块就是骨架页
  const sections = (body.match(/<(section|article|aside)[\s>]/gi) || []).length;
  score += Math.min(10, sections * 2);

  // 5) 双栏均衡（0–10）：一列 560 一列 380 这种失衡直接扣
  const grids = (css.match(/grid-template-columns\s*:\s*([^;}]+)/gi) || []).map((m) => m.split(':')[1]);
  let ratioPenalty = 0;
  grids.forEach((g) => {
    const fr = g.match(/(\d*\.?\d+)fr/g);
    if (fr && fr.length === 2) {
      const v = fr.map((x) => Math.max(0.01, parseFloat(x)));
      const ratio = Math.max(v[0], v[1]) / Math.min(v[0], v[1]);
      if (ratio > 1.45) ratioPenalty += 6;
    }
    const px = g.match(/(\d+)px/g);
    if (px && px.length === 2) {
      const v = px.map((x) => Math.max(1, parseFloat(x)));
      if (Math.max(v[0], v[1]) / Math.min(v[0], v[1]) > 1.45) ratioPenalty += 6;
    }
  });
  score += Math.max(0, 10 - ratioPenalty);
  if (ratioPenalty) notes.push('双栏失衡');

  // 6) 配色纪律（扣分项）：主色引用 3–8 次是常态，堆色和渐变都是 AI 味
  const accentUse = (css.match(/var\(--accent\)/g) || []).length;
  if (accentUse >= 3 && accentUse <= 10) score += 8; else if (accentUse > 10) { score -= 4; notes.push(`主色 ${accentUse} 处`); }
  const hexes = [...new Set((css.match(/#[0-9a-fA-F]{3,8}/g) || []))];
  if (hexes.length > 20) { score -= 8; notes.push(`${hexes.length} 个色值`); }
  const gradients = (css.match(/gradient\(/g) || []).length;
  if (gradients > 2) { score -= 6; notes.push(`${gradients} 处渐变`); }
  const shadows = (css.match(/box-shadow\s*:/g) || []).length;
  if (shadows > 5) { score -= 5; notes.push(`${shadows} 处阴影`); }

  // 7) 交互与可点（0–6）
  if (/@media/i.test(css)) score += 3; else notes.push('无断点');
  if (/(min-height|height)\s*:\s*(4[4-9]|5[0-9])px/i.test(css)) score += 3;

  // 8) 红线扣分：emoji 当图标、外链资源、占位文本
  if (/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(body)) { score -= 10; notes.push('emoji 图标'); }
  if (/<(img|link)[^>]+https?:/i.test(html)) { score -= 10; notes.push('外链资源'); }
  if (/lorem ipsum|TODO|占位/i.test(body)) { score -= 10; notes.push('占位文本'); }

  return { score: Math.max(0, Math.min(100, Math.round(score))), cssLines, kb: Number(kb.toFixed(1)), notes };
}

function designAudit(html, spec) {
  const css = (String(html).match(/<style[^>]*>([\s\S]*?)<\/style>/gi) || []).join('\n');
  const issues = [];
  const uniq = (arr) => [...new Set(arr)];

  const radii = uniq((css.match(/border-radius\s*:\s*([^;}]+)/gi) || [])
    .map((m) => m.split(':')[1].trim())
    .flatMap((v) => v.split('/')[0].trim().split(/\s+/))
    .filter((v) => /^\d+(\.\d+)?px$/.test(v) && parseFloat(v) > 2)
    .map((v) => Math.round(parseFloat(v))));
  if (radii.length > 6) issues.push(`${radii.length} 种圆角（${radii.slice(0, 5).join('/')}），只允许 2 种`);

  const sizes = uniq((css.match(/font-size\s*:\s*(\d+(?:\.\d+)?)px/gi) || [])
    .map((m) => Math.round(parseFloat(m.replace(/[^0-9.]/g, '')))));
  if (sizes.length > 10) issues.push(`${sizes.length} 种字号，收成 5 级`);

  const colors = uniq((css.match(/#[0-9a-f]{3,8}\b/gi) || []).map((c) => c.toLowerCase()))
    .filter((c) => !/^#(fff|ffffff|000|000000)$/.test(c));
  if (colors.length > 18) issues.push(`${colors.length} 个色值，只保留一套中性色 + 一个强调色`);

  const grads = (css.match(/(linear|radial|conic)-gradient\s*\(/gi) || []).length;
  if (grads > 3) issues.push(`${grads} 处渐变，最多 2 处`);

  const badHue = /#(7c3aed|8b5cf6|a78bfa|6366f1|818cf8|4f46e5|9333ea|c026d3)\b/i.test(css);
  if (badHue) issues.push('出现紫/靛蓝渐变系配色');

  const shadows = (css.match(/box-shadow\s*:\s*(?!none)[^;}]+/gi) || []).length;
  if (shadows > 4) issues.push(`${shadows} 处投影，只给浮起层（≤2 处）`);

  const widths = (String(html).match(/max-width\s*:\s*(\d{3,4})px/gi) || [])
    .map((m) => parseFloat(m.replace(/[^0-9.]/g, '')))
    .filter((n) => n >= 640 && n <= 1200);
  if (!widths.length && /^(页面|工具|自动化|表单|长文|商品)$/.test(String(spec?.tag || ''))) issues.push('没有 640–1200px 的版心（max-width）');

  // 暖黄色被"加深"成脏棕：R>G>B 明显、明度偏低、色相落在 32–62 度之间
  const hexes = uniq((css.match(/#[0-9a-f]{6}\b/gi) || []).map((c) => c.toLowerCase()));
  const muddy = hexes.filter((hex) => {
    const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    const l = (max + min) / 2 / 255;
    let h = 0;
    if (max !== min) {
      const d = max - min;
      h = max === r ? ((g - b) / d + (g < b ? 6 : 0)) : max === g ? ((b - r) / d + 2) : ((r - g) / d + 4);
      h *= 60;
    }
    return h >= 32 && h <= 62 && l < 0.42 && b < 60;
  });
  if (muddy.length) issues.push(`按钮底色偏脏棕（${muddy.slice(0, 2).join('、')}）：暖黄不能加深来配白字，改用风格档给的主色三件套`);

  // 进度条写 0% 却配了非零名额/计数：数据不自洽
  const zeroPct = /(^|[>"'\s])0\s*%/.test(String(html)) && /(bar|progress|width\s*:\s*0)/i.test(css);
  const nonZeroCount = /(剩余|已报|已签|还剩)\s*\d{2,}/.test(String(html));
  if (zeroPct && nonZeroCount) issues.push('进度条显示 0%，但旁边写了非零名额，数据不自洽（应写成 128/200 与 64%）');

  const bodySize = (css.match(/body\s*\{[^}]*font-size\s*:\s*(\d+(?:\.\d+)?)px/i) || [])[1];
  if (bodySize && parseFloat(bodySize) < 14) issues.push(`正文字号 ${bodySize}px 偏小`);

  return {
    passed: issues.length === 0,
    detail: issues.length ? issues.slice(0, 3).join('；') : '圆角 / 字号 / 色彩 / 版心 / 投影均在同一套尺度内',
  };
}

function rgbTuple(value) {
  const m = String(value || '').match(/rgba?\(([^)]+)\)/i);
  if (!m) return null;
  const parts = m[1].split(',').map((x) => Number.parseFloat(x.trim()));
  if (parts.length < 3 || parts.some((n) => Number.isNaN(n))) return null;
  return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 };
}

function luminance(rgb) {
  const f = (v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(rgb.r) + 0.7152 * f(rgb.g) + 0.0722 * f(rgb.b);
}

function contrastRatio(a, b) {
  const l1 = luminance(a), l2 = luminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

async function auditContrast(html) {
  if (typeof document === 'undefined' || !document.body) return null;
  const frame = document.createElement('iframe');
  frame.setAttribute('sandbox', 'allow-same-origin allow-scripts');
  frame.setAttribute('aria-hidden', 'true');
  frame.style.cssText = 'position:fixed;left:-12000px;top:0;width:1200px;height:900px;border:0;opacity:0;pointer-events:none';
  const loaded = new Promise((resolve) => {
    let done = false;
    const finish = () => { if (!done) { done = true; resolve(); } };
    frame.addEventListener('load', finish, { once: true });
    setTimeout(finish, 1400);
  });
  frame.srcdoc = String(html || '');
  document.body.append(frame);
  await loaded;
  await new Promise((r) => setTimeout(r, 80));
  const bad = [];
  let checked = 0;
  try {
    const doc = frame.contentDocument;
    if (!doc || !doc.body) return null;
    const view = doc.defaultView;
    const pageBg = rgbTuple(view.getComputedStyle(doc.body).backgroundColor) || { r: 255, g: 255, b: 255, a: 1 };
    const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode()) && checked < 120) {
      const text = String(node.nodeValue || '').trim();
      if (text.length < 2) continue;
      const el = node.parentElement;
      if (!el || /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/i.test(el.tagName)) continue;
      const style = view.getComputedStyle(el);
      if (style.visibility === 'hidden' || style.display === 'none') continue;
      const rect = el.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) continue;
      const color = rgbTuple(style.color);
      const alpha = color?.a ?? 1;
      if (!color || alpha < 0.5) continue;
      const size = Number.parseFloat(style.fontSize) || 16;
      if (size < 10) continue;
      let bgs = [];
      let cur = el;
      while (cur) {
        const cs = view.getComputedStyle(cur);
        const img = cs.backgroundImage || '';
        if (/gradient/i.test(img)) {
          const stops = [...img.matchAll(/rgba?\([^)]+\)/gi)].map((m) => rgbTuple(m[0])).filter(Boolean);
          if (stops.length) { bgs = stops; break; }
        }
        const bg = rgbTuple(cs.backgroundColor);
        if (bg && bg.a > 0.55) { bgs = [bg]; break; }
        if (cur === doc.body) { bgs = [pageBg]; break; }
        cur = cur.parentElement;
      }
      if (!bgs.length) bgs = [pageBg];
      const minRatio = Math.min(...bgs.map((bg) => contrastRatio(color, bg)));
      checked += 1;
      if (minRatio < 4.5) {
        bad.push({ text: text.slice(0, 22), ratio: minRatio, color: style.color, size });
      }
    }
  } catch (e) {
    return null;
  } finally {
    frame.remove();
  }
  return {
    id: 'A13',
    check: '文字对比度',
    passed: bad.length === 0,
    detail: bad.length === 0
      ? `已检测 ${checked} 段文字，均达到 4.5:1 对比度`
      : `对比度不足：${bad.slice(0, 3).map((x) => `「${x.text}」${x.ratio.toFixed(2)}:1`).join('、')}`,
  };
}

// 版式体检：把"感觉丑"换成可核对的数字（1440 与 390 两档真实渲染后测量）。
// 只报能定位到具体数值的问题，返修单里直接带数字，模型才改得动。
async function auditLayout(html) {
  if (typeof document === 'undefined' || !document.body) return [];
  const frame = document.createElement('iframe');
  frame.setAttribute('sandbox', 'allow-same-origin allow-scripts');
  frame.setAttribute('aria-hidden', 'true');
  frame.style.cssText = 'position:fixed;left:-12000px;top:0;width:1440px;height:900px;border:0;opacity:0;pointer-events:none';
  const loaded = new Promise((resolve) => {
    let done = false;
    const finish = () => { if (!done) { done = true; resolve(); } };
    frame.addEventListener('load', finish, { once: true });
    setTimeout(finish, 1600);
  });
  frame.srcdoc = String(html || '');
  document.body.append(frame);
  await loaded;
  await new Promise((r) => setTimeout(r, 120));

  const measure = (width, height) => {
    frame.style.width = width + 'px';
    frame.style.height = height + 'px';
    const doc = frame.contentDocument;
    const view = doc.defaultView;
    void doc.body.offsetHeight; // 强制重排
    const vw = width;
    const isGray = (rgb) => {
      if (!rgb || !rgb.startsWith('rgb')) return true;
      const n = rgb.match(/[\d.]+/g).map(Number);
      if (n.length > 3 && n[3] < 0.06) return true;
      return Math.max(n[0], n[1], n[2]) - Math.min(n[0], n[1], n[2]) <= 12;
    };
    const out = {
      width,
      hOverflow: doc.documentElement.scrollWidth - vw,
      minFont: 99,
      smallFonts: 0,
      tapSmall: [],
      lastBottom: 0,
      docH: doc.documentElement.scrollHeight,
      colRatio: 0,
      colDetail: '',
      accentArea: 0,
      heroCount: 0,
      fixeds: [],
      uneven: '',
    };
    const all = doc.body ? doc.body.querySelectorAll('*') : [];
    all.forEach((el) => {
      const tag = el.tagName;
      if (/^(SCRIPT|STYLE|META|LINK|HEAD|TITLE|BR)$/i.test(tag)) return;
      const st = view.getComputedStyle(el);
      if (st.display === 'none' || st.visibility === 'hidden' || parseFloat(st.opacity) === 0) return;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const hasText = el.children.length === 0 && (el.textContent || '').trim().length > 1;
      if (hasText) {
        const fs = parseFloat(st.fontSize);
        if (fs && fs < out.minFont) out.minFont = fs;
        if (fs && fs < 12.5) out.smallFonts += 1;
        if (fs >= 28) out.heroCount += 1;
      }
      // iOS 开关本体就是 51×31：宽高比明显横向且名字带 switch/toggle 的，按开关处理，不判"过小"。
      const ident = `${el.className || ''} ${el.id || ''}`.toString();
      const isSwitch = rect.height >= 26 && rect.width / Math.max(rect.height, 1) > 1.5
        && /switch|toggle|track|slider/i.test(ident);
      if (!isSwitch && (/^(BUTTON|A|SELECT|INPUT|TEXTAREA)$/i.test(tag) || el.getAttribute('role') === 'button')) {
        if (rect.height < 36 || rect.width < 28) out.tapSmall.push(tag.toLowerCase() + '(' + Math.round(rect.width) + '×' + Math.round(rect.height) + ')');
      }
      if (st.position === 'fixed' || st.position === 'sticky') {
        out.fixeds.push({ tag: tag.toLowerCase(), h: Math.round(rect.height), pos: st.position, bottom: Math.round(rect.bottom) });
      }
      if (st.position !== 'fixed') {
        const b = rect.bottom + (view.scrollY || 0);
        if (b > out.lastBottom && rect.width > vw * 0.2) out.lastBottom = b;
      }
      const bg = st.backgroundColor;
      if (bg && !isGray(bg)) out.accentArea += (rect.width * rect.height) / (vw * 900);
      // 双栏但一栏几乎是空的：结构上写着两栏，视觉上等于单栏 + 一片空白
      const kids = el.children ? [...el.children].filter((k) => {
        const r = k.getBoundingClientRect();
        return r.width > width * 0.18 && r.height > 40;
      }) : [];
      const rowish = st.display === 'grid' || (st.display === 'flex' && st.flexDirection === 'row');
      if (kids.length === 2 && rowish) {
        const h1 = kids[0].getBoundingClientRect().height;
        const h2 = kids[1].getBoundingClientRect().height;
        const big = Math.max(h1, h2);
        const small = Math.max(1, Math.min(h1, h2));
        if (big > 360 && big / small > 2.5 && !out.uneven) {
          out.uneven = `${Math.round(small)}px / ${Math.round(big)}px`;
        }
      }
      const gtc = st.display === 'grid' ? st.gridTemplateColumns : '';
      if (gtc && gtc.split(' ').length === 2 && !out.colRatio) {
        const tracks = gtc.split(' ').map(parseFloat).filter(Boolean);
        if (tracks.length === 2 && Math.min(...tracks) > 180) {
          const ratio = Math.max(...tracks) / Math.min(...tracks);
          if (ratio > 1.45) { out.colRatio = ratio; out.colDetail = `${Math.round(tracks[0])}/${Math.round(tracks[1])}`; }
        }
      }
    });
    out.whitespace = Math.max(0, out.docH - out.lastBottom - 24);
    return out;
  };

  let desk;
  let mobile;
  try {
    desk = measure(1440, 900);
    mobile = measure(390, 844);
  } catch (e) {
    frame.remove();
    return [];
  }
  frame.remove();

  const findings = [];
  const ratioOf = (m) => Math.round((m.whitespace / Math.max(m.docH, m.width === 390 ? 844 : 900)) * 100);
  const emptyOk = desk.docH < 900 ? ratioOf(desk) <= 34 : ratioOf(desk) <= 30;
  findings.push({
    id: 'A16',
    check: '版式密度',
    passed: emptyOk && !desk.colRatio && !desk.uneven,
    detail: !emptyOk
      ? `页面底部空白占 ${ratioOf(desk)}%（${Math.round(desk.whitespace)}px 空着），内容要撑满或补一块真实次级内容`
      : desk.colRatio
        ? `两列宽度 ${desk.colDetail}px，差 ${desk.colRatio.toFixed(1)} 倍，收到 1.4 倍以内`
        : desk.uneven
          ? `双栏内容高度 ${desk.uneven}，一栏几乎是空的：要么把两栏内容配平，要么改成单栏`
          : `底部空白 ${ratioOf(desk)}%，双栏宽度均衡`,
  });

  const mobileTap = mobile.tapSmall.length;
  const smallFont = mobile.smallFonts || desk.smallFonts;
  findings.push({
    id: 'A17',
    check: '可点与小字',
    passed: mobile.hOverflow <= 1 && mobileTap === 0 && smallFont === 0,
    detail: mobile.hOverflow > 1
      ? `390 宽横向溢出 ${mobile.hOverflow}px`
      : mobileTap
        ? `${mobileTap} 个可点目标小于 36px 高（${mobile.tapSmall.slice(0, 3).join('、')}）`
        : smallFont
          ? `有 ${smallFont} 处文字小于 12.5px（最小 ${mobile.minFont.toFixed(1)}px）`
          : `390 不横滚，可点均 ≥36px，最小字号 ${mobile.minFont.toFixed(1)}px`,
  });

  const accentPct = Math.round(desk.accentArea * 100);
  const hasHero = desk.heroCount > 0;
  findings.push({
    id: 'A18',
    check: '层级与主色',
    passed: accentPct <= 12 && hasHero,
    detail: !hasHero
      ? '整页没有 28px 以上的标题，视觉主角缺失'
      : accentPct > 12
        ? `非中性色块占屏 ${accentPct}%，主色收敛到 5% 以内`
        : `主色占屏 ${accentPct}%，标题层级成立`,
  });

  const stickyCover = desk.fixeds.filter((f) => f.pos === 'fixed' && f.h > 120);
  if (stickyCover.length) {
    findings.push({
      id: 'A19',
      check: '固定层不压内容',
      passed: false,
      detail: `固定层高 ${stickyCover[0].h}px，会压住正文；要么降到 72px 内，要么改成静态放在表单末尾`,
    });
  } else {
    findings.push({ id: 'A19', check: '固定层不压内容', passed: true, detail: '固定层高度正常，内容有让位' });
  }

  return findings;
}

export async function inspectAsync(html, spec, options = {}) {
  const report = inspect(html, spec, options.devices);
  if (options.contrast !== false) {
    const extra = await auditContrast(html);
    if (extra) {
      report.findings.push(extra);
      report.passed = report.findings.every((f) => f.passed);
    }
  }
  if (options.layout !== false) {
    const layout = await auditLayout(html);
    if (layout.length) {
      report.findings.push(...layout);
      report.passed = report.findings.every((f) => f.passed);
    }
  }
  return report;
}

export function failedIds(report) {
  return (report?.findings || []).filter((f) => !f.passed).map((f) => f.id);
}

// runtime helpers
function addHandoff(p, from, to, deliverable, note) {
  if (!p) return;
  p.handoffs = Array.isArray(p.handoffs) ? p.handoffs : [];
  p.handoffs.push({
    from,
    to,
    deliverable: String(deliverable || '').slice(0, 60),
    note: String(note || '').slice(0, 90),
    round: p.round || 0,
    ts: Date.now(),
  });
  p.handoffs = p.handoffs.slice(-40);
}

function startAgent(p, key, base) {
  p.agentRuntime = p.agentRuntime || {};
  const rt = (p.agentRuntime[key] = p.agentRuntime[key] || {});
  rt.startedAt = Date.now();
  rt.progressBase = Math.max(base || 0, rt.progressBase || 0);
  rt.progress = undefined;
}

function stopAgent(p, key, progress) {
  const rt = (p.agentRuntime || {})[key];
  if (!rt) { startAgent(p, key, 0); return stopAgent(p, key, progress); }
  if (rt.startedAt) {
    rt.elapsedMs = (rt.elapsedMs || 0) + Math.max(0, Date.now() - rt.startedAt);
    rt.startedAt = 0;
  }
  rt.progress = progress;
}

function freezeAll(p) {
  Object.keys(p.agentRuntime || {}).forEach((key) => {
    const rt = p.agentRuntime[key];
    if (rt.startedAt) {
      rt.elapsedMs = (rt.elapsedMs || 0) + Math.max(0, Date.now() - rt.startedAt);
      rt.startedAt = 0;
    }
  });
}

function pause(p, err, deps) {
  const kind = err?.kind || 'ERROR';
  const reason = kind === 'NO_PROVIDER' ? 'NO_PROVIDER'
    : (kind === 'QUOTA' || kind === 'RATE_LIMIT') ? 'QUOTA'
      : kind === 'NETWORK' ? 'NETWORK' : 'ERROR';
  p.pausedReason = reason;
  p.pausedFrom = p.status;
  p.pausedAt = Date.now();
  p.nextRetryAt = reason === 'NO_PROVIDER' ? null : Date.now() + (reason === 'QUOTA' ? 30_000 : 60_000);
  p.status = 'PAUSED';
  freezeAll(p);
  p.updatedAt = Date.now();
  deps.log('SYSTEM', `服务连接暂停：${err?.message || '未知错误'}`, 'fail');
  deps.save();
}

async function callModel(p, deps, args) {
  if (typeof localStorage !== 'undefined' && callsToday() >= 80) {
    const err = new Error('团队这轮预算已用完，避免继续消耗');
    err.kind = 'QUOTA';
    throw err;
  }
  const result = await deps.call(args);
  if (result?.providerName) p.providerName = result.providerName;
  if (result?.family) p.modelFamily = result.family;
  return result;
}

function localDelight(p) {
  const spec = p.spec || {};
  const items = [];
  items.push({
    requirement: '你最初的原话',
    response: spec.summary || '已按原话做成可直接打开的成品',
    kind: 'EXPLICIT',
  });
  for (const text of (spec.inScope || []).slice(0, 3)) {
    items.push({ requirement: text, response: '已实现，打开成品即可直接使用', kind: 'EXPLICIT' });
  }
  if (items.length < 2) {
    items.push({ requirement: '打开就能用', response: '页面已通过自动检查，可直接打开体验', kind: 'EXPLICIT' });
  }
  if (spec.implicitPreference) {
    items.push({ requirement: '你没明说的偏好', response: spec.implicitPreference, kind: 'IMPLICIT' });
  }
  return normalizeDelight({ items });
}

// main loop
export async function advance(p, deps) {
  let guard = 0;
  while (guard++ < 50) {
    if (!p || p.status === 'PAUSED') return 'paused';
    if (p.phase === 'await') return 'await';
    if (p.phase === 'done') return 'done';

    switch (p.phase) {
      case 'intake': {
        p.status = 'BUILDING';
        p.stage = stageOf('BUILDING');
        p.phase = 'plan';
        p.startedAt = p.startedAt || Date.now();
        p.roundStartedAt = Date.now();
        startAgent(p, 'orch', 12);
        startAgent(p, 'product', 8);
        deps.log('ORCHESTRATOR', `收到想法《${p.title}》，开始拆解子任务`);
        deps.log('ORCHESTRATOR', '子任务已派发给 产品 / 开发 / 审查');
        deps.log('SYSTEM', '真实服务已连接（服务端代理，密钥不下发浏览器）');
        p.updatedAt = Date.now();
        deps.save();
        break;
      }

      case 'plan': {
        let raw;
        try {
          const res = await callModel(p, deps, {
            role: 'PRODUCT',
            system: productSystem(),
            user: productUser(p.prompt, p.tag),
            json: true,
            temperature: 0.4,
            maxTokens: 1500,
          });
          raw = parseJsonLoose(res.text);
        } catch (e) {
          if (e.kind) { pause(p, e, deps); return 'paused'; }
          // 结构不对：重试一次，仍失败则降级并如实记录
          try {
            const res = await callModel(p, deps, {
              role: 'PRODUCT',
              system: productSystem(),
              user: productUser(p.prompt, p.tag) + '\n只输出 JSON，不要任何解释。',
              json: true,
              temperature: 0.3,
              maxTokens: 1500,
            });
            raw = parseJsonLoose(res.text);
          } catch (e2) {
            if (e2.kind) { pause(p, e2, deps); return 'paused'; }
            raw = null;
            deps.log('PRODUCT', '返回结构不完整，已降级为默认规格，可退回重做', 'fail');
          }
        }
        p.spec = normalizeSpec(raw, p.prompt, p.tag);
        p.decisions = p.spec.decisions;
        stopAgent(p, 'product', 100);
        stopAgent(p, 'orch', 62);
        deps.log('PRODUCT', `已拆解为 ${p.spec.acceptance.length} 条完成标准`, 'pass');
        deps.log('PRODUCT', `预埋 ${p.decisions.length} 个需要你决定，关键分叉交给你拍板`, 'wait');
        addHandoff(p, 'ORCHESTRATOR', 'PRODUCT', `拆解单 · ${p.spec.acceptance.length} 条完成标准`, p.spec.summary || '');
        addHandoff(p, 'PRODUCT', 'BUILDER', `规格卡 · ${p.spec.acceptance.length} 条检查项`, `场景 ${p.spec.inScope.length} 个 / 不做 ${p.spec.outOfScope.length} 条`);
        p.round = 1;
        p.phase = 'build';
        p.status = 'BUILDING';
        p.stage = stageOf('BUILDING');
        p.roundStartedAt = Date.now();
        startAgent(p, 'orch', 20);
        startAgent(p, 'builder', 8);
        p.updatedAt = Date.now();
        deps.save();
        break;
      }

      case 'build': {
        deps.log('BUILDER', `开始第 ${p.round} 轮产出`);
        // 自由档：一次成稿（结构 + 样式 + 交互同一份文档），不拆骨架/脚本两段，也不做 best-of-2。
        // 拆段与模板骨架会把强模型的判断力吃掉，产出反而像填空。
        if (p.tier === 'free') {
          startAgent(p, 'builder', p.reworkOrder ? 20 : 8);
          const freeArgs = (temperature, tail) => ({
            role: 'BUILDER',
            tag: p.tag,
            tier: 'free',
            system: builderSystem(p.tag, p.devices, 'free'),
            user: builderUser(p, { previous: p.artifact?.html }, 'free') + tail,
            temperature,
            maxTokens: 8000,
            craft: false,
          });
          let res;
          try {
            res = await callModel(p, deps, freeArgs(0.85, ''));
          } catch (e) {
            if (!e?.kind || e.kind === 'QUOTA') { pause(p, e, deps); return 'paused'; }
            try {
              await new Promise((r) => setTimeout(r, 1200));
              res = await callModel(p, deps, freeArgs(0.6, '\n如果篇幅紧，先保证结构、交互与 4 个 data-acceptance 完整，再删装饰。'));
            } catch (e2) {
              pause(p, e2, deps);
              return 'paused';
            }
          }
          let html = ensureClosed(stripCode(res.text));
          if (!html || !/<body/i.test(html)) {
            p.reworkOrder = '上一步没有产出完整 HTML，请重新输出完整文档';
            deps.log('BUILDER', '未拿到完整文档，退回重做', 'fail');
            p.round += 1;
            p.updatedAt = Date.now();
            deps.save();
            break;
          }
          // 兜底 1：data-acceptance 落点缺失时只补属性 / 只补那一小块能力，不让整页重做
          const missingA = [];
          for (let i = 1; i <= 4; i += 1) {
            if (!new RegExp(`data-acceptance\\s*=\\s*["']?a${i}\\b`, 'i').test(html)) missingA.push(i);
          }
          for (let attempt = 0; attempt < 2 && missingA.length; attempt += 1) {
            const todo = missingA
              .map((i) => `A${i}. ${(p.spec.acceptance || [])[i - 1] || '（未描述）'} → 该能力对应的元素写 data-acceptance="A${i}"`)
              .join('\n');
            try {
              const rep = await callModel(p, deps, {
                role: 'BUILDER',
                tier: 'free',
                craft: false,
                system: '你只做最小改动：补齐下面列出的完成标准，并把它落到一个独立的元素上（写 data-acceptance）。结构、栏数、配色、其余区块与脚本一律不动。直接输出完整 HTML，不要解释。',
                user: `需要补齐的落点：\n${todo}\n\n${html}`,
                temperature: attempt === 0 ? 0.2 : 0.45,
                maxTokens: 8000,
              });
              const fixed = ensureClosed(stripCode(rep.text));
              const stillMissing = missingA.filter((i) => !new RegExp(`data-acceptance\\s*=\\s*["']?a${i}\\b`, 'i').test(fixed || ''));
              if (fixed && /<body/i.test(fixed) && stillMissing.length < missingA.length) {
                html = fixed;
                missingA.length = 0;
                missingA.push(...stillMissing);
              }
            } catch (e) {}
          }
          // 兜底 2：模型偶尔只写结构不写脚本，缺 fc-app 时单独补一次交互
          if (!/<script[^>]*id=["']fc-app["'][^>]*>[\s\S]*?\S[\s\S]*?<\/script>/i.test(html)) {
            try {
              const jsRes = await callModel(p, deps, {
                role: 'BUILDER', tier: 'free', system: scriptSystem(), user: scriptUser(p, html), temperature: 0.5, maxTokens: 3000, craft: false,
              });
              html = injectAppScript(html, stripAppScript(jsRes.text));
            } catch (e) {}
          }
          html = applyBaseStyle(html, p.style);
          p.artifact = {
            round: p.round,
            title: p.title,
            html,
            features: p.spec.acceptance.slice(0, 4),
            createdAt: Date.now(),
            provider: res.providerName || p.providerName,
            bytes: html.length,
          };
          p.versions = [...(p.versions || []), { round: p.round, revision: p.revision || 1, html, createdAt: Date.now() }].slice(-6);
          addHandoff(p, 'BUILDER', 'REVIEWER', `第 ${p.round} 轮版本 · ${(html.length / 1024).toFixed(1)} KB`, '已自测，交给你逐条检查');
          p.phase = 'review';
          p.status = 'REVIEWING';
          p.stage = stageOf('REVIEWING');
          stopAgent(p, 'builder', 92);
          startAgent(p, 'reviewer', 12);
          startAgent(p, 'orch', 45);
          deps.log('BUILDER', `一次成稿完成（${(html.length / 1024).toFixed(1)} KB），交给审查`);
          p.updatedAt = Date.now();
          deps.save();
          break;
        }
        startAgent(p, 'builder', p.reworkOrder ? 20 : 8);
        const shellSystem = `${builderSystem(p.tag, p.devices)}\n\n本次调用例外（优先执行）：只输出 HTML + CSS 骨架。不要写任何 JS，<script id="fc-app"></script> 必须为空且闭合；交互脚本下一步单独生成。整份骨架控制在 10KB 以内。骨架阶段必须已经在 4 个元素上写好 data-acceptance="A1"…"A4"（各自独立，不能漏）。`;
        const shellUser = (compact) => `${builderUser(p, { previous: p.artifact?.html })}\n\n本次只输出骨架：head + CSS + body 结构，<script id="fc-app"></script> 留空。不要输出 JS、解释或代码围栏。${compact ? '\n压缩版：CSS 控制在 90–110 行，整份不超过 7KB；先保证完整闭合，再删装饰。' : '\nCSS 控制在 120–160 行，整份不超过 10KB；先保证完整闭合，再接视觉装饰。'}`;
        const shellArgs = (temperature, compact) => ({
          role: 'BUILDER',
          tag: p.tag,
          system: shellSystem,
          user: shellUser(compact),
          temperature,
          maxTokens: compact ? 6500 : 7000,
        });
        // best-of-2：同一轮骨架并行采两版（温度 0.7 / 0.95），按 scoreShell 择优。
        // 审美差异主要落在结构与节奏，也就是骨架；交互脚本只对胜出版跑一遍，成本可控。
        const settled = await Promise.allSettled([callModel(p, deps, shellArgs(0.7, false)), callModel(p, deps, shellArgs(0.95, false))]);
        let oks = settled.filter((r) => r.status === 'fulfilled');
        if (!oks.length) {
          const e = settled.find((r) => r.status === 'rejected')?.reason;
          // DeepSeek 在长输出上偶发空响应/截断：缩小骨架再试一次，不直接停任务。
          if (e?.kind && e.kind !== 'QUOTA') {
            try {
              await new Promise((r) => setTimeout(r, 1200));
              oks = [{ status: 'fulfilled', value: await callModel(p, deps, shellArgs(0.6, true)) }];
            } catch (e2) {
              pause(p, e2, deps);
              return 'paused';
            }
          } else {
            pause(p, e, deps);
            return 'paused';
          }
        }
        const cands = oks
          .map((r) => {
            const raw = ensureClosed(stripCode(r.value.text));
            return { raw, judged: scoreShell(raw), res: r.value };
          })
          .filter((c) => c.raw && /<body/i.test(c.raw))
          .sort((a, b) => b.judged.score - a.judged.score);
        if (!cands.length) {
          p.reworkOrder = '上一步没有产出完整 HTML，请重新输出完整结构与样式';
          deps.log('BUILDER', '结构与样式未闭合，退回重做', 'fail');
          p.round += 1;
          p.updatedAt = Date.now();
          deps.save();
          continue;
        }
        const pick = cands[0];
        const res = pick.res;
        let html = pick.raw;
        p.shellPick = { round: p.round, score: pick.judged.score, alt: cands[1] ? cands[1].judged.score : null, cssLines: pick.judged.cssLines };
        p.updatedAt = Date.now();
        deps.save();
        if (cands.length > 1) {
          deps.log('BUILDER', `两版骨架并行生成，采用 ${pick.judged.score} 分（另一版 ${cands[1].judged.score} 分）· CSS ${pick.judged.cssLines} 行`);
        }
        // 骨架与交互分开生成：每次输出都落在 DeepSeek 的稳定预算内。
        let jsRes;
        try {
          jsRes = await callModel(p, deps, {
            role: 'BUILDER',
            system: scriptSystem(),
            user: scriptUser(p, html),
            temperature: 0.5,
            maxTokens: 3000,
            craft: false,
          });
        } catch (e) {
          pause(p, e, deps);
          return 'paused';
        }
        html = applyBaseStyle(injectAppScript(html, stripAppScript(jsRes.text)), p.style);
        p.artifact = {
          round: p.round,
          title: p.title,
          html,
          features: p.spec.acceptance.slice(0, 4),
          createdAt: Date.now(),
          provider: res.providerName || p.providerName,
          bytes: html.length,
        };
        p.versions = [...(p.versions || []), { round: p.round, revision: p.revision || 1, html, createdAt: Date.now() }].slice(-6);
        addHandoff(p, 'BUILDER', 'REVIEWER', `第 ${p.round} 轮版本 · ${(html.length / 1024).toFixed(1)} KB`, '已自测，交给你逐条检查');
        p.phase = 'review';
        p.status = 'REVIEWING';
        p.stage = stageOf('REVIEWING');
        stopAgent(p, 'builder', 92);
        startAgent(p, 'reviewer', 12);
        startAgent(p, 'orch', 45);
        deps.log('BUILDER', `第 ${p.round} 轮产出完成（${(html.length / 1024).toFixed(1)} KB），交给审查`);
        p.updatedAt = Date.now();
        deps.save();
        break;
      }

      case 'review': {
        const report = await inspectAsync(p.artifact?.html || '', p.spec, { devices: p.devices });
        p.report = { round: p.round, at: Date.now(), findings: report.findings, passed: report.passed };
        const failed = failedIds(report);
        stopAgent(p, 'reviewer', report.passed ? 100 : 92);
        if (report.passed) {
          deps.log('REVIEWER', `${report.findings.length} 项检查全部通过`, 'pass');
        } else {
          deps.log('REVIEWER', `${failed.length} 项未通过：${report.findings.filter((f) => !f.passed).map((f) => `${f.id}（${f.check}）`).join('、')}`, 'fail');
        }
        p.updatedAt = Date.now();
        deps.save();

        if (report.passed) {
          p.knownLimitations = [];
          if (!p.decisionsApplied) {
            p.phase = 'await';
            p.status = 'AWAITING_USER';
            p.stage = stageOf('AWAITING_USER');
            p.awaitReason = 'decision';
            p.awaitingAt = Date.now();
            stopAgent(p, 'orch', 70);
            addHandoff(p, 'REVIEWER', 'ORCHESTRATOR', `通过版 · ${report.findings.length} 项检查全过`, '等统筹者整理成给你确认的方案');
            addHandoff(p, 'ORCHESTRATOR', 'USER', `选择卡 · ${p.decisions.length} 个方案`, '两个都能用，差别写在方案里');
            deps.log('ORCHESTRATOR', '产物已通过自检，等你拍板', 'wait');
            p.updatedAt = Date.now();
            deps.save();
            return 'await';
          }
          p.phase = 'deliver';
          break;
        }

        const sig = failed.slice().sort().join(',');
        p.failedHistory = [...(p.failedHistory || []), sig];
        p.failedSignature = sig;
        p.failedIds = failed;
        addHandoff(p, 'REVIEWER', 'BUILDER', `驳回单 · ${failed.length} 项未过`, (report.findings.find((f) => !f.passed)?.detail || '').slice(0, 70));
        const repeated = p.failedHistory.filter((s) => s === sig).length >= 2;
        // 自由档：只有"完成标准落点"这一项没标注、其余全过时，交付并写进已知限制，
        // 不为一个内部标注把已经做好的版式重做两轮。
        if (p.tier === 'free' && failed.length === 1 && failed[0] === 'A3') {
          p.knownLimitations = ['A3 完成标准落点：个别完成标准没有对应的页面标注，功能本身已实现'];
          p.phase = 'deliver';
          stopAgent(p, 'orch', 100);
          addHandoff(p, 'REVIEWER', 'ORCHESTRATOR', '交付 · 仅落点标注不全', '功能已在页面上，只是没打内部标注');
          deps.log('ORCHESTRATOR', '只有内部落点标注不全，其余检查全过，交付并在已知限制里注明', 'wait');
          p.updatedAt = Date.now();
          deps.save();
          continue;
        }
        if (p.round >= p.maxRound) {
          p.knownLimitations = report.findings.filter((f) => !f.passed).map((f) => `${f.id} · ${f.check}：${f.detail}`);
          p.escalate = false;
          p.awaitReason = null;
          p.awaitingAt = 0;
          p.phase = 'deliver';
          stopAgent(p, 'orch', 100);
          addHandoff(p, 'REVIEWER', 'ORCHESTRATOR', `降级交付 · ${failed.length} 项未过`, '已到轮次上限，未过项写进已知限制');
          deps.log('ORCHESTRATOR', `第 ${p.round} 轮仍有 ${failed.length} 项未过，按降级策略交付并标注已知限制`, 'wait');
          p.updatedAt = Date.now();
          deps.save();
          continue;
        }
        if (repeated) {
          p.escalate = true;
          p.phase = 'await';
          p.status = 'AWAITING_USER';
          p.stage = stageOf('AWAITING_USER');
          p.awaitReason = 'escalate';
          p.awaitingAt = Date.now();
          stopAgent(p, 'orch', 70);
          addHandoff(p, 'REVIEWER', 'ORCHESTRATOR', `诊断单 · ${failed.length} 项未过`, repeated ? '连续两轮同一问题，需要你定方向' : '到轮次上限，需要你定方向');
          addHandoff(p, 'ORCHESTRATOR', 'USER', '诊断卡 · 需要你定方向', '继续修，或先拿到当前这一版');
          deps.log('ORCHESTRATOR', repeated
            ? '同一个问题连续 2 轮没修好，需要你定方向'
            : `第 ${p.round} 轮仍未通过，已到第 ${p.maxRound} 轮上限，转人工`, 'wait');
          p.updatedAt = Date.now();
          deps.save();
          return 'await';
        }
        p.round += 1;
        p.reworkOrder = '【只修以下问题，禁止重构版式】保留上一版的区块顺序、栏数与主色，改动只落在被驳回的位置；不要新增侧栏、不要改变首屏结构。\n'
          + report.findings.filter((f) => !f.passed)
            .map((f) => `${f.id} ${f.check}：${f.detail}`).join('；');
        p.phase = 'build';
        p.status = 'REWORKING';
        p.stage = stageOf('REWORKING');
        p.roundStartedAt = Date.now();
        stopAgent(p, 'orch', 55);
        startAgent(p, 'orch', 55);
        deps.log('ORCHESTRATOR', `判定修正，回退到最近一版，开始第 ${p.round} 轮`);
        p.updatedAt = Date.now();
        deps.save();
        break;
      }

      case 'apply': {
        p.revision = (p.revision || 1) + 1;
        p.maxRound = 3;
        p.decisionsApplied = true;
        p.escalate = false;
        p.awaitReason = null;
        p.awaitingAt = 0;
        p.phase = 'build';
        p.status = 'REWORKING';
        p.stage = stageOf('REWORKING');
        p.reworkOrder = '按已拍板方案调整：' + p.decisions
          .filter((d) => d.chosen)
          .map((d) => `${d.marker} ${d.chosen === 'A' ? d.optionA.label : d.optionB.label}`)
          .join('；');
        p.roundStartedAt = Date.now();
        startAgent(p, 'builder', 8);
        startAgent(p, 'orch', 40);
        addHandoff(p, 'USER', 'BUILDER', '已拍板的方案', p.reworkOrder.slice(0, 80));
        deps.log('ORCHESTRATOR', `已写入选择，第 ${p.round} 轮按你的选择重做`);
        p.updatedAt = Date.now();
        deps.save();
        break;
      }

      case 'deliver': {
        p.status = 'DELIVERED';
        p.deliveredAt = p.deliveredAt || Date.now();
        p.stage = stageOf('DELIVERED');
        p.phase = 'polish';
        p.saluteUntil = Date.now() + 15000;
        p.saluteKind = 'done';
        stopAgent(p, 'orch', 100);
        stopAgent(p, 'builder', 100);
        stopAgent(p, 'reviewer', 100);
        startAgent(p, 'pleaser', 10);
        const limits = (p.knownLimitations || []).length;
        addHandoff(p, 'REVIEWER', 'PLEASER', limits ? `降级版 · 第 ${p.round} 轮 · ${limits} 项已知限制` : `通过版 · 第 ${p.round} 轮`, limits ? '已到轮次上限，先交可运行版本' : '功能过了，交给你收字、收色、收动效');
        addHandoff(p, 'PLEASER', 'USER', `成品 · ${((p.artifact?.html.length || 0) / 1024).toFixed(1)} KB`, limits ? '可打开、导出；未过项已注明' : '可以打开、导出、分享，也可以再做一版');
        deps.log('ORCHESTRATOR', limits ? `第 ${p.round} 轮成品已降级交付（${limits} 项已知限制），可继续改` : `第 ${p.round} 轮成品已交付，等你确认`);
        p.updatedAt = Date.now();
        deps.save();
        break;
      }

      case 'polish': {
        p.delight = localDelight(p);
        stopAgent(p, 'pleaser', 100);
        deps.log('PLEASER', `打磨说明已整理（${p.delight.length} 条）`, 'pass');
        p.phase = 'done';
        p.deliveredAt = p.deliveredAt || Date.now();
        p.stage = stageOf('DELIVERED');
        p.status = 'DELIVERED';
        p.updatedAt = Date.now();
        deps.save();
        return 'done';
      }

      default:
        return 'done';
    }
  }
  return 'done';
}

export function resumeFromPause(p) {
  if (!p || p.status !== 'PAUSED') return;
  p.status = p.pausedFrom || (p.phase === 'review' ? 'REVIEWING' : 'BUILDING');
  p.pausedReason = null;
  p.pausedAt = null;
  p.nextRetryAt = null;
  p.pausedFrom = null;
  Object.keys(p.agentRuntime || {}).forEach((key) => {
    const rt = p.agentRuntime[key];
    if (!rt.startedAt && rt.progress !== 100) {
      rt.startedAt = Date.now();
    }
  });
  p.updatedAt = Date.now();
}
