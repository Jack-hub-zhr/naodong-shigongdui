// design-corpus: 界面工程准则（通用版）。
// 唯一来源是 server/design-principles.md —— 由《ForgeCrew 重构验收报告》v1.0 通用化改写而来，
// 每条都对应一类真实见过的界面缺陷。改准则只改 md，不用动代码。
// 由 /api/complete 在 BUILDER 角色下作为稳定前缀注入，字节恒定以命中上下文缓存。

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));

export const PRINCIPLES_SOURCE = '《ForgeCrew 重构验收报告》v1.0 · 通用化改写';

function load() {
  try {
    const raw = readFileSync(join(here, 'design-principles.md'), 'utf8');
    return raw.replace(/^---[\s\S]*?---\s*/m, '').trim();
  } catch {
    return '';
  }
}

const BODY = load();

export const CRAFT_BRIEF = BODY
  ? `【界面工程准则（通用版，与上面的平台设计规范同时生效；两者冲突时以平台规范为准）】\n${BODY}`
  : '';

export const CORPUS_SOURCES = [
  { doc: PRINCIPLES_SOURCE, sections: 9, rules: 50, checks: 16, path: 'server/design-principles.md' },
];

export function craftBriefFor(role) {
  return role === 'BUILDER' ? CRAFT_BRIEF : '';
}
