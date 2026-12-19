// design-corpus: 两层规范 + 一个水准参照。
//   1) server/design-principles.md  正确性准则（来自重构验收报告）
//   2) server/design-craft.md       质感工艺（chris-skills/de-ai-ui 蒸馏：栅格 / 90-8-2 / 圆角阶梯 / 文案提纯）
//   3) server/exemplars.mjs         水准参照成品：只抄结构与节奏，内容必须换成用户需求
// 改规范只改 md，不用动代码。
// 由 /api/complete 在 BUILDER 角色下作为稳定前缀注入，字节恒定以命中上下文缓存。

import { readFileSync } from 'node:fs';
import { EXEMPLAR_LANDING } from './exemplars.mjs';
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

// 水准参照：给模型一个"该长成什么样"的成品，只借结构与节奏。
export const EXEMPLAR_BRIEF = `【水准参照（下面这份成品是及格线的样子，不是要你交付它）】

借用顺序：先照它的**块序**（顶部导航 → 主张区 + 一个数据卡 → 主体分区 → 表单/操作 → 页脚统计），再借它的**节奏**（大标题 1.1 行高、每段之间 40–56px、卡片内边距 20–24、数字用 34–52px 撑层级、强调色只出现在 3 处）。
禁止：照抄它的文字、日期、人名、机构名；照抄它的配色（配色以用户选的风格档和平台规范为准）。请把它的结构换成用户需求的真内容。

${EXEMPLAR_LANDING}`;

export const CORPUS_SOURCES = [
  { doc: PRINCIPLES_SOURCE, sections: 15, rules: 77, checks: 22, path: 'server/design-principles.md + design-craft.md' },
];

export function craftBriefFor(role) {
  if (role !== 'BUILDER') return '';
  return [CRAFT_BRIEF, TASTE_BRIEF, EXEMPLAR_BRIEF].filter(Boolean).join('\n\n');
}
