// 角色形象：按职位着色的玻璃球体（不戴安全帽），职位色沿用原头盔配色
// 做法：头部贴图（黑底球 + 两道白色高光）用 feComponentTransfer 线性映射染色，
// 黑 → 职位色，白高光 → 仍为白；再叠一层左上高光与边缘暗角做出玻璃球质感。

export const ROLE_COLOR = {
  orch: { light: '#8A5A00', core: '#F5A623', deep: '#4A2E00', ring: '#FFD79A' },
  product: { light: '#1E2F9A', core: '#4D6BFE', deep: '#101A5C', ring: '#B9C6FF' },
  builder: { light: '#04544A', core: '#12B39A', deep: '#02302A', ring: '#9BE9DD' },
  reviewer: { light: '#3F2288', core: '#8B5CF6', deep: '#241250', ring: '#D6C2FF' },
  pleaser: { light: '#8A2A1E', core: '#F26D5B', deep: '#4E1710', ring: '#FFC3B9' },
  user: { light: '#4A4A50', core: '#9A9AA0', deep: '#27272B', ring: '#DCDCE0' },
  system: { light: '#4A4A50', core: '#9A9AA0', deep: '#27272B', ring: '#DCDCE0' },
};

// 兼容旧引用
export const HELMET = ROLE_COLOR;

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

let uid = 0;

export function avatarSvg(roleKey = 'orch', cls = '') {
  const c = ROLE_COLOR[roleKey] || ROLE_COLOR.orch;
  const id = `av${++uid}`;
  const [r, g, b] = rgb(c.core);
  return `<svg class="avatar-svg ${cls}" viewBox="0 0 100 100" role="img" aria-hidden="true" focusable="false">
  <defs>
    <filter id="${id}f" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">
      <feComponentTransfer>
        <feFuncR type="linear" slope="${(1 - r).toFixed(3)}" intercept="${r.toFixed(3)}"/>
        <feFuncG type="linear" slope="${(1 - g).toFixed(3)}" intercept="${g.toFixed(3)}"/>
        <feFuncB type="linear" slope="${(1 - b).toFixed(3)}" intercept="${b.toFixed(3)}"/>
      </feComponentTransfer>
    </filter>
    <radialGradient id="${id}g" cx="32%" cy="24%" r="62%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity=".34"/>
      <stop offset="58%" stop-color="#FFFFFF" stop-opacity=".05"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${id}v" cx="50%" cy="50%" r="50%">
      <stop offset="58%" stop-color="${c.deep}" stop-opacity="0"/>
      <stop offset="92%" stop-color="${c.deep}" stop-opacity=".38"/>
      <stop offset="100%" stop-color="${c.deep}" stop-opacity=".55"/>
    </radialGradient>
    <clipPath id="${id}c"><circle cx="50" cy="56" r="40"/></clipPath>
  </defs>
  <g clip-path="url(#${id}c)">
    <image href="/assets/crew-head.png?v=1" x="10" y="16" width="80" height="80" preserveAspectRatio="xMidYMid meet" filter="url(#${id}f)"/>
    <circle cx="50" cy="56" r="40" fill="url(#${id}g)"/>
    <circle cx="50" cy="56" r="40" fill="url(#${id}v)"/>
  </g>
  <circle cx="50" cy="56" r="40" fill="none" stroke="${c.ring}" stroke-opacity=".4" stroke-width="1.2"/>
</svg>`;
}

export function avatarHtml(roleKey, cls = '') {
  return `<span class="avatar-face ${cls}" data-role="${roleKey}">${avatarSvg(roleKey)}</span>`;
}
