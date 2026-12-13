// thumbs：高级选项里的示意图。
// 风格用纯 CSS 迷你版面（用真实 token 上色，切主题不会走样），类型用 1.5px 单线图标。

import { STYLE_TOKENS } from './config.js';

const box = (style) => `position:absolute;display:block;border-radius:2px;${style}`;

// 每个风格一张 64×44 的缩略版式：底 / 面 / 墨 / 强调 全部取真实 token。
export function styleThumb(key) {
  const t = STYLE_TOKENS[key] || STYLE_TOKENS.product;
  const bg = t.bg, surface = t.surface, ink = t.ink, sub = t.sub, accent = t.accent, line = t.line;
  const radius = key === 'mono' ? '1px' : key === 'swiss' ? '1px' : '4px';
  const card = (extra) => `<i style="${box(`left:7px;right:7px;background:${surface};border:1px solid ${line};border-radius:${radius};${extra}`)}"></i>`;

  let inner = '';
  if (key === 'auto') {
    // 三端并置：手机 / 平板 / 电脑，表示"自动判断并适配"
    inner = `<i style="${box(`left:6px;top:12px;width:14px;height:24px;background:${surface};border:1px solid ${accent};border-radius:3px`)}"></i>`
      + `<i style="${box(`left:8.5px;top:30px;width:6px;height:1px;background:${accent};border-radius:1px;opacity:.6`)}"></i>`
      + `<i style="${box(`left:23px;top:9px;width:18px;height:26px;background:${surface};border:1px solid ${line};border-radius:4px`)}"></i>`
      + `<i style="${box(`left:26px;top:14px;width:9px;height:2.5px;background:${ink};border-radius:2px`)}"></i>`
      + `<i style="${box(`left:26px;top:19px;right:8px;height:1px;background:${line};border-radius:0`)}"></i>`
      + `<i style="${box(`left:44px;top:16px;width:14px;height:12px;background:${surface};border:1px solid ${line};border-radius:2px`)}"></i>`
      + `<i style="${box(`left:50px;top:28px;width:2px;height:5px;background:${sub};border-radius:1px`)}"></i>`;
  } else if (key === 'editorial') {
    inner = `<i style="${box(`left:7px;top:7px;width:30px;height:8px;background:${ink};border-radius:0`)}"></i>`
      + `<i style="${box(`left:7px;top:19px;width:20px;height:3px;background:${sub};border-radius:0`)}"></i>`
      + `<i style="${box(`left:7px;top:26px;right:7px;height:1px;background:${line};border-radius:0`)}"></i>`
      + `<i style="${box(`left:7px;top:31px;width:9px;height:7px;background:${accent};border-radius:0`)}"></i>`
      + `<i style="${box(`left:20px;top:33px;width:26px;height:3px;background:${sub};border-radius:0`)}"></i>`;
  } else if (key === 'swiss') {
    inner = `<i style="${box(`left:7px;top:6px;width:14px;height:14px;background:${accent};border-radius:0`)}"></i>`
      + `<i style="${box(`left:25px;top:6px;width:32px;height:5px;background:${ink};border-radius:0`)}"></i>`
      + `<i style="${box(`left:25px;top:14px;width:24px;height:3px;background:${sub};border-radius:0`)}"></i>`
      + `<i style="${box(`left:7px;top:26px;width:50px;height:1px;background:${ink};border-radius:0`)}"></i>`
      + `<i style="${box(`left:7px;top:31px;width:23px;height:3px;background:${ink};border-radius:0`)}"></i>`
      + `<i style="${box(`left:34px;top:31px;width:23px;height:3px;background:${sub};border-radius:0`)}"></i>`;
  } else if (key === 'product') {
    inner = `<i style="${box(`left:7px;top:7px;right:7px;bottom:7px;background:${surface};border:1px solid ${line};border-radius:6px`)}"></i>`
      + `<i style="${box(`left:11px;top:11px;width:16px;height:16px;background:${accent};border-radius:8px`)}"></i>`
      + `<i style="${box(`left:31px;top:12px;width:20px;height:4px;background:${ink};border-radius:2px`)}"></i>`
      + `<i style="${box(`left:31px;top:19px;width:14px;height:3px;background:${sub};border-radius:2px`)}"></i>`
      + `<i style="${box(`left:11px;top:31px;width:34px;height:3px;background:${sub};border-radius:2px;opacity:.7`)}"></i>`;
  } else if (key === 'ios') {
    inner = `<i style="${box(`left:7px;top:6px;right:7px;height:10px;background:${surface};border-radius:4px`)}"></i>`
      + `<i style="${box(`left:10px;top:9px;width:10px;height:3px;background:${ink};border-radius:2px`)}"></i>`
      + `<i style="${box(`left:7px;top:19px;right:7px;height:19px;background:${surface};border-radius:5px`)}"></i>`
      + `<i style="${box(`left:10px;top:23px;width:12px;height:3px;background:${ink};border-radius:2px`)}"></i>`
      + `<i style="${box(`left:10px;top:26px;right:10px;height:1px;background:${line};border-radius:0`)}"></i>`
      + `<i style="${box(`left:10px;top:29px;width:9px;height:3px;background:${accent};border-radius:2px`)}"></i>`
      + `<i style="${box(`left:46px;top:23px;width:6px;height:2px;background:${sub};border-radius:2px`)}"></i>`;
  } else if (key === 'noir') {
    inner = `<i style="${box(`left:7px;top:6px;right:7px;height:15px;background:${surface};border:1px solid ${line};border-radius:6px`)}"></i>`
      + `<i style="${box(`left:11px;top:10px;width:12px;height:7px;background:${accent};border-radius:3px;opacity:.85`)}"></i>`
      + `<i style="${box(`left:27px;top:10px;width:16px;height:3px;background:${ink};border-radius:2px`)}"></i>`
      + `<i style="${box(`left:27px;top:15px;width:11px;height:2px;background:${sub};border-radius:2px`)}"></i>`
      + `<i style="${box(`left:7px;top:26px;right:7px;height:12px;background:${surface};border-radius:6px;opacity:.75`)}"></i>`
      + `<i style="${box(`left:11px;top:31px;width:22px;height:2px;background:${sub};border-radius:2px`)}"></i>`;
  } else if (key === 'mono') {
    inner = `<i style="${box(`left:7px;top:6px;width:34px;height:9px;background:${ink};border-radius:1px`)}"></i>`
      + `<i style="${box(`left:7px;top:19px;width:50px;height:1px;background:${line};border-radius:0`)}"></i>`
      + `<i style="${box(`left:7px;top:24px;width:44px;height:3px;background:${sub};border-radius:0`)}"></i>`
      + `<i style="${box(`left:7px;top:30px;width:38px;height:3px;background:${sub};border-radius:0;opacity:.6`)}"></i>`
      + `<i style="${box(`left:7px;top:36px;width:16px;height:5px;background:${ink};border-radius:1px`)}"></i>`;
  }
  return `<span class="style-thumb" aria-hidden="true" style="background:${bg}">${inner}</span>`;
}

const svg = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

export const TAG_ICONS = {
  工具: svg('<path d="M4 8h9M17 8h3M4 16h4M12 16h8"/><circle cx="15" cy="8" r="2.2"/><circle cx="10" cy="16" r="2.2"/>'),
  小游戏: svg('<rect x="3" y="7.5" width="18" height="10" rx="4.5"/><path d="M8 11v3M6.5 12.5h3M15 11.5h.01M17.5 13.5h.01"/>'),
  页面: svg('<rect x="5" y="3.5" width="14" height="17" rx="3"/><path d="M8.5 8h7M8.5 12h5M8.5 16h3"/>'),
  自动化: svg('<path d="M3 12h4l2.5-5 3 10L15 12h6"/>'),
  表单: svg('<path d="M8 6h11M8 12h11M8 18h7"/><path d="M3.5 6.2l1.2 1.2 2-2.2M3.5 12.2l1.2 1.2 2-2.2M3.5 18.2l1.2 1.2 2-2.2"/>'),
  长文: svg('<path d="M5 6h14M5 10h14M5 14h9M5 18h6"/>'),
  商品: svg('<path d="M6 8h12l-1 12H7z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>'),
  其他: svg('<circle cx="6" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="18" cy="12" r="1.4"/>'),
};