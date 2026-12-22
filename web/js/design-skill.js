// design-skill：客户端只保留"记忆卡 + 本类版式增量 + 设备适配"。
// 完整平台规范放在服务端 server/design-system.mjs（iOS 26 / iPadOS 26，无液态玻璃），
// 由 /api/complete 作为稳定前缀注入——前端不再每次拼一大段，模型靠前缀缓存"记住"。

export const DESIGN_MEMORY = `设计记忆（长期有效，每次产出都按此执行，不必再解释）：
- 平台是 iOS 26 / iPadOS 26 的排版与结构，但**不用液态玻璃**：所有表面实心，只有固定条允许 92% 不透明 + blur(12px) + hairline，禁止反光、高光描边、折射。
- 字号阶梯：LargeTitle 34/700（一页一次）、Title1 28、Title2 22、Title3 20/600、Headline 17/600、Body 17/400、Callout 16、Subhead 15、Footnote 13、Caption 12；正文 17px，中文不加字距，数字 tabular-nums 且不加字距。
- 底色 grouped（亮 #F2F2F7 / 暗 #000000），卡片面（亮 #FFFFFF / 暗 #1C1C1E），浮层面（暗 #2C2C2E）；文字 label，次要 secondaryLabel 60%。
- 只有一个强调色（亮 #007AFF / 暗 #0A84FF），状态色只给状态点（#34C759 / #FF9500 / #FF3B30）。
- 圆角三档：控件 12、分组卡 20、浮层 28；间距 4/8 递进；触控 ≥44pt；**不做胶囊按钮**（分段控件、开关除外）。
- 按钮四型 Filled / Tinted / Plain / Destructive：一屏只有一个 Filled，全宽只出现在表单底部或 sheet 内；按钮 flex:0 0 auto、nowrap、min-width 88pt，永不被压扁。
- 结构：Large Title + inset grouped 列表（行 44pt、hairline 从 16pt 起、行尾 chevron）+ 手机底部 tab bar 49pt / ≥768pt 侧边栏。
- 导航栏标题与首屏大标题不要重复同一串文字（重复标题是最明显的假原生破绽）：未滚动时导航栏只留左右操作。
- 整页一个版心（手机左右 16px，电脑 max-width 920px 居中）：大标题、说明、所有分组卡左基线对齐；卡占满版心，不要等于内容宽。
- 动效 160–340ms、cubic-bezier(.32,.72,0,1)、按压 .97；禁止循环动画。
- 标题用名词短语，按钮用动词，说明给数字，不用营销词、不用感叹号。
- 0 值的进度条必须有常驻轨道（高 6–8px、圆角 999、rgba(118,118,128,.16)），填充可为 0；同一组数字不许在两张卡里重复；页面底部空白不超过视口 30%；多端两列时左列 flex:1、右列固定 320–360px，合计占满版心。`;

// 自由档：能力足够的模型（DeepSeek 主力）只吃这一页底线，结构由它自己判断。
export const FREE_HAND = `交付底线（只这些是硬要求，其余你自己判断）：
- 一次输出完整 HTML（内联 CSS + 内联 JS），结构自己定，不要套模板、不要模拟某个现成页面。
- <!doctype html> + <html lang="zh-CN"> + 完整闭合；<title> 非空；<meta name="viewport">。
- 375px 不横向滚动；可点目标 ≥44px；正文与背景对比 ≥4.5:1。
- 交互放在 </body> 前的 <script id="fc-app"> 内，必须完整、必须真的能用。
- 4 条完成标准各落在一个独立元素上：data-acceptance="A1"…"A4"，一个元素只写一个。
- 不引外部 JS/CSS/字体/图片；不出现 TODO / lorem / undefined / 空 href；产物 24KB 以内。
- 中文文案写具体信息（数量、时间、限制），不写营销词与感叹号；数字 tabular-nums 且不加字距。
- 视觉上要有取舍：一个视觉主角、一个强调色、一处让人记住的细节；宁可少一块，也不要凑数。
- 版面要平衡：宽屏下内容不要挤成左边一条，主内容区给出明确版心（约 960–1120）并居中，或左右两栏各自用满；任何一屏里连续空白不超过三分之一屏。
- 信息少的时候把主要控件做大占住舞台（大数字、大计时、大输入区），不要"小卡片 + 半屏空气"的排法。
- 区块之间的宽度关系要有理由：主区优先、侧栏次之，不要所有块都一样宽地往下堆。`;

