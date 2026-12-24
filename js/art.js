/* Logo và hình minh họa sản phẩm, vẽ hoàn toàn bằng SVG. */
const GLYPH = {
  G: 'M18 2.5H2.5V25.5H15.5V14H9', I: 'M2.5 0V28', S: 'M18 2.5H2.5V14H15.5V25.5H0', H: 'M2.5 0V28M15.5 0V28M2.5 14H15.5',
  A: 'M2.5 28V2.5H15.5V28M2.5 16H15.5', N: 'M2.5 28V2.5H15.5V28'
};
const markInner = tile => `<rect width="64" height="64" rx="16" fill="${tile}"/><path fill="none" stroke="#fff" stroke-width="5.5" d="M29 18.7H12.7V45.3H26.3V32H19.5M54 18.7H37.7V45.3H51.3V32H44.5"/>`;
function logoMark(tile = '#d9121f') { return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" aria-hidden="true">${markInner(tile)}</svg>`; }
function logoFull(ink, tile = '#d9121f') {
  const word = [...'SHANG'].map((ch, n) => `<path transform="translate(${84 + n * 24} 18)" d="${GLYPH[ch]}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 198 64" role="img" aria-label="GIGI SHANG">${markInner(tile)}<g fill="none" stroke="${ink}" stroke-width="5">${word}</g></svg>`;
}

let artId = 0;
function art(kind, color) {
  const c = color || '#d9121f', id = 'g' + (++artId);
  const r = (x, y, w, h, rx, f, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${e}/>`;
  const o = (x, y, q, f, e = '') => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${e}/>`;
  const l = (d, s, w, e = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
  const hi = 'rgba(255,255,255,.28)', sh = 'rgba(0,0,0,.22)', red = '#d9121f', k = '#1a1a1d', m = '#a9abb2';
  const glow = `filter="url(#${id}b)"`;
  const hue = ['#ff3b4e', '#ff9d3c', '#ffe066', '#46e08a', '#4aa3ff', '#a565ff'];
  const multi = c === COLORS['Đa màu'];
  const cc = i => multi ? hue[i % 6] : c;
  const floor = '<ellipse cx="120" cy="206" rx="70" ry="7" fill="rgba(0,0,0,.13)"/>';
  const D = {
    charger: () => floor + r(98, 34, 9, 30, 2, m) + r(133, 34, 9, 30, 2, m) + r(72, 58, 96, 146, 18, c) + r(72, 58, 22, 146, 11, hi) + r(98, 96, 44, 14, 7, k) + r(98, 122, 44, 14, 7, k) + r(98, 148, 44, 18, 3, k) + r(104, 153, 32, 6, 1, red),
    cable: () => l('M62 178C20 120 60 50 120 50s98 60 60 104-104 26-92-22 62-44 70-14-26 42-38 24', c, 9) + l('M62 178C20 120 60 50 120 50s98 60 60 104-104 26-92-22 62-44 70-14-26 42-38 24', hi, 2, 'stroke-dasharray="3 7"') + `<g transform="rotate(-35 62 178)">${r(50, 172, 24, 34, 5, k)}${r(55, 204, 14, 14, 4, m)}</g>` + `<g transform="rotate(50 120 142)">${r(108, 134, 24, 32, 5, k)}${r(113, 164, 14, 14, 4, m)}</g>`,
    power: () => floor + r(66, 30, 108, 176, 16, c) + r(66, 30, 20, 176, 10, hi) + r(88, 50, 64, 38, 6, '#0b0b0c') + `<text x="120" y="77" text-anchor="middle" font-family="Consolas,monospace" font-weight="700" font-size="24" fill="#ff4a55">86%</text>` + r(96, 176, 18, 8, 2, k) + r(126, 176, 18, 8, 2, k),
    buds: () => floor + r(52, 112, 136, 92, 34, c) + r(52, 112, 136, 30, 15, hi) + `<path d="M56 134h128" stroke="${sh}" stroke-width="3"/>` + o(120, 164, 4, red) + [[82, 0], [158, 1]].map(([x, f]) => `<g transform="translate(${x} 62)${f ? ' scale(-1 1)' : ''}">${o(0, 0, 21, c)}${r(-13, 2, 14, 52, 7, c)}${o(8, -3, 10, sh)}${o(-6, -8, 5, hi)}</g>`).join(''),
    hub: () => l('M120 20v50', k, 9) + r(108, 12, 24, 20, 4, m) + r(78, 66, 84, 140, 12, c) + r(78, 66, 16, 140, 8, hi) + [88, 112, 136].map(y => r(104, y, 40, 13, 2, k) + r(108, y + 5, 32, 4, 1, red)).join('') + r(104, 162, 40, 8, 4, k) + r(104, 180, 28, 6, 2, k),
    stand: () => floor + `<path d="M44 68 176 42l12 12L58 82z" fill="${k}"/><path d="M58 82 188 54l4 76-122 32z" fill="#3a3a40" opacity=".25"/>` + l('M60 126 184 96', c, 14) + l('M174 102 96 160 172 198', c, 14) + l('M66 200h118', c, 14) + o(96, 160, 8, k) + o(174, 102, 8, k),
    mouse: () => floor + r(74, 36, 92, 166, 46, c) + `<path d="M120 36v66M74 106c26 10 66 10 92 0" stroke="${sh}" stroke-width="3" fill="none"/>` + r(113, 56, 14, 34, 7, red) + `<path d="M88 74c4-16 12-24 22-28" stroke="${hi}" stroke-width="7" fill="none" stroke-linecap="round"/>`,
    keyboard: () => floor + r(20, 72, 200, 118, 12, c) + r(20, 72, 200, 8, 4, hi) + [0, 1, 2, 3].map(y => Array.from({ length: 10 }, (_, x) => r(31 + x * 18, 86 + y * 19, 15, 15, 3, (x + y) % 9 === 0 ? red : c === COLORS['Trắng'] ? '#fff' : '#45454c', `stroke="${sh}"`)).join('')).join('') + r(31, 163, 33, 15, 3, red) + r(67, 163, 87, 15, 3, c === COLORS['Trắng'] ? '#fff' : '#45454c') + r(157, 163, 51, 15, 3, '#6d6e76'),
    strip: () => [0, 1].map(p => [82, 60, 38].map((q, i) => `<circle cx="120" cy="120" r="${q}" fill="none" stroke="${cc(i * 2)}" stroke-width="${p ? 6 : 16}" ${p ? '' : glow + ' opacity=".8"'}/>`).join('')).join('') + Array.from({ length: 24 }, (_, i) => { const a = i * Math.PI / 12; return o(120 + 82 * Math.cos(a), 120 + 82 * Math.sin(a), 3, '#fff'); }).join('') + l('M202 120v82', cc(0), 6) + o(120, 120, 16, '#333'),
    neon: () => { const d = 'M106 82H60v76h42v-34H84M184 82h-46v76h42v-34h-18'; return r(34, 56, 172, 128, 10, 'rgba(255,255,255,.06)', 'stroke="rgba(255,255,255,.25)"') + l(d, c, 18, glow) + l(d, c, 9) + l(d, '#fff', 3) + [44, 196].map(x => o(x, 66, 3, m) + o(x, 174, 3, m)).join(''); },
    sunset: () => o(142, 92, 74, cc(1), glow + ' opacity=".9"') + `<circle cx="142" cy="92" r="66" fill="url(#${id}s)"/>` + r(52, 196, 60, 10, 5, m) + l('M82 196v-56', m, 6) + `<g transform="rotate(-28 82 134)">${r(60, 120, 46, 28, 8, '#46464d')}${r(100, 118, 8, 32, 3, cc(1))}</g>`,
    moon: () => o(120, 100, 76, c, glow + ' opacity=".75"') + o(120, 100, 68, c) + o(98, 78, 15, 'rgba(0,0,0,.09)') + o(142, 112, 21, 'rgba(0,0,0,.08)') + o(94, 126, 10, 'rgba(0,0,0,.09)') + o(140, 66, 8, 'rgba(0,0,0,.08)') + o(108, 86, 46, 'rgba(255,255,255,.2)') + `<path d="M82 164h76l12 40H70z" fill="#8a5a35"/><path d="M82 164h76l3 9H79z" fill="#ad7748"/>`,
    fairy: () => { const p = [[24, 52], [56, 76], [90, 82], [124, 70], [156, 52], [190, 46], [214, 70], [196, 104], [160, 116], [122, 118], [84, 122], [48, 136], [36, 168], [66, 190], [106, 188], [146, 174], [186, 168], [216, 182]]; return l('M24 52C60 92 110 84 150 54s90 0 54 44-116 10-156 38-6 60 58 52 76-30 110-6', '#b87333', 2) + p.map(([x, y], i) => o(x, y, 12, cc(i), glow) + o(x, y, 4.5, '#fff')).join(''); },
    corner: () => `<path d="M120 10v190L20 226V20z" fill="${cc(0)}" opacity=".3"/><path d="M120 10v190l100 26V20z" fill="${cc(4)}" opacity=".22"/>` + r(112, 22, 16, 176, 8, cc(5), glow) + r(117, 22, 6, 178, 3, '#fff') + `<ellipse cx="120" cy="204" rx="34" ry="8" fill="#5a5a62"/>`,
    hexa: () => [[84, 60], [148, 60], [52, 115], [116, 115], [180, 115], [148, 170]].map(([x, y], i) => { const pts = [0, 1, 2, 3, 4, 5].map(n => { const a = Math.PI / 3 * n + Math.PI / 6; return (x + 33 * Math.cos(a)).toFixed(1) + ',' + (y + 33 * Math.sin(a)).toFixed(1); }).join(' '); return `<polygon points="${pts}" fill="${cc(i)}" ${glow} opacity=".6"/><polygon points="${pts}" fill="${cc(i)}" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>`; }).join(''),
    galaxy: () => `<path d="M96 158 16 24h208l-80 134z" fill="url(#${id}s)" opacity=".55"/>` + `<ellipse cx="96" cy="62" rx="52" ry="24" fill="${cc(5)}" ${glow} opacity=".8"/><ellipse cx="156" cy="76" rx="42" ry="20" fill="${cc(4)}" ${glow} opacity=".8"/>` + Array.from({ length: 26 }, (_, i) => o(42 + (i * 47) % 156, 30 + (i * 29) % 78, 1 + i % 3 * .6, '#fff')).join('') + `<path d="M74 172a46 46 0 0 1 92 0v26H74z" fill="#ececef"/>` + r(66, 190, 108, 16, 8, '#77787f') + o(120, 158, 14, k) + o(120, 158, 6, cc(4)),
    plug: () => floor + r(56, 46, 128, 156, 30, c) + r(56, 46, 128, 26, 13, hi) + o(120, 122, 44, sh) + o(120, 122, 38, c) + o(102, 122, 7, k) + o(138, 122, 7, k) + o(120, 184, 5, red),
    camera: () => floor + `<path d="M78 204c0-24 14-34 42-34s42 10 42 34z" fill="${c}"/><path d="M78 204c0-24 14-34 42-34s42 10 42 34z" fill="${sh}"/>` + o(120, 104, 70, c) + r(66, 72, 108, 64, 32, '#0c0c0e') + o(120, 104, 23, '#33343b') + o(120, 104, 13, '#07070a') + o(114, 98, 4, '#fff') + o(158, 104, 4, red),
    bulb: () => o(120, 92, 72, c, glow + ' opacity=".6"') + `<path d="M120 30a62 62 0 0 0-36 112c7 6 10 12 10 20h52c0-8 3-14 10-20a62 62 0 0 0-36-112z" fill="${c}"/><path d="M84 84c2-18 14-30 28-34" stroke="#fff" stroke-opacity=".7" stroke-width="7" fill="none" stroke-linecap="round"/>` + r(94, 160, 52, 14, 3, '#dcdce0') + r(98, 175, 44, 8, 4, m) + r(98, 185, 44, 8, 4, m) + r(106, 195, 28, 9, 4, k),
    sensor: () => r(62, 36, 58, 168, 14, c) + r(62, 36, 14, 168, 7, hi) + o(91, 68, 5, red) + r(136, 78, 32, 84, 10, c) + r(136, 78, 9, 84, 4, hi) + [0, 1, 2].map(i => l(`M${182 + i * 12} ${104 - i * 9}q${9 + i * 4} ${16 + i * 9} 0 ${32 + i * 18}`, red, 4, `opacity="${1 - i * .28}"`)).join(''),
    humid: () => `<g opacity=".7">${o(112, 44, 20, '#c9ced6', glow)}${o(134, 28, 16, '#c9ced6', glow)}${o(120, 66, 14, '#c9ced6', glow)}</g>` + floor + `<path d="M120 74c40 0 62 44 62 86 0 30-22 44-62 44s-62-14-62-44c0-42 22-86 62-86z" fill="${c}"/><path d="M80 118c6-16 14-26 24-30" stroke="${hi}" stroke-width="8" fill="none" stroke-linecap="round"/>` + r(66, 168, 108, 6, 3, red) + r(108, 70, 24, 9, 4, k),
    robot: () => o(120, 122, 90, sh) + o(120, 116, 90, c) + o(120, 116, 80, 'none', `stroke="${sh}" stroke-width="3"`) + o(120, 90, 27, sh) + o(120, 86, 25, k) + o(120, 86, 14, red) + r(94, 146, 52, 20, 10, sh) + o(107, 156, 4, '#fff') + o(133, 156, 4, '#fff') + `<path d="M54 76a78 78 0 0 1 34-32" stroke="${hi}" stroke-width="8" fill="none" stroke-linecap="round"/>`,
    bell: () => r(74, 22, 92, 184, 22, c) + r(74, 22, 18, 184, 9, hi) + o(120, 70, 29, '#09090b') + o(120, 70, 16, '#33343b') + o(114, 64, 4, '#fff') + o(120, 156, 27, '#e8e8eb') + o(120, 156, 20, red) + `<path d="M110 162v-5a10 10 0 0 1 20 0v5l3 3h-26zM117 168h6" fill="#fff" stroke="#fff"/>`,
    switch: () => r(66, 26, 108, 184, 10, sh) + r(64, 22, 108, 184, 10, c) + `<path d="M64 32a10 10 0 0 1 10-10h62L64 150z" fill="${hi}"/>` + [72, 114, 156].map((y, i) => o(118, y, 14, 'none', `stroke="${i === 1 ? red : m}" stroke-width="4"`) + (i === 1 ? o(118, y, 5, red) : '')).join('')
  };
  return `<svg viewBox="0 0 240 240" aria-hidden="true"><defs><filter id="${id}b" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="9"/></filter><radialGradient id="${id}s"><stop offset="0" stop-color="#fff2c9"/><stop offset=".45" stop-color="${cc(1)}"/><stop offset="1" stop-color="${cc(0)}"/></radialGradient></defs>${(D[kind] || D.plug)()}</svg>`;
}

/* Cành đào quấn dây đèn, dùng cho slide Tết. Bóng sáng dần từ gốc ra ngọn. */
function canhDao() {
  let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, f = n => n.toFixed(1);
  const B = [ // [các điểm của đường cong, độ dày]
    [[760, 452, 640, 420, 610, 330, 520, 296], 15], [[520, 296, 440, 266, 400, 272, 330, 214], 10], [[330, 214, 285, 178, 250, 150, 168, 138], 6],
    [[520, 296, 492, 226, 530, 180, 486, 112], 8], [[486, 112, 470, 82, 440, 66, 428, 26], 4.5], [[330, 214, 290, 238, 246, 226, 196, 262], 4.5],
    [[628, 372, 600, 290, 652, 226, 622, 146], 8], [[622, 146, 612, 108, 640, 74, 676, 44], 4.5], [[505, 160, 540, 128, 556, 92, 560, 50], 3.5], [[420, 262, 392, 212, 400, 172, 362, 128], 4.5]
  ];
  const at = (p, t) => [0, 1].map(i => (1 - t) ** 3 * p[i] + 3 * (1 - t) ** 2 * t * p[i + 2] + 3 * (1 - t) * t * t * p[i + 4] + t ** 3 * p[i + 6]);
  const flower = (x, y, r, c) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rnd() * 72)}) scale(${f(r)})">${[0, 72, 144, 216, 288].map(a => `<path d="M0 0C-5-3-5.500-10 0-10.500 5.500-10 5-3 0 0z" transform="rotate(${a})" fill="${c}"/>`).join('')}<circle r="2" fill="#ffd77a"/></g>`;
  let wood = '', wire = '', led = '', fl = '', n = 0;
  B.forEach(([p, w], bi) => {
    wood += `<path d="M${p[0]} ${p[1]}C${p.slice(2).join(' ')}" stroke-width="${w}"/>`;
    const len = Math.hypot(p[6] - p[0], p[7] - p[1]), k = Math.round(len / 7);
    wire += '<path d="M' + Array.from({ length: k + 1 }, (_, i) => { const [x, y] = at(p, i / k); return f(x + Math.sin(i * .9) * (w * .7 + 3)) + ' ' + f(y + Math.cos(i * .9) * (w * .7 + 3)); }).join('L') + '"/>';
    for (let d = 18; d < len; d += 34) {
      const [x, y] = at(p, d / len); n++;
      led += `<g class="led" style="--i:${bi + d / len}">${Array.from({ length: 4 }, (_, i) => { const a = i * 1.57 + rnd() * 1.2, r = w * .6 + 9 + rnd() * 9, X = x + Math.cos(a) * r, Y = y + Math.sin(a) * r; return `<path d="M${f(x)} ${f(y)}L${f(X)} ${f(Y)}"/><circle cx="${f(X)}" cy="${f(Y)}" r="11" fill="url(#ledg)"/><circle cx="${f(X)}" cy="${f(Y)}" r="2.300" fill="#fff6d8"/>`; }).join('')}</g>`;
    }
    for (let d = w > 9 ? 60 : 26; d <= len + 4; d += 37 + rnd() * 16) { const [x, y] = at(p, Math.min(1, d / len)); fl += flower(x + (rnd() - .5) * 20, y + (rnd() - .5) * 20, 1.1 + rnd() * .75, ['#ffd3d8', '#ffb3bd', '#fff0f0'][Math.floor(rnd() * 3)]); }
  });
  const petals = [[300, 13, 0], [470, 16, 3], [590, 14, 6], [390, 17, 8], [680, 15, 4.5]].map(([x, d, w]) => `<path class="petal" style="--d:${d}s;--w:${w}s" d="M${x} -14c-6 3-7 11 0 13 7-2 6-10 0-13z" fill="#ffc4cc"/>`).join('');
  return `<svg class="dao" viewBox="0 0 760 460" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><defs><radialGradient id="ledg"><stop offset="0" stop-color="#ffd873" stop-opacity=".85"/><stop offset="1" stop-color="#ffd873" stop-opacity="0"/></radialGradient></defs><g fill="none" stroke="#2a0a0c" stroke-linecap="round">${wood}</g><g fill="none" stroke="#d98f4e" stroke-width="1" opacity=".75">${wire}</g>${fl}${led}${petals}</svg>`;
}
