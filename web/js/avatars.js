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
  <!-- 安全帽：大帽壳（84×26）+ 88 帽檐，45° 斜戴、整体放大，帽顶允许溢出画布（CSS overflow:visible） -->
  <clipPath id="${id}capclip"><path d="M8 21.6C8 5.6 21 -4.4 50 -4.4S92 5.6 92 21.6z"/></clipPath>
  <g transform="translate(5 9) rotate(45 50 21.6) scale(1.10) translate(-4.55 -1.96)">
    <path d="M8 21.6C8 5.6 21 -4.4 50 -4.4S92 5.6 92 21.6z" fill="url(#${id}cap)"/>
    <g clip-path="url(#${id}capclip)">
      <path d="M20 11c7-9 18-14 32-14 11 0 21 3.6 29 9.6-9-3-18-4.6-28-4.6-12 0-24 3-33 9z" fill="${c.shine}" opacity=".45"/>
    </g>
    <rect x="6" y="21.6" width="88" height="9.4" rx="4.7" fill="url(#${id}cap)"/>
    <rect x="6" y="21.6" width="88" height="3.1" rx="1.55" fill="#FFFFFF" opacity=".24"/>
    <rect x="6" y="29.3" width="88" height="1.6" rx="0.8" fill="#000000" opacity=".24"/>
  </g>

</svg>`;
}

export function avatarHtml(roleKey, cls = '') {
  return `<span class="avatar-face ${cls}" data-role="${roleKey}">${avatarSvg(roleKey)}</span>`;
}