export const ART_DIRECTION = {
  页面: `本类版式（内容/展示页，iOS 原生感优先）：
- 手机：Large Title 34/700 左对齐（≤10 字，单行），下一行 15px secondaryLabel 说明，再一行 13px 元信息（时间 / 地点 / 数量）。
- 平板 768 / 电脑 1200：不用底部 tab bar，改左侧 300pt 侧边栏（分组标题 13px + 条目 32pt 高、10pt 圆角、选中为强调色 12% 底 + 强调色文字），正文列 ≤920pt。
- 主体 inset grouped：分组标题 13px secondaryLabel，卡内行 44pt（两行 60pt），行尾放值或 chevron，卡与卡之间 32pt。
- 主行动：手机底部固定条（92% 面 + 上 hairline + 50pt Filled）；电脑放右上的 Filled（宽由内容决定），不要满宽实心。
- 首屏与分组共用同一版心；hero 大标题、说明、元信息左边缘与下方卡片左边缘同一条竖线。
- 首屏若要放一个信息元素（大数字/状态），必须落在版心内并与标题同左基线，禁止悬浮在页面右上角变成孤立装饰；也不要用它跟下方统计卡重复。`,
  工具: `本类版式（表单/计算工具）：
- 顶部 44pt 导航栏：左侧 17/600 标题，右侧一个 Plain 操作；下方 hairline。
- 内容用 inset grouped 表单：行 44pt，标签 17/400，值右对齐 secondaryLabel，输入控件去边框、透明底。
- ≥768pt 双栏：左输入（≤420pt）、右结果，中间 1px hairline；手机单列堆叠。
- 结果用 17px tabular-nums，大数字 34/700，不加字距。
- 底部一个 50pt Filled（全宽仅在手机），错误提示 red 13px 放按钮上方 8pt。
- 留白走 8pt 递进；用 hairline 与分组分层，不要给每栏套边框。`,
  自动化: `本类版式（数据/状态看板，深色为默认）：
- 底 #000000，卡 #1C1C1E，hairline #545458（65%），主文 #FFFFFF，次要 60% 白。
- 顶部：Large Title 28–34/700 + 右侧状态（7px 色点 + 13px 文字，绿 #34C759 运行 / 橙 #FF9500 等待 / 红 #FF3B30 异常）。
- 指标：一张卡内三列，列间 1px hairline；数字 34/700 tabular-nums，标签 12px 60% 白，下一行 12px 对比说明。不要三张独立卡片。
- 列表/时间线：行高 44pt，左 1px 竖线 + 7px 节点（当前项强调色 + 30% 光环），每行 17px 标题 + 13px 时间。
- 状态只用一个色点 + 文字，禁止整行填色；空数据显示「本轮无记录」并给下一步。
- ≥1200pt 三栏（导航 300 / 主区 / 检查器 320），手机单列。`,
  表单: `本类版式（表单/收集，560pt 单列）：
- 版心 560pt 居中，字段组一张白卡（圆角 20），组标题 13px 写在卡外。
- 字段行 44–52pt：左标签 17px、右输入 17px（右对齐、无边框、透明底）；行间 hairline 从 16pt 起。
- 必填/限制用 13px 次要文字写在字段下 6pt；校验失败换 #FF3B30 同位置，不弹窗。
- 底部 50pt Filled 提交（手机全宽），下方 13pt 说明「提交后会发生什么」。
- 提交成功同页换成结果面板（44pt 线条对勾 + 22/600 标题 + Plain「再填一份」），绝不跳页、不用 alert。`,
  长文: `本类版式（长文/文档，阅读优先）：
- 白底 #FFFFFF、680–720pt 阅读列；标题 34/700、摘要 15px #6E6E6E、作者与日期 13px。
- 正文 17px / 行高 1.75；节标题 22/600，上间距 40pt、下 12pt；段落 16pt。
- 引用左侧 2pt 强调色；代码/数据块 13px 等宽 + #F2F2F7 底 + 12pt 圆角。
- 章节 ≥4 时给一张 40pt 行的目录卡（圆角 12），否则省略；不要浮动目录按钮。
- 结尾 hairline + 一行「有用 / 没用」反馈；不要满屏卡片和渐变标题。`,
  商品: `本类版式（商品/菜单/价目）：
- 顶部 16:9 图位（纯色块或极淡纹理，圆角 20），不引用外部图片。
- 标题 28/700 + 价格 28/700 tabular-nums（强调色，仅此一处）+ 13pt 库存/规格信息。
- 规格选项用 44pt 高 chip（12pt 圆角，选中强调色 12% 底 + 强调色文字），最多 8 个。
- 明细用白卡 44pt 行（左标题 / 右值 + chevron），点行展开 15pt 说明。
- 底部固定条（92% 面 + hairline）：左价格 17/600、右 50pt Filled「加入」；按钮最小宽 140pt。`,
  小游戏: `本类版式（全屏游戏，iOS 舞台感）：
- 底 #000000，舞台卡 #1C1C1E、圆角 28pt、内边距 20pt；只用一个强调色（#FF9F0A 琥珀或 #30B0C7 青）。
- HUD：三列，格间 1px hairline，标签 11–12px 60% 白，数字 30–34/700 tabular-nums、不加字距；每格固定 64pt 高，HUD 不能被网格 1fr 拉高（.stage 用 grid-template-rows:auto auto minmax(320px,1fr) auto）。
- 游戏区：极淡强调色径向渐变（6%）+ 一圈 0.5px 虚线刻度；不要网格、粒子、循环光晕。
- 开始遮罩：rgba(0,0,0,.62) + blur(20px)，居中 50pt Filled 按钮（圆角 12）+ 一行 13px 规则；除按钮外不要堆插画。
- 结算：从底部升起的 sheet（圆角 28、抓手 36×5），34/700 得分 + 13px 最高分，下面 50pt Filled「再来一局」。
- 初始态必须 display:none 结算卡；遮罩与结算绝不能同时可见。`,
};

