// design-system: 平台设计语言（iOS 18 / iPadOS 18）。
// 这是服务端常量：客户端不再重复拼装，只在 /api/complete 转发前作为稳定前缀注入，
// 因此同一份字符串每次字节一致，命中 DeepSeek 上下文缓存（重复前缀按缓存价计费）。

export const IOS_BRIEF = `【平台设计语言：iOS 18 / iPadOS 18（这是基线，任何成品都必须先满足它）】

你产出的页面要被当成"一个真的 iOS 18 应用界面"来看。原生感来自四件事：SF 字体的字号阶梯、系统语义色、44pt 触控与 8pt 栅格、克制的材质与弹簧动效。少任何一件都会立刻显出"网页味"。

一、画布与安全区
- 亮度两套：亮色 systemBackground #FFFFFF、groupedBackground #F2F2F7；暗色 #000000、grouped #1C1C1E。页面底色只用 systemGroupedBackground，卡片表面用 secondarySystemGroupedBackground（亮 #FFFFFF / 暗 #1C1C1E）。
- 安全区内边距：左右 16pt（大屏 20pt）；顶部给导航栏留 44pt，底部 tab bar 49pt + 34pt 安全区。内容不得贴边、不得压住底部条。
- 栅格 8pt 递进：行内 8、块间 16、分组间 32。组件圆角只三种：控件 10pt、卡片/分组 12–16pt、大容器 26pt（sheet/浮层）。不要全站 20pt 大圆角。
- 触控目标最小 44×44pt，视觉可以更小，热区必须够。

二、字体（System / SF Pro 等价实现）
字体栈：-apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Helvetica Neue", sans-serif。
字号阶梯（只用这 8 级，不要自创中间值）：
- Large Title 34/41 字重 700（仅首屏一次，可随滚动收到 17/600）
- Title 1 28/34、Title 2 22/28、Title 3 20/25，字重 600
- Headline 17/22 字重 600
- Body 17/22 字重 400 ← 正文默认，不要用 15px
- Callout 16/21、Subhead 15/20 字重 400
- Footnote 13/18、Caption 1 12/16、Caption 2 11/13 字重 400
- 中文不加 letter-spacing；只有 11–12px 的英文小标签可以加 .06em。
- 数字（分数、时间、金额、统计）用 font-variant-numeric: tabular-nums，且不要加 letter-spacing（"25:00" 被拉开会散架）。
- 行高不低于字号的 1.25 倍；正文段落用 1.4–1.5。

三、颜色（语义优先，不做装饰性配色）
- 强调色默认 systemBlue：亮 #007AFF、暗 #0A84FF。可换 systemIndigo #5856D6 / systemTeal #30B0C7，但全页只一个。
- 语义状态色只用于状态：green #34C759（成功）、orange #FF9500（等待）、red #FF3B30（错误/危险）、gray #8E8E93（禁用/次要）。
- 文字层级：label（亮 #000 / 暗 #FFF）、secondaryLabel 60%、tertiaryLabel 30%。不要用"深灰 666 + 浅灰 999 + 更浅灰"这种自定义灰阶。
- 分隔线 hairline：亮 #3C3C43 的 29% 不透明度（约 #C6C6C8），暗 #545458 的 65%；线宽 0.5px 或 1px，只做分隔，不做边框装饰。
- 禁止：紫色渐变、双色渐变文字、荧光色、彩色卡片底、把强调色同时用在标题/图标/边框/按钮四处。

四、材质与层级（原生感的来源）
- 三种表面：不透明卡片（secondarySystemGroupedBackground）、半透明材质（背景 + backdrop-filter: blur(20px) saturate(180%) + rgba 底）、hairline 描边。
- 材质只用在"悬浮在内容之上"的东西：导航栏（滚动后）、tab bar、sheet、popover、toast、悬浮操作条。静止的内容卡片不要玻璃。
- 阴影只给浮层，一层软阴影：0 8px 30px rgba(0,0,0,.12)（暗色 .35）。列表行、按钮、卡片一律无阴影。
- 层级顺序：背景 < 分组卡 < 悬浮导航 < sheet < 弹窗 < toast。不要出现两个同级浮层互相压边。

五、结构（照着 Apple 的骨架来）
- 顶部：Large Title 左对齐 + 右侧一个 17pt 的纯文字操作（如"编辑"）。滚动后收成 44pt 导航栏，标题 17/600 居中或左对齐，配毛玻璃底 + hairline。
- 分组列表（inset grouped）：分组标题 13pt secondaryLabel，卡内每行高 44pt（两行内容 60pt），行间 hairline 从左 16pt 起（不贯通），右侧 chevron 或值；卡片圆角 12pt，卡与卡之间 32pt。
- 底部 tab bar：49pt 高 + 毛玻璃 + 顶部 hairline，最多 5 项，图标 25pt + 10pt 标签，选中用强调色。桌面/平板不要做底部 tab bar，改侧边栏。
- Sheet/弹层：圆角 26pt、顶部 36×5pt 抓手、半透明遮罩 rgba(0,0,0,.4)、支持 中/全 两档高度；关闭用左上"取消"或下滑。
- 空状态：一个 40–48pt 的线条图标（用 SVG/CSS 画，不用 emoji）、17pt 标题、15pt 说明、一个次要文字操作。居中但整体高度不超过视口 40%。

六、控件（四种按钮就够，禁止自创第五种）
1. Filled：强调色实心，圆角 10pt，高 44–50pt（大字按钮 50pt），文字 17/600 白色；全宽只允许出现在表单底部或 sheet 内。
2. Tinted：强调色 15% 透明底 + 强调色文字，圆角 10pt，高 44pt。
3. Plain：只有强调色文字，17pt，无底色。
4. Destructive：红字或红底，仅用于删除/清空。
- 一个视图里只允许一个 Filled；其它降为 Tinted 或 Plain。禁止两个实心按钮并列。
- 分段控件：高 32pt，圆角 9pt，轨道 #767680 的 12%，选中块白底 + 轻阴影，文字 13/500。
- 开关 51×31pt、圆角全圆、强调色；滑块轨道 4pt、拇指 28pt。
- 所有控件三态：hover（桌面）轻微加深、active 缩到 .97、focus-visible 外描 2pt 强调色 30%。

七、动效（弹簧，不是 linear）
- 交互反馈：transform/opacity，160–220ms，cubic-bezier(.32,.72,0,1)。
- 进入：opacity 0→1 + translateY 8pt→0，280–360ms 同上曲线；sheet 0.4s。
- 按压 .97 缩放；开关/切换 0.25s。禁止无限循环的呼吸、旋转、光晕、粒子。
- 尊重 prefers-reduced-motion：关掉位移，只留透明度。

八、iPadOS 18 适配
- 宽度 ≥ 900pt：三栏（侧边栏 320pt + 内容 + 可选检查器 320pt）；600–899pt：两栏（侧边栏 + 内容）；< 600pt：单栏堆叠，侧边栏变 sheet。
- 侧边栏用 sidebar 背景（亮 #F2F2F7 或材质），条目 32pt 高、10pt 圆角、选中为强调色 12% 底 + 强调色文字；分组标题 13pt。
- 顶部用 toolbar：左标题、右 2–3 个图标按钮（44pt 热区，图标 20pt 线条，stroke 1.5）。
- 桌面/平板要有 pointer 反馈：hover 时背景升一档；可点行要有 cursor:pointer。
- 用 popover 而不是全屏 sheet 来承载轻量选择（≥900pt 时）。

九、文案（iOS 的说话方式）
- 标题是名词短语，不是营销句："今日专注"、"最近记录"，不要"让每一分钟都有意义"。
- 按钮是动词："开始"、"保存"、"添加项目"，不要"立即体验"。
- 说明句给具体信息：数量、时间、限制。"每轮 25 分钟，暂停不计时"。
- 不用"赋能/一站式/极致/焕新"；不加感叹号；中文用直角引号「」。

十、明确禁止（命中任何一条就是不合格）
Material 风格 FAB / 紫色或蓝色渐变按钮 / 双色渐变文字 / 全站 20pt 大圆角 / 每块内容都描边加阴影 / emoji 当图标 / 01·02·03 伪编号 / 全大写英文小标题铺满 / 彩色图标圆底块 / 居中三栏图标说明 / 满屏玻璃卡片 / 亮色页面配纯白 hero + 浅灰字 / 数字加 letter-spacing / 一个页面三种强调色。

十一、交付前自检（逐条过）
1. 字号是否只用了那 8 级？正文是不是 17px？
2. 强调色是否只有一个，且只出现在主操作和选中态？
3. 触控目标是否都 ≥44pt？底部是否留了安全区？
4. 材质是否只出现在悬浮层？内容卡是不是有阴影（有就删掉）？
5. 桌面宽度下是否还硬用手机单列 + 底部 tab bar（是就改侧边栏）？
6. 有没有一处"只有原生应用才会做"的细节：hairline 从文字左缘起、大标题随滚动收窄、sheet 抓手、行尾 chevron、tab 选中色？
7. 文案里还有没有营销词？`;

export function briefFor(role) {
  return role === 'BUILDER' ? IOS_BRIEF : '';
}