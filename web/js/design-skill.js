// design-skill：客户端只保留"记忆卡 + 本类版式增量"。
// 完整的 iOS 18 / iPadOS 18 平台规范放在服务端 server/design-system.mjs，
// 由 /api/complete 作为稳定前缀注入——前端不再每次拼一大段，模型也靠前缀缓存"记住"。

export const DESIGN_MEMORY = `设计记忆（长期有效，每次产出都按此执行，不必再解释）：
- 平台是 iOS 18 / iPadOS 18：SF 字号阶梯（LargeTitle 34/700、Headline 17/600、Body 17/400、Footnote 13、Caption 12），正文 17px，行高 ≥1.4，中文不加字距。
- 底色 systemGroupedBackground（亮 #F2F2F7 / 暗 #000000），卡片 secondarySystemGroupedBackground（亮 #FFFFFF / 暗 #1C1C1E）；文字 label，次要 secondaryLabel 60%。
- 只有一个强调色（亮 #007AFF / 暗 #0A84FF），状态色只给状态点（#34C759 / #FF9500 / #FF3B30）。
- 圆角三种：控件 10、分组 12–16、浮层 26；间距 8 递进；触控 ≥44pt。
- 按钮四型 Filled / Tinted / Plain / Destructive，一屏只有一个 Filled，全宽只出现在表单底部或 sheet 内。
- 玻璃只给悬浮层（导航栏、tab bar、sheet），内容卡无阴影无玻璃；hairline 0.5–1px。
- 结构：Large Title + inset grouped 列表（行 44pt、hairline 从 16pt 起、行尾 chevron）+ 移动端底部 tab bar / ≥900pt 侧边栏。
- 导航栏标题与首屏大标题不要同时出现同一串文字（重复标题是最明显的假原生破绽）：未滚动时导航栏只保留左右操作，标题留空或用更短的分组名。
- 整页只有一个版心容器（移动端左右 16px；桌面 max-width 680–720px 居中）：Large Title、说明、所有分组卡都在它里面，左基线必须对齐，禁止标题贴屏幕边而卡片居中。
- 分组卡默认占满版心宽度；卡宽不要等于内容宽，也不要小于版心的 60%。
- 动效 160–320ms、cubic-bezier(.32,.72,0,1)、按压 .97；禁止循环动画。
- 按钮永不被 flex 挤扁：flex:0 0 auto、白底文字 nowrap、最小宽度 88pt；同一行里说明文字用 flex:1; min-width:0 让位。
- 标题用名词短语，按钮用动词，说明给数字，不用营销词、不用感叹号。`;

export const ART_DIRECTION = {
  页面: `本类版式（内容/展示页，iOS 原生感优先）：
- 移动：Large Title 34/700 左对齐（≤10 字，单行），下面一句 15–16px secondaryLabel 说明，再一行 13px 元信息（时间 / 地点 / 数量）。
- 桌面（≥900pt）：不用底部 tab bar，改左侧 320pt 侧边栏（分组标题 13px + 条目 32pt 高、10pt 圆角、选中为强调色 12% 底 + 强调色文字），正文列宽 ≤680pt。
- 主体用 inset grouped：分组标题 13px secondaryLabel，卡内行 44pt（两行 60pt），行尾放值或 chevron，卡与卡之间 32pt。
- 主行动：移动端底部悬浮条（毛玻璃 + 上 hairline + 50pt Filled 按钮）；桌面端放 hero 右上的 Filled（宽由内容决定）或 Tinted，不要满宽实心。
- 首屏与分组共用同一版心；hero 的大标题、说明、元信息左边缘必须和下方卡片的左边缘在同一条竖线上。
- 首屏右侧或下方可以放一个真实信息元素（大数字 34/700、状态点 + 文字、竖向 hairline），不要留半屏空白。`,
  工具: `本类版式（表单/计算工具）：
- 顶部 44pt 导航栏：左侧标题 17/600，右侧一个 Plain 操作；下方 hairline。
- 内容用 inset grouped 表单：每行 44pt，标签 17/400，值右对齐 secondaryLabel，输入控件去边框、透明底。
- ≥900pt 双栏：左输入（≤420pt）、右结果，中间 1px hairline；移动端单列堆叠。
- 结果区用 17px 等宽数字（tabular-nums），大数字 34/700，不要给数字加字距。
- 底部一个 50pt Filled 主按钮（全宽仅在移动端），错误提示用 red 13px 放在按钮上方 8pt 处。
- 留白走 8pt 递进；不要给每栏加卡片边框，用 hairline 与分组即可。`,
  自动化: `本类版式（数据/状态看板，深色为默认）：
- 底 #000000，卡 #1C1C1E，hairline #545458（65%），主文 #FFFFFF，次要 60% 白。
- 顶部：Large Title 28–34/700 + 右侧状态（7px 色点 + 13px 文字，绿 #34C759 运行 / 橙 #FF9500 等待 / 红 #FF3B30 异常）。
- 指标：一张卡内三列，列间 1px hairline；数字 34/700 tabular-nums，标签 12px 60% 白，下面一行 12px 对比说明。不要三张独立卡片。
- 列表/时间线：行高 44pt，左侧 1px 竖线 + 7px 节点（当前项强调色 + 30% 光环），每行 17px 标题 + 13px 时间。
- 表格状态只用一个色点 + 文字，禁止整行填色；空数据显示"本轮无记录"并给下一步。
- ≥900pt：三栏（导航 320 / 主区 / 检查器 320），移动端单列。`,
  表单: `本类版式（表单/收集，560pt 单列）：
- 版心 560pt 居中，字段组一张白卡（圆角 16），组标题 13px 在卡外。
- 字段行 44–52pt：左标签 17px、右输入 17px（输入右对齐、无边框、透明底）；行间 hairline 从 16pt 起。
- 必填/限制用 13px 次要文字写在字段下 6pt；校验失败换成 #FF3B30 同位置，不弹窗。
- 底部 50pt Filled 提交（移动端全宽），下方 13pt 说明"提交后会发生什么"。
- 提交成功同页换成结果面板（44pt 线条对勾 + 22/600 标题 + Plain「再填一份」），绝不跳页、不用 alert。`,
  长文: `本类版式（长文/文档，阅读优先）：
- 白底 #FFFFFF、680pt 阅读列；标题 34/700、摘要 15px #6E6E6E、作者与日期 13px。
- 正文 17px / 行高 1.75；节标题 22/600，上间距 40pt、下 12pt；段落间距 16pt。
- 引用左侧 2pt 强调色；代码/数据块 13px 等宽 + #F2F2F7 底 + 10pt 圆角。
- 章节 ≥4 时给一张 40pt 行的目录卡（圆角 12），否则省略；不要浮动目录按钮。
- 结尾 hairline + 一行「有用 / 没用」反馈；不要满屏卡片和渐变标题。`,
  商品: `本类版式（商品/菜单/价目）：
- 顶部 16:9 图位（渐变色块或纹理，圆角 16pt），不引用外部图片。
- 标题 28/700 + 价格 28/700 tabular-nums（强调色，仅此一处）+ 13pt 库存/规格信息。
- 规格选项用 44pt 高 chip（10pt 圆角，选中强调色 12% 底 + 强调色文字），最多 8 个。
- 明细用白卡 44pt 行（左标题 / 右值 + chevron），可折叠说明点击展开 15pt 正文。
- 底部 fixed 毛玻璃条：左价格 17/600、右 50pt Filled「加入」；移动端按钮最小宽 140pt。`,
  小游戏: `本类版式（全屏游戏，iOS 舞台感）：
- 底 #000000，舞台卡 #1C1C1E、圆角 26pt、内边距 20pt；只用一个强调色（#FF9F0A 琥珀或 #30B0C7 青）。
- HUD：三列，格间 1px hairline，标签 11–12px 60% 白，数字 30–34/700 tabular-nums、不加字距；每格固定 64pt 高，HUD 不能被网格 1fr 拉高（.stage 用 grid-template-rows:auto auto minmax(320px,1fr) auto，HUD 行 auto）。
- 游戏区：极淡强调色径向渐变（6%）+ 一圈 0.5px 虚线刻度；不要网格、粒子、循环光晕。
- 开始遮罩：rgba(0,0,0,.62) + blur(20px)，居中 50pt Filled 按钮（圆角 10）+ 一行 13px 规则；除按钮外不要堆插画。
- 结算：从底部升起的 sheet（圆角 26、抓手 36×5），34/700 得分 + 13px 最高分，下面一个 50pt Filled「再来一局」。
- 初始态必须 display:none 结算卡；遮罩与结算绝不能同时可见。`,
};

export function designSkillFor(tag) {
  const dir = ART_DIRECTION[tag] || ART_DIRECTION.页面;
  return `${DESIGN_MEMORY}\n\n${dir}`;
}