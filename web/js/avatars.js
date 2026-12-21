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
  <g fill="#FFFFFF" transform="translate(0 3)">
    <rect x="47" y="52" width="7" height="15" rx="3.5" transform="rotate(-34 50.5 59.5)"/>
    <rect x="59" y="47" width="5.5" height="11" rx="2.75" transform="rotate(-34 61.75 52.5)"/>
  </g>
  <g transform="rotate(-32 50 34)">
    <path d="M12 44c0-19 17-32 38-32s38 13 38 32z" fill="url(#${id}cap)"/>
    <path d="M22 33c4-10 14-17 27-17 8 0 15 2 20 6-6-1.5-12-2-19-2-12 0-22 5-28 13z" fill="${c.shine}" opacity=".55"/>
    <rect x="8" y="39" width="84" height="9" rx="4.5" fill="url(#${id}cap)"/>
    <rect x="8" y="39" width="84" height="3" rx="1.5" fill="#FFFFFF" opacity=".22"/>
    <rect x="8" y="46.5" width="84" height="1.6" rx="0.8" fill="#000000" opacity=".22"/>
  </g>
  </g>
</svg>`;
}

export function avatarHtml(roleKey, cls = '') {
  return `<span class="avatar-face ${cls}" data-role="${roleKey}">${avatarSvg(roleKey)}</span>`;
}
