// design-corpus: 两层规范 + 按原型选的"水准参照"。
//   1) server/design-principles.md  正确性准则（来自重构验收报告）
//   2) server/design-craft.md       质感工艺（chris-skills/de-ai-ui 蒸馏：栅格 / 90-8-2 / 圆角阶梯 / 文案提纯）
//   3) server/exemplars.mjs         水准参照成品：按标签选一份，只抄结构与节奏，内容必须换成本次需求
// 改规范只改 md，不用动代码。参照库按标签切分，注入的永远是"这一类该长成什么样"，前缀仍按标签稳定，可命中缓存。

import { readFileSync } from 'node:fs';
import {
  EXEMPLAR_LANDING, EXEMPLAR_TOOL, EXEMPLAR_DASHBOARD,
  EXEMPLAR_FORM, EXEMPLAR_GAME, EXEMPLAR_ARTICLE, EXEMPLAR_PRODUCT,
} from './exemplars.mjs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));

export const PRINCIPLES_SOURCE = '《ForgeCrew 重构验收报告》v1.0 + chris-skills 去 AI 味工艺 v2.0';

function load(file) {
  try {
    const raw = readFileSync(join(here, file), 'utf8');
    return raw.replace(/^---[\s\S]*?---\s*/m, '').trim();
  } catch {
    return '';
  }
}

const BODY = load('design-principles.md');
const CRAFT = load('design-craft.md');

export const CRAFT_BRIEF = BODY
  ? `【界面工程准则（通用版，与上面的平台设计规范同时生效；两者冲突时以平台规范为准）】\n${BODY}`
  : '';

export const TASTE_BRIEF = CRAFT
  ? `【去 AI 味工艺（质感层；准则负责"不错"，这一层负责"好看"，两份都要执行）】\n${CRAFT}`
  : '';

// 每种标签配一份参照，并写清"该借什么"。键与前端 TAGS 一致。
const REFS = {
  页面: {
    code: EXEMPLAR_LANDING,
    borrow: '块序：顶部导航 → 主张区（小标签 + 大标题 + 一句说明 + 主按钮）+ 右侧数据卡 → 三天日程三栏 → 讲者头像组 → 两列表单 → 页脚统计。节奏：大标题 1.06 行高、分区之间 56px、卡内 20–24px、数字 34–52px 撑层级、强调色只出现在 3 处。',
  },
  其他: {
    code: EXEMPLAR_LANDING,
    borrow: '块序与节奏同上：先主张区（四件套 + 数据卡），再 2–3 个内容分区，最后操作区与页脚汇总。',
  },
  工具: {
    code: EXEMPLAR_TOOL,
    borrow: '骨架：52px 顶栏 → 标题 + 一句说明 + 右侧三个 KPI 的 intro 行 → 双栏工作区（1.15fr 输入 / .85fr 结果）→ 最近记录列表（时间列 + 标题 + 状态标）→ 页脚计数。要点：结果区用等宽字体、行间细线；主按钮只有"执行"一个；输入区无边框、靠卡面区分。',
  },
  自动化: {
    code: EXEMPLAR_DASHBOARD,
    borrow: '骨架：标题 + 运行状态 → 一张三列 KPI 卡（列间 1px 竖线）→ 触发时间线（竖线 + 7px 节点 + 当前项高亮环）→ 本周表格（第一列身份、时间/状态右对齐、状态用 7px 色点不用整行填色）→ 两个操作按钮。要点：一屏看得到"发生了什么、下次什么时候"。',
  },
  表单: {
    code: EXEMPLAR_FORM,
    borrow: '骨架：顶部 3px 进度条 + 步骤条 → 分组白卡（组标题在卡外、行高 52px、行间细线从左侧内缩）→ 底部固定提交条（左侧实时摘要"场次 + 剩余座位"，右侧唯一主按钮）→ 提交后同页切到结果面板（勾选图标 + 编号 + 再填一份）。要点：字段右侧对齐、必填说明就在字段下方 13px。',
  },
  小游戏: {
    code: EXEMPLAR_GAME,
    borrow: '骨架：单张舞台卡（标题 + 13px 副标题）→ 三列 HUD（11px 标签 + 28px tabular-nums 数字、格间 1px 竖线）→ 游戏区（虚线边界 + 径向渐隐底）→ 开始遮罩 → 结算 sheet（顶部抓手、初始 display:none）→ 底部说明 + 重开。要点：开始/暂停/重开是独立按钮且在游戏区之外；结算与遮罩绝不同时可见。',
  },
  长文: {
    code: EXEMPLAR_ARTICLE,
    borrow: '骨架：13px 分类（全页唯一主色处）→ 34px 标题 → 摘要 → 作者行（细线收尾）→ 目录 inset 卡 → 正文（h2 上间距 40px、行高 1.75）→ 引用块（左侧 2px 主色）→ 数据三联（上下细线）→ 结尾反馈行。要点：正文 680px 版心、正文 16–17px、全页只有一处主色。',
  },
  商品: {
    code: EXEMPLAR_PRODUCT,
    borrow: '骨架：52px 顶栏 → 主图位（4:3、CSS 画出实物轮廓、图下一行说明）与右侧信息区并排（1.1fr / .9fr）→ 标题 + 价格（主色、tabular-nums）+ 库存 → 规格 chip → 两组信息行（左侧名称右侧值）→ 可展开条款 → 底部固定条（左价格摘要、右唯一主按钮）。要点：桌面并排、移动单列，底部条带安全区。',
  },
};

function refFor(tag) {
  return REFS[tag] || REFS['其他'];
}

function exemplarBriefFor(tag) {
  const ref = refFor(tag);
  return `【水准参照（下面这份「${tag}」类成品是及格线的样子，不是要你交付它）】

${ref.borrow}
禁止：照抄它的文字、日期、人名、机构名、价格；照抄它的配色（配色以用户选的风格档和平台规范为准）。把它的结构换成用户需求的真内容。

${ref.code}`;
}

// 兼容旧调用：不传标签时用通用落地页参照。
export const EXEMPLAR_BRIEF = exemplarBriefFor('页面');

export const CORPUS_SOURCES = [
  { doc: PRINCIPLES_SOURCE, sections: 15, rules: 77, checks: 22, exemplars: Object.keys(REFS).length, path: 'server/design-principles.md + design-craft.md + exemplars.mjs' },
];

export function craftBriefFor(role, tag) {
  if (role !== 'BUILDER') return '';
  return [CRAFT_BRIEF, TASTE_BRIEF, exemplarBriefFor(tag || '页面')].filter(Boolean).join('\n\n');
}
