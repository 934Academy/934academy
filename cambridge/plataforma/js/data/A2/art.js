// ════════════════════════════════════════════════════════════
// DIBUJOS DE A2: viñetas del Writing Part 7 y opciones del Listening Part 1.
// Se dibujan en SVG aquí mismo, así que no hay que guardar ni cargar imágenes.
// Cada función pública devuelve una dirección lista para <img src="...">.
// ════════════════════════════════════════════════════════════

const toSrc = (body, w, h) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w * 2}" height="${h * 2}">${body}</svg>`)}`;

const FONT = `font-family="Arial, Helvetica, sans-serif"`;
const emoji = (e, x, y, size = 40) =>
  `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" font-family="'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif">${e}</text>`;
// Igual, pero mirando hacia la derecha (animales y vehículos miran a la izquierda)
const emojiRight = (e, x, y, size) => `<g transform="translate(${2 * x} 0) scale(-1 1)">${emoji(e, x, y, size)}</g>`;
const label = (t, x, y, size = 14, color = '#1e293b') =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="middle" fill="${color}" ${FONT}>${t}</text>`;

// ─────────────────────────────────────────────
// Figura humana sencilla. (x, y) son los pies; mide unos 100 de alto con s = 1
// ─────────────────────────────────────────────
function person({ x, y, s = 1, skin = '#f2c9a1', hair = '#5b3a1e', long = false, shirt = '#3b82f6', legs = '#334155', pose = 'stand', mood = 'happy', glasses = false, skirt = false }) {
  const arms = {
    stand: 'M-10 -58 L-19 -36 M10 -58 L19 -36',
    up:    'M-10 -58 L-24 -78 M10 -58 L24 -78',
    hold:  'M-10 -58 L-2 -42 L14 -44 M10 -58 L24 -46',
    run:   'M-10 -58 L-24 -46 L-18 -36 M10 -58 L22 -50 L28 -62',
  }[pose];
  const feet = pose === 'run'
    ? 'M-5 -32 L-18 -14 L-30 -12 M5 -32 L18 -18 L16 0'
    : 'M-6 -32 L-7 0 M6 -32 L7 0';
  const mouth = {
    happy:     '<path d="M-6 -79 Q0 -72 6 -79" fill="none" stroke="#7f1d1d" stroke-width="2" stroke-linecap="round"/>',
    sad:       '<path d="M-6 -75 Q0 -81 6 -75" fill="none" stroke="#7f1d1d" stroke-width="2" stroke-linecap="round"/>',
    surprised: '<ellipse cx="0" cy="-77" rx="3" ry="4" fill="#7f1d1d"/>',
  }[mood];
  return `<g transform="translate(${x} ${y}) scale(${s})" stroke-linecap="round" stroke-linejoin="round">
    ${long ? `<path d="M-16 -88 Q-19 -62 -13 -58 L13 -58 Q19 -62 16 -88 Z" fill="${hair}"/>` : ''}
    <path d="${feet}" fill="none" stroke="${legs}" stroke-width="8"/>
    <path d="${arms}" fill="none" stroke="${skin}" stroke-width="6"/>
    ${skirt ? `<path d="M-11 -64 H11 L17 -26 H-17 Z" fill="${shirt}"/>` : `<rect x="-12" y="-65" width="24" height="35" rx="7" fill="${shirt}"/>`}
    <circle cx="0" cy="-84" r="15" fill="${skin}"/>
    <path d="M-15 -85 Q-15 -102 0 -101 Q15 -102 15 -85 Q8 -94 0 -93 Q-8 -94 -15 -85 Z" fill="${hair}"/>
    <circle cx="-5" cy="-85" r="1.8" fill="#1e293b"/><circle cx="5" cy="-85" r="1.8" fill="#1e293b"/>
    ${glasses ? '<g fill="none" stroke="#1e293b" stroke-width="1.5"><circle cx="-5.5" cy="-85" r="4.5"/><circle cx="5.5" cy="-85" r="4.5"/></g>' : ''}
    ${mouth}</g>`;
}

// ─────────────────────────────────────────────
// Fondos de las viñetas (240 × 180)
// ─────────────────────────────────────────────
const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-5" y="-40" width="10" height="40" fill="#92683b"/><circle cx="0" cy="-58" r="25" fill="#3f9d4f"/><circle cx="-16" cy="-46" r="15" fill="#3f9d4f"/><circle cx="16" cy="-46" r="15" fill="#3f9d4f"/></g>`;
const cloud = (x, y, color = '#fff') => `<g fill="${color}"><circle cx="${x}" cy="${y}" r="12"/><circle cx="${x + 15}" cy="${y - 5}" r="15"/><circle cx="${x + 31}" cy="${y}" r="12"/><rect x="${x}" y="${y}" width="31" height="12"/></g>`;
const rain = (x0, x1, y0, y1) => {
  let out = '';
  for (let y = y0; y < y1; y += 20) for (let x = x0 + (y % 40 ? 0 : 9); x < x1; x += 18) out += `M${x} ${y} l-4 10 `;
  return `<path d="${out}" stroke="#3b82f6" stroke-width="2" stroke-linecap="round" fill="none"/>`;
};
const outdoor = ({ dark = false } = {}) => `
  <rect width="240" height="180" fill="${dark ? '#b6c2cf' : '#bfe6ff'}"/>
  ${dark ? cloud(30, 28, '#7b8794') + cloud(100, 22, '#6b7785') + cloud(170, 30, '#7b8794') : `<circle cx="212" cy="28" r="15" fill="#fbbf24"/>${cloud(40, 30)}`}
  <rect y="120" width="240" height="60" fill="${dark ? '#7fae74' : '#93d07f'}"/>`;