// 设备适配增量：项目里勾了几端，就只要求哪几端成立（手机永远是基线）
const DEVICE_LINES = {
  phone: '手机（375–430）：单列、左右 16pt、底部 49pt 固定条 + 安全区、触控 ≥44pt、375px 不横向滚动。',
  tablet: '平板（≥768）：两列（侧栏/列表 + 详情），侧栏行 32pt 高、10pt 圆角，轻量选择用 popover，顶部 toolbar 左右分置。',
  desktop: '电脑（≥1200）：侧栏 300 + 内容 ≤920（可选右栏 320），hover 与 focus-visible 必须存在，主按钮不满宽。',
};

const DEVICE_NAMES = { phone: '手机', tablet: '平板', desktop: '电脑' };

export function deviceBriefFor(devices) {
  const list = (Array.isArray(devices) && devices.length ? devices : ['phone']).filter((d) => DEVICE_LINES[d]);
  const multi = list.length > 1;
  return [
    `适配设备（本次必须这几端都成立）：${list.map((d) => DEVICE_NAMES[d]).join(' · ')}`,
    ...list.map((d) => '- ' + DEVICE_LINES[d]),
    multi
      ? '- 断点用 min-width（768 / 1200）写，先写手机默认样式，每个断点只改列数、侧栏、间距；必须有真实 @media 生效。'
      : '- 只做单端时也要保证该端在 375 / 430 / 768 / 1440 下不塌版；仍然写清楚所用断点。',
  ].join('\n');
}

export function designSkillFor(tag, devices) {
  const dir = ART_DIRECTION[tag] || ART_DIRECTION.页面;
  return `${DESIGN_MEMORY}\n\n${dir}\n\n${deviceBriefFor(devices)}`;
}