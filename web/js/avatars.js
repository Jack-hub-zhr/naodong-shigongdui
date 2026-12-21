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
  <g transform="translate(100 0) scale(-1 1)">
  <circle cx="50" cy="56" r="41.4" fill="none" stroke="rgba(255,255,255,.10)" stroke-width="3"/>
  <circle cx="50" cy="56" r="40" fill="url(#${id}ball)"/>
  <circle cx="50" cy="56" r="40" fill="none" stroke="rgba(255,255,255,.34)" stroke-width="1.5"/>
  <!-- 头部整体后仰 30°：绕球心旋转，帽与眼睛同轴，帽檐与双眼中轴天然平行 -->
  <g transform="rotate(-18 50 52)">
    <g fill="#FFFFFF">
      <rect x="42" y="52.5" width="7" height="15" rx="3.5" transform="rotate(-8 45.5 60)"/>
      <rect x="54.75" y="54.5" width="5.5" height="11" rx="2.75" transform="rotate(-8 57.5 60)"/>
    </g>
    <path d="M16 40c0-15 15-26 34-26s34 11 34 26z" fill="url(#${id}cap)"/>
    <path d="M26 30c3-9 12-14 24-14 7 0 13 2 18 5-5-1.2-11-1.8-17-1.8-11 0-20 4-25 10.8z" fill="${c.shine}" opacity=".55"/>
    <rect x="11" y="36" width="78" height="8" rx="4" fill="url(#${id}cap)"/>
    <rect x="11" y="36" width="78" height="2.6" rx="1.3" fill="#FFFFFF" opacity=".22"/>
    <rect x="11" y="42.4" width="78" height="1.5" rx="0.75" fill="#000000" opacity=".22"/>
  </g>
  </g>
</svg>`;
}

export function avatarHtml(roleKey, cls = '') {
  return `<span class="avatar-face ${cls}" data-role="${roleKey}">${avatarSvg(roleKey)}</span>`;
}
