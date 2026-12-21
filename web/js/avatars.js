// 角色形象：黑色玻璃球 + 两个高光 + 按职位的彩色安全帽（纯内联 SVG，随尺寸缩放）

export const HELMET = {
  orch: { shell: '#F5A623', brim: '#D98C12', shine: '#FFD79A' },
  product: { shell: '#4D6BFE', brim: '#3A52CC', shine: '#B9C6FF' },
  builder: { shell: '#12B39A', brim: '#0C8E7B', shine: '#9BE9DD' },
  reviewer: { shell: '#8B5CF6', brim: '#6F45CE', shine: '#D6C2FF' },
  pleaser: { shell: '#F26D5B', brim: '#C95243', shine: '#FFC3B9' },
  user: { shell: '#9A9AA0', brim: '#7C7C82', shine: '#DCDCE0' },
  system: { shell: '#9A9AA0', brim: '#7C7C82', shine: '#DCDCE0' },
};

let uid = 0;

// 只画一个球体 + 帽子，不带外部依赖；size 由容器决定
export function avatarSvg(roleKey = 'orch', cls = '') {
  const c = HELMET[roleKey] || HELMET.orch;
  const id = `av${++uid}`;
  return `<svg class="avatar-svg ${cls}" viewBox="0 0 100 100" role="img" aria-hidden="true" focusable="false">
  <defs>
    <radialGradient id="${id}ball" cx="38%" cy="30%" r="72%">
      <stop offset="0%" stop-color="#3A3A40"/>
      <stop offset="52%" stop-color="#17171A"/>
      <stop offset="100%" stop-color="#050506"/>
    </radialGradient>
    <linearGradient id="${id}cap" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${c.shell}"/>
      <stop offset="100%" stop-color="${c.brim}"/>
    </linearGradient>
  </defs>
  <circle cx="50" cy="56" r="41.4" fill="none" stroke="rgba(255,255,255,.10)" stroke-width="3"/>
  <image href="/assets/crew-head.png?v=1" x="10" y="16" width="80" height="80" preserveAspectRatio="xMidYMid meet"/>
  <circle cx="50" cy="56" r="40" fill="none" stroke="rgba(255,255,255,.30)" stroke-width="1.4"/>
  <!-- 安全帽：帽檐与图中双眼中线（25°）平行，整体放大一档 -->
  <g transform="translate(-4 6) rotate(25 50 26)">
    <path d="M10 21.6C10 7.4 27 -1.4 48 -1.4c21 0 38 8.8 38 23z" fill="url(#${id}cap)"/>
    <path d="M20 13c4-6 14-10 27-10 9 0 17 1.8 23 4.8-7-1.4-14-2-22-2-12 0-22 2.6-28 7.2z" fill="${c.shine}" opacity=".5"/>
    <rect x="6" y="21.6" width="88" height="9.4" rx="4.7" fill="url(#${id}cap)"/>
    <rect x="6" y="21.6" width="88" height="3.1" rx="1.55" fill="#FFFFFF" opacity=".22"/>
    <rect x="6" y="29.3" width="88" height="1.6" rx="0.8" fill="#000000" opacity=".22"/>
  </g>

</svg>`;
}

export function avatarHtml(roleKey, cls = '') {
  return `<span class="avatar-face ${cls}" data-role="${roleKey}">${avatarSvg(roleKey)}</span>`;
}