const indoor = (wall = '#fdf0d8') => `<rect width="240" height="180" fill="${wall}"/><rect y="132" width="240" height="48" fill="#cfa77a"/>`;
const windowBox = (x, y, inside = '#bfe6ff') => `<rect x="${x}" y="${y}" width="52" height="46" fill="${inside}" stroke="#fff" stroke-width="5"/><path d="M${x + 26} ${y} v46 M${x} ${y + 23} h52" stroke="#fff" stroke-width="3"/>`;
const table = (x, y, w = 90) => `<rect x="${x}" y="${y}" width="${w}" height="8" rx="2" fill="#8a5a2b"/><path d="M${x + 8} ${y + 8} v34 M${x + w - 8} ${y + 8} v34" stroke="#8a5a2b" stroke-width="6"/>`;
const blanket = (y) => `<ellipse cx="120" cy="${y}" rx="72" ry="15" fill="#ef4444"/><ellipse cx="120" cy="${y}" rx="58" ry="10" fill="#fca5a5"/>`;
const clockFace = (cx, cy, r, h, m) => {
  const a = (deg, len) => `${(cx + Math.sin(deg * Math.PI / 180) * len).toFixed(1)} ${(cy - Math.cos(deg * Math.PI / 180) * len).toFixed(1)}`;
  let ticks = '';
  for (let i = 0; i < 12; i++) ticks += `<path d="M${a(i * 30, r * .82)} L${a(i * 30, r * .93)}" stroke="#1e293b" stroke-width="${r / 22}"/>`;
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#1e293b" stroke-width="${r / 12}"/>${ticks}
    <g stroke-linecap="round"><path d="M${cx} ${cy} L${a((h % 12) * 30 + m / 2, r * .5)}" stroke="#1e293b" stroke-width="${r / 9}"/>
    <path d="M${cx} ${cy} L${a(m * 6, r * .75)}" stroke="#1e293b" stroke-width="${r / 14}"/></g><circle cx="${cx}" cy="${cy}" r="${r / 14}" fill="#1e293b"/>`;
};

// ─────────────────────────────────────────────
// WRITING PART 7: tres viñetas por historia
// ─────────────────────────────────────────────
const scene = (...parts) => toSrc(parts.join(''), 240, 180);

const girl  = (o) => person({ hair: '#7a4a21', long: true, shirt: '#ec4899', skirt: true, s: .85, ...o });
const boy   = (o) => person({ hair: '#2f2118', shirt: '#2563eb', s: .85, ...o });
const mum   = (o) => person({ hair: '#8a3b12', long: true, shirt: '#16a34a', ...o });
const older = (o) => person({ hair: '#cbd5e1', shirt: '#7c3aed', glasses: true, ...o });

const frontOfHouse = (windowArt) => `<rect x="92" y="38" width="140" height="92" fill="#f5deb3" stroke="#b08d57" stroke-width="2"/><path d="M84 40 L162 4 L240 40 Z" fill="#b4533b"/>
  <rect x="186" y="80" width="28" height="50" fill="#7c4a21"/><circle cx="208" cy="106" r="2" fill="#fbbf24"/>${windowArt}`;
const brokenGlass = '<path d="M130 78 L118 66 M130 78 L143 64 M130 78 L117 90 M130 78 L146 88 M130 78 L131 62" stroke="#1e293b" stroke-width="2"/><path d="M122 74 L130 68 L139 74 L137 85 L124 85 Z" fill="#1e293b"/>';

const ladder = (x, y0, y1) => { let rungs = ''; for (let y = y0 + 12; y < y1; y += 14) rungs += `M${x} ${y} h20 `; return `<path d="M${x} ${y0} V${y1} M${x + 20} ${y0} V${y1} ${rungs}" stroke="#a16207" stroke-width="4" fill="none"/>`; };
const redBag = (x, y) => `<path d="M${x - 9} ${y - 26} q9 -12 18 0" fill="none" stroke="#7f1d1d" stroke-width="4"/><rect x="${x - 16}" y="${y - 26}" width="32" height="26" rx="5" fill="#dc2626"/><rect x="${x - 10}" y="${y - 14}" width="20" height="10" rx="2" fill="#991b1b"/>`;
const goal = (x, y, s = 1) => { let net = ''; for (let i = 8; i < 48; i += 8) net += `M${i} 0 V44 M0 ${i} H48 `; return `<g transform="translate(${x} ${y}) scale(${s})"><path d="${net.replace('M0 48 H48', '')}" stroke="#cbd5e1" stroke-width="1"/><path d="M0 46 V0 H48 V46" fill="none" stroke="#fff" stroke-width="4"/></g>`; };
const board = (score, time) => `<rect x="72" y="12" width="96" height="44" rx="5" fill="#0f172a"/>${label(score, 120, 34, 20, '#fff')}${label(time, 120, 50, 12, '#facc15')}`;
const mountains = (color = '#8aa1b8') => `<path d="M0 122 L58 44 L104 122 Z M78 122 L150 30 L226 122 Z" fill="${color}"/><path d="M58 44 L46 60 L58 66 L69 62 Z M150 30 L134 50 L150 58 L166 49 Z" fill="#fff"/>`;

export const STORIES = {
  lostDog: [
    scene(outdoor(), tree(34, 130), girl({ x: 100, y: 165 }), emoji('🐕', 165, 165, 44), '<circle cx="206" cy="158" r="7" fill="#facc15" stroke="#a16207"/>'),
    scene(outdoor(), tree(170, 122, .8), girl({ x: 44, y: 168, pose: 'up', mood: 'sad' }), emojiRight('🐕', 138, 160, 38), emojiRight('🐈', 204, 148, 28)),
    scene(outdoor(), tree(206, 130), girl({ x: 62, y: 166, pose: 'up' }), emoji('🐕', 108, 168, 42), older({ x: 158, y: 168 })),
  ],
  picnic: [
    scene(outdoor(), tree(30, 124), blanket(160), girl({ x: 70, y: 152 }), boy({ x: 172, y: 152 }), emoji('🥪', 102, 164, 22), emoji('🍎', 124, 162, 18), emoji('🧺', 146, 164, 24)),
    scene(outdoor({ dark: true }), tree(30, 124), blanket(160), girl({ x: 70, y: 152, pose: 'up', mood: 'surprised' }), boy({ x: 172, y: 152, pose: 'up', mood: 'surprised' }), emoji('🥪', 102, 164, 22), emoji('🍎', 124, 162, 18), emoji('🧺', 146, 164, 24), rain(6, 240, 46, 170)),
    scene(indoor(), windowBox(94, 26, '#8fa3b5'), rain(102, 144, 32, 62), emoji('🛋️', 210, 138, 46), blanket(162), girl({ x: 66, y: 154 }), boy({ x: 168, y: 154 }), emoji('🥪', 102, 166, 22), emoji('🍎', 124, 164, 18), emoji('🧺', 146, 166, 24)),
  ],
  cake: [
    scene(indoor('#e2f1f8'), windowBox(24, 26), table(112, 110, 100), emoji('🎂', 168, 108, 38), boy({ x: 82, y: 166, pose: 'hold' }), emoji('🥣', 130, 108, 22)),
    scene(indoor('#e2f1f8'), windowBox(24, 26), table(112, 96, 100), emoji('🍰', 138, 168, 24), emoji('🐕', 184, 170, 48), emoji('🍽️', 160, 95, 24), boy({ x: 66, y: 166, pose: 'up', mood: 'sad' })),
    scene(outdoor(), '<rect x="96" y="24" width="136" height="104" fill="#fde2ea" stroke="#db2777" stroke-width="2"/><rect x="96" y="24" width="136" height="24" fill="#db2777"/>', label('CAKE SHOP', 164, 41, 15, '#fff'), '<rect x="112" y="60" width="52" height="42" fill="#fff" stroke="#db2777" stroke-width="2"/>', emoji('🧁', 127, 92, 20), emoji('🍰', 150, 92, 20), '<rect x="184" y="64" width="32" height="64" fill="#9d174d"/>', mum({ x: 34, y: 170 }), boy({ x: 80, y: 170, pose: 'hold' }), emoji('🎂', 106, 138, 32)),
  ],
  late: [
    scene(indoor('#e0e7ff'), clockFace(196, 42, 26, 8, 45), '<rect x="18" y="104" width="136" height="36" rx="6" fill="#60a5fa"/><rect x="12" y="78" width="9" height="76" fill="#8a5a2b"/><rect x="152" y="98" width="8" height="56" fill="#8a5a2b"/><rect x="22" y="96" width="36" height="16" rx="6" fill="#fff"/>', boy({ x: 58, y: 150, pose: 'up', mood: 'surprised' }), '<rect x="28" y="112" width="125" height="42" rx="6" fill="#4338ca"/>', emoji('🎒', 200, 160, 34)),
    scene(outdoor(), '<rect y="140" width="240" height="40" fill="#94a3b8"/><path d="M0 161 H240" stroke="#fff" stroke-width="3" stroke-dasharray="16 12"/>', emojiRight('🚌', 190, 152, 60), boy({ x: 66, y: 172, pose: 'run', mood: 'sad' })),
    scene(outdoor(), '<rect x="78" y="34" width="154" height="94" fill="#f3c9a5" stroke="#9a5b34" stroke-width="2"/><rect x="78" y="34" width="154" height="24" fill="#9a5b34"/>', label('SCHOOL', 155, 52, 16, '#fff'), '<rect x="138" y="76" width="36" height="52" fill="#6b3f1d"/><rect x="128" y="86" width="56" height="18" rx="3" fill="#fff" stroke="#dc2626" stroke-width="2"/>', label('CLOSED', 156, 99, 11, '#dc2626'), '<rect x="188" y="66" width="38" height="34" fill="#fff" stroke="#1e293b" stroke-width="1.5"/><rect x="188" y="66" width="38" height="10" fill="#dc2626"/>', label('SUNDAY', 207, 91, 8.5), boy({ x: 46, y: 168, pose: 'up', mood: 'surprised' })),
  ],
  window: [
    scene(outdoor(), frontOfHouse('<rect x="112" y="62" width="38" height="32" fill="#9ed8f5" stroke="#fff" stroke-width="4"/>'), boy({ x: 36, y: 168, pose: 'run' }), girl({ x: 130, y: 172 }), emoji('⚽', 82, 170, 22)),
    scene(outdoor(), frontOfHouse(`<rect x="112" y="62" width="38" height="32" fill="#9ed8f5" stroke="#fff" stroke-width="4"/>${brokenGlass}`), emoji('⚽', 131, 84, 17), '<path d="M72 138 Q84 84 116 78" fill="none" stroke="#475569" stroke-width="2" stroke-dasharray="4 5"/>', boy({ x: 32, y: 168, pose: 'up', mood: 'surprised' }), girl({ x: 84, y: 172, pose: 'up', mood: 'surprised' })),
    scene(outdoor(), frontOfHouse(`<rect x="112" y="62" width="38" height="32" fill="#9ed8f5" stroke="#fff" stroke-width="4"/>${brokenGlass}`), older({ x: 192, y: 160, long: true, skirt: true }), boy({ x: 40, y: 168 }), girl({ x: 92, y: 170, pose: 'hold' }), emoji('💐', 120, 144, 34)),
  ],
  kite: [
    scene(outdoor(), tree(206, 126), boy({ x: 62, y: 168, pose: 'up' }), '<path d="M82 100 Q104 82 116 60" fill="none" stroke="#475569" stroke-width="1.5"/>', emojiRight('🪁', 128, 66, 46)),
    scene(outdoor(), tree(178, 150, 1.5), emojiRight('🪁', 178, 78, 38), boy({ x: 70, y: 170, pose: 'up', mood: 'sad' })),
    scene(outdoor(), tree(196, 150, 1.5), ladder(150, 66, 168), person({ x: 116, y: 170, hair: '#475569', shirt: '#ea580c', pose: 'hold' }), emojiRight('🪁', 84, 128, 36), boy({ x: 46, y: 170, pose: 'up' })),
  ],
  bag: [
    scene(indoor('#dbeafe'), windowBox(24, 30), windowBox(94, 30), windowBox(164, 30), '<rect x="40" y="112" width="160" height="14" rx="4" fill="#0f766e"/><rect x="40" y="126" width="160" height="30" rx="4" fill="#115e59"/>', girl({ x: 78, y: 166 }), redBag(140, 152), redBag(180, 152)),
    scene(indoor(), windowBox(164, 26), table(92, 118, 124), redBag(120, 118), emoji('🧸', 162, 116, 34), emoji('🍌', 196, 116, 22), girl({ x: 52, y: 168, pose: 'up', mood: 'surprised' })),
    scene(outdoor(), '<rect x="62" y="30" width="120" height="98" fill="#fde68a" stroke="#92400e" stroke-width="2"/><rect x="62" y="30" width="120" height="24" fill="#92400e"/>', label('STATION', 122, 47, 15, '#fff'), clockFace(122, 74, 14, 4, 0), girl({ x: 58, y: 172 }), boy({ x: 186, y: 172 }), redBag(96, 172), redBag(148, 172), '<path d="M112 146 h20 m-5 -4 l6 4 l-6 4 M132 154 h-20 m5 -4 l-6 4 l6 4" stroke="#1e293b" stroke-width="2" fill="none"/>'),
  ],
  cat: [
    scene(indoor('#c7d2fe'), windowBox(150, 30, '#1e293b'), '<circle cx="188" cy="44" r="5" fill="#fde68a"/>', '<rect x="8" y="112" width="70" height="30" rx="6" fill="#4338ca"/><rect x="4" y="92" width="7" height="60" fill="#8a5a2b"/><rect x="10" y="102" width="24" height="14" rx="5" fill="#fff"/>', boy({ x: 122, y: 166, mood: 'surprised' }), '<path d="M214 40 q8 12 0 24 M222 34 q12 18 0 36" fill="none" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/>'),
    scene('<rect width="240" height="180" fill="#1e3a5f"/><circle cx="206" cy="30" r="15" fill="#fde68a"/><g fill="#fff"><circle cx="40" cy="24" r="1.5"/><circle cx="90" cy="38" r="1.5"/><circle cx="140" cy="20" r="1.5"/></g><rect y="120" width="240" height="60" fill="#3c6b45"/>', tree(210, 126, .9), boy({ x: 72, y: 168, pose: 'up', mood: 'surprised' }), emoji('🐈', 146, 146, 34), '<path d="M118 142 h56 l-5 28 h-46 Z" fill="#b7844e" stroke="#7c5227" stroke-width="2"/>'),
    scene(indoor('#e2f1f8'), windowBox(24, 26, '#1e293b'), table(150, 96, 80), emoji('🥛', 190, 95, 26), mum({ x: 50, y: 166 }), boy({ x: 98, y: 166, pose: 'hold' }), emoji('🐈', 164, 168, 34), '<ellipse cx="132" cy="166" rx="14" ry="5" fill="#fff" stroke="#64748b" stroke-width="2"/>'),
  ],
  match: [
    scene(outdoor(), board('1 - 1', '89:00'), goal(182, 84), girl({ x: 50, y: 170, pose: 'run', skirt: false, shirt: '#dc2626' }), boy({ x: 128, y: 166, pose: 'run', shirt: '#2563eb' }), emoji('⚽', 88, 172, 20)),
    scene(outdoor(), goal(150, 66, 1.5), girl({ x: 48, y: 170, pose: 'run', skirt: false, shirt: '#dc2626' }), emoji('⚽', 190, 110, 20), '<path d="M80 160 Q130 90 176 104" fill="none" stroke="#475569" stroke-width="2" stroke-dasharray="4 5"/>', label('GOAL!', 74, 40, 26, '#dc2626')),
    scene(outdoor(), board('2 - 1', 'END'), boy({ x: 44, y: 170, pose: 'up', shirt: '#dc2626' }), girl({ x: 120, y: 172, pose: 'up', skirt: false, shirt: '#dc2626' }), girl({ x: 196, y: 170, pose: 'up', skirt: false, shirt: '#dc2626', hair: '#1f2937' }), emoji('🏆', 120, 82, 25)),
  ],
  rain: [
    scene(outdoor(), mountains(), mum({ x: 78, y: 168 }), emoji('🎒', 52, 142, 22), girl({ x: 138, y: 170 })),
    scene(outdoor({ dark: true }), mountains('#64748b'), mum({ x: 82, y: 168, pose: 'run', mood: 'surprised' }), girl({ x: 160, y: 170, pose: 'run', mood: 'surprised' }), rain(6, 240, 46, 170)),
    scene(indoor(), '<rect x="70" y="8" width="100" height="24" fill="#7c2d12"/>', label('CAFÉ', 120, 26, 16, '#fff'), windowBox(16, 34, '#8fa3b5'), rain(22, 66, 40, 70), mum({ x: 60, y: 162 }), girl({ x: 184, y: 164 }), table(82, 116, 78), emoji('☕', 106, 114, 26), emoji('☕', 140, 114, 26)),
  ],
};

// ─────────────────────────────────────────────
// LISTENING PART 1: una opción por dibujo (200 × 150)
// ─────────────────────────────────────────────
const option = (body) => toSrc(`<rect width="200" height="150" fill="#f8fafc"/>${body}`, 200, 150);

export const icon     = (e) => option(emoji(e, 100, 108, 92));
export const iconOn   = (small, big) => option(emoji(big, 100, 118, 96) + `<circle cx="140" cy="48" r="28" fill="#fff" stroke="#6366f1" stroke-width="3"/>` + emoji(small, 140, 60, 34));
export const clock    = (h, m) => option(clockFace(100, 75, 62, h, m));
export const digital  = (t) => option(`<rect x="22" y="40" width="156" height="70" rx="10" fill="#0f172a"/>` + label(t, 100, 91, 46, '#4ade80'));
export const price    = (t) => option(`<path d="M30 75 L62 35 H176 V115 H62 Z" fill="#fde68a" stroke="#b45309" stroke-width="3"/><circle cx="62" cy="75" r="7" fill="#f8fafc" stroke="#b45309" stroke-width="3"/>` + label(t, 121, 89, 36, '#7c2d12'));
export const calendar = (top, big, size = 56) => option(`<rect x="40" y="18" width="120" height="116" rx="8" fill="#fff" stroke="#1e293b" stroke-width="3"/><path d="M40 48 V26 a8 8 0 0 1 8 -8 H152 a8 8 0 0 1 8 8 V48 Z" fill="#dc2626"/>` + label(top, 100, 40, 18, '#fff') + label(big, 100, 92 + size / 3, size));
export const building = (name, color) => option(`<rect x="25" y="30" width="150" height="104" fill="#fff" stroke="${color}" stroke-width="3"/><rect x="25" y="30" width="150" height="32" fill="${color}"/>` + label(name, 100, 53, 20, '#fff') + `<rect x="84" y="88" width="32" height="46" fill="${color}"/><rect x="38" y="76" width="32" height="26" fill="#bfe6ff" stroke="${color}" stroke-width="2"/><rect x="130" y="76" width="32" height="26" fill="#bfe6ff" stroke="${color}" stroke-width="2"/>`);
export const someone  = (o) => option(`<g transform="translate(100 205) scale(1.9)">${person({ x: 0, y: 0, ...o })}</g>`);
export const house    = ({ floors = 1, door = '#7c4a21', trees = 0 }) => {
  const h = floors * 40, top = 134 - h;
  const row = (y, withDoor) => `<rect x="62" y="${y + 10}" width="18" height="18" fill="#9ed8f5" stroke="#1e293b"/><rect x="120" y="${y + 10}" width="18" height="18" fill="#9ed8f5" stroke="#1e293b"/>${withDoor ? `<rect x="91" y="${y + 8}" width="18" height="32" fill="${door}" stroke="#1e293b"/>` : `<rect x="91" y="${y + 10}" width="18" height="18" fill="#9ed8f5" stroke="#1e293b"/>`}`;
  let rows = '';
  for (let i = 0; i < floors; i++) rows += row(top + i * 40, i === floors - 1);
  return option(`<rect y="134" width="200" height="16" fill="#93d07f"/><rect x="52" y="${top}" width="96" height="${h}" fill="#f5deb3" stroke="#1e293b" stroke-width="2"/><path d="M44 ${top} L100 ${top - 34} L156 ${top} Z" fill="#b4533b" stroke="#1e293b" stroke-width="2"/>${rows}${trees > 0 ? tree(24, 138, .8) : ''}${trees > 1 ? tree(176, 138, .8) : ''}`);
};
