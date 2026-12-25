/* Hai món chủ lực: chậu cây robot có mặt sống động và đèn cát chảy. Kèm màn mở đầu bằng logo và chữ tiêu đề bay vào. */
const letters = (t, from = 0) => { let n = from; return t.split(' ').map(w => `<span class="w">${[...w].map(c => `<i style="--n:${n++}">${esc(c)}</i>`).join('')}</span>`).join(' '); };

/* Ảnh thật của xưởng đã tách nền; khuôn mặt vẽ đè đúng chỗ màn hình. top là vị trí mặt theo phần trăm chiều cao ảnh */
const BOTS = { hong: ['Hồng phấn', 56], xanh: ['Xanh bạc hà', 59.2], tim: ['Tím khói', 59.6] };
const MOODS = ['look', 'happy', 'wink', 'thirst', 'sleep'];
const face = `<svg class="face" viewBox="0 0 100 64" aria-hidden="true"><rect class="scr" x="3" y="2" width="94" height="56" rx="20"/>
<g class="m look"><g class="eye"><circle cx="27" cy="22" r="13.5"/><circle class="pu" cx="27" cy="22" r="7"/></g><g class="eye"><circle cx="73" cy="22" r="13.5"/><circle class="pu" cx="73" cy="22" r="7"/></g><path class="mo" d="M45 43q5 4 10 0"/></g>
<g class="m happy"><path class="li" d="M15 27q12-18 24 0M61 27q12-18 24 0"/><path class="mf" d="M40 38h20q-1 13-10 13t-10-13z"/><circle class="ck" cx="12" cy="40" r="5"/><circle class="ck" cx="88" cy="40" r="5"/></g>
<g class="m wink"><g class="eye"><circle cx="27" cy="22" r="13.5"/><circle class="pu" cx="27" cy="22" r="7"/></g><path class="li" d="M61 26q12-12 24 0"/><path class="mo" d="M47 38q8 2 1 6 9 2 0 7"/></g>
<g class="m thirst"><path class="ha" d="M13.500 20a13.500 13.500 0 0 0 27 0zM59.500 20a13.500 13.500 0 0 0 27 0z"/><circle class="pu" cx="27" cy="24" r="5"/><circle class="pu" cx="73" cy="24" r="5"/><path class="li" d="M11 15l30 5M89 15l-30 5"/><path class="mo" d="M38 47q4-7 8-2t8 0 8 2"/><path class="dr" d="M92 26q6 8 0 11-6-3 0-11z"/></g>
<g class="m sleep"><path class="li" d="M15 22q12 9 24 0M61 22q12 9 24 0"/><path class="mo" d="M47 42h6"/><path class="zz" d="M82 2h8l-8 9h8M92-9h6l-6 7h6"/></g></svg>`;
const bot = (k, mood = 'look', act = 'poke', label = '') => `<button class="bot b-${k}" data-act="${act}" data-bot="${k}" data-mood="${mood}" style="--ft:${BOTS[k][1]}%" aria-label="${label || L('Chạm để chậu robot đổi nét mặt', 'Tap to change the robot’s face')}"><span class="bot-i"><img src="assets/sp/robot-${k}.webp" width="800" height="800" alt="" draggable="false">${face}</span></button>`;
const KEYS = [['chau-cay-robot', L('Chậu cây robot', 'Robot planter')], ['den-cat-chay', L('Đèn cát chảy', 'Moving sand lamp')]];

const heroSec = () => { const t = L(['Cây khát,', 'chậu', 'nhăn mặt.'], ['Thirsty plant,', 'grumpy', 'pot.']); let n = 0; return `<section class="bh"><div class="wrap"><h1 aria-label="${t.join(' ')}">${t.map(x => { const h = `<span class="hx" aria-hidden="true">${letters(x, n)} </span>`; n += x.length; return h; }).join('')}</h1>
  <div class="bh-c"><p>${L('Chậu cây robot đọc độ ẩm đất rồi hiện thành nét mặt. Nhìn là biết lúc nào cần tưới.', 'A planter that reads the soil and shows it on its face. One look and you know when to water.')}</p><div class="acts"><button class="btn go" data-act="water" data-k="water">${roll(L('Tưới thử', 'Water it'))}</button><a class="btn line go" href="${purl(byId('chau-cay-robot'))}">${roll(L('Xem chậu robot', 'Meet the robots'))}</a></div></div>
  <div class="bh-b">${bot('xanh')}${bot('tim', 'sleep')}${bot('hong', 'thirst')}</div></div></section>`; };

/* Dải sản phẩm nghiêng chạy ngang, như trang mẫu */
const STRIP = ['chau-cay-robot', 'den-cat-chay', 'den-thien-ha', 'khuech-tan-cuc-quang', 'den-ban-khong-day', 'may-in-mini', 'den-nen-tv', 'khuech-tan-mua', 'hut-bui-robot-mini', 'qua-cau-pha-le', 'den-hoang-hon-mini', 'gia-do-hut-chan-khong'];
const stripSec = () => { const one = dup => STRIP.map(id => { const p = byId(id); return `<a class="st-i" href="${purl(p)}" data-cur="${L('Xem', 'View')}" ${dup ? 'tabindex="-1"' : ''}><img src="${p.imgs[0]}" width="640" height="640" alt="${esc(p.name)}" loading="lazy"><b>${money(p.price)}</b></a>`; }).join(''); return `<section class="strip" aria-label="${L('Sản phẩm', 'Products')}"><div class="st-t"><div>${one()}</div><div aria-hidden="true">${one(1)}</div></div></section>`; };

/* Câu chuyện của chậu robot: đứng yên trên màn hình, cuộn tới đâu đổi mặt tới đó */
const STEPS_BOT = () => [
  [L('Khát nước.', 'Thirsty.'), L('Đất khô là mặt xị xuống. Bạn thấy ngay, không cần chọc tay vào đất.', 'Dry soil, long face. You see it straight away, no finger in the dirt.')],
  [L('Tươi tỉnh.', 'Much better.'), L('Đổ nước vào khoang dưới đáy, cây tự hút dần và mặt chậu vui lại.', 'Fill the tank in the base. The plant drinks as it needs and the smile comes back.')],
  [L('Buồn ngủ.', 'Sleepy.'), L('Cảm biến theo dõi cả môi trường quanh cây, không chỉ độ ẩm đất.', 'Sensors watch the space around the plant too, not only the soil.')]
];
const pinOn = () => fanOn() || (phone.matches && !still.matches); // gắn ngay lúc vẽ trang, để trang đủ dài khi khách bấm Quay lại
const storySec = () => { const p = byId('chau-cay-robot'); return `<section class="rs ${pinOn() ? 'live' : ''}" data-s="0"><div class="rs-s"><div class="wrap"><div class="rs-t">${STEPS_BOT().map(([t, d], i) => `<div class="rs-x x${i}"><h2 aria-label="${t}"><span aria-hidden="true">${letters(t)}</span></h2><p>${d}</p></div>`).join('')}
  <div class="rs-x x3"><h2 aria-label="${L('Chọn một em.', 'Pick your pot.')}"><span aria-hidden="true">${letters(L('Chọn một em.', 'Pick your pot.'))}</span></h2><p>${esc(p.name)}. ${L('Cây không đi kèm.', 'Plant not included.')}</p>${price(p)}<div class="acts"><button class="btn go" data-act="botadd" data-k="botadd">${roll(L('Thêm vào giỏ', 'Add to cart'))}</button><a class="btn line go" href="${purl(p)}">${roll(L('Xem chi tiết', 'See details'))}</a></div></div></div>
  <div class="rs-b" role="group" aria-label="${L('Chọn màu', 'Choose a colour')}">${Object.keys(BOTS).map((k, i) => bot(k, ['thirst', 'wink', 'sleep'][i], 'pickbot', L('Chọn màu ', 'Choose ') + tr(BOTS[k][0]))).join('')}</div><i class="can" aria-hidden="true"></i></div></div></section>`; };

/* Đèn cát chảy: cát là mô phỏng từng hạt, lật là rơi thật */
const LIGHTS = ['#4aa3ff', '#ff9d4a', '#46e08a', '#ff4f8b', '#a565ff', '#ffe9c9'];
const lampSec = () => { const p = byId('den-cat-chay'); return `<section class="lamp" style="--lc:${LIGHTS[0]}"><div class="wrap"><div class="lp"><button class="lp-r" data-act="flip" data-k="flip" aria-label="${L('Lật đèn cho cát chảy', 'Flip the lamp to start the sand')}"><canvas width="240" height="240" aria-hidden="true"></canvas></button><span class="lp-b" aria-hidden="true"><i></i></span></div>
  <div class="lp-t"><h2>${L('Lật một cái, núi mọc lại.', 'Flip it. Grow new mountains.')}</h2><p>${L('Cát lọt qua lớp bọt khí rồi xếp thành cảnh khác, không lần nào giống lần nào. Chạm đế để đổi màu đèn.', 'Sand slips through a layer of bubbles and settles into a new scene every time. Tap the base to change the light.')}</p>
  <div class="lp-c" role="group" aria-label="${L('Màu đèn', 'Light colour')}">${LIGHTS.map((c, i) => `<button data-act="lampc" data-v="${c}" style="--c:${c}" aria-pressed="${!i}" aria-label="${L('Màu đèn', 'Light colour')} ${i + 1}"></button>`).join('')}</div>
  ${price(p)}<div class="acts"><button class="btn go" data-act="flip">${roll(L('Lật đèn', 'Flip the lamp'))}</button><button class="btn line go" data-act="quick" data-id="${p.id}" data-k="lq">${roll(L('Thêm vào giỏ', 'Add to cart'))}</button></div></div>
  <div class="lp-p">${[0, 3, 2].map(i => `<a href="${purl(p)}" data-cur="${L('Xem', 'View')}" ${i ? 'tabindex="-1"' : ''}><img src="${p.imgs[i]}" width="640" height="640" alt="${i ? '' : esc(p.name)}" loading="lazy"></a>`).join('')}</div></div></section>`; };

const finSec = () => `<section class="fin"><div class="fin-b">${bot('hong')}</div><div class="fin-c"><h2>${L('Mang một em về bàn nhé?', 'Got room on your desk?')}</h2><a class="btn go white" href="${purl(byId('chau-cay-robot'))}">${roll(L('Chọn màu chậu', 'Choose a colour'))}</a></div></section>`;

/* ---------- Phần chạy ---------- */
let moodT = 0, pickBot = 'hong', lampOn = LIGHTS[0];
const setMood = (b, m) => { b.dataset.mood = m; if (!still.matches) b.firstChild.animate([{ transform: 'none' }, { transform: 'scale(1.05,.93)', offset: .2 }, { transform: 'translateY(-7%) scale(.97,1.04) rotate(-2deg)', offset: .5 }, { transform: 'scale(1.03,.96)', offset: .8 }, { transform: 'none' }], { duration: 620, easing: 'ease-out' }); };
/* Gọi trong motion(), sau khi danh sách chuyển động đã làm trống */
let ptr = null;
function bots() {
  const all = [...document.querySelectorAll('.bot')]; if (!all.length) return;
  if (!still.matches) all.forEach((b, i) => {
    const f = b.querySelector('.face'), at = k => () => {
      const r = b.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight || !r.width) return null; if (!ptr) return k ? .15 : -.5;
      const x = ptr[0] - r.left - r.width / 2, y = ptr[1] - r.top - r.height * .65, d = Math.hypot(x, y) || 1; return (k ? y : x) / d * Math.min(1, d / 260);
    };
    follow(at(0), v => f.style.setProperty('--ex', (v * 5.6).toFixed(2) + 'px'), 8 - i, .004); follow(at(1), v => f.style.setProperty('--ey', (v * 5).toFixed(2) + 'px'), 8 - i, .004);
  });
  const rs = $('.rs'); let was = -1;
  const pick = () => rs.querySelectorAll('.bot').forEach(b => { b.setAttribute('aria-pressed', String(b.dataset.bot === pickBot)); });
  pick();
  if (pinOn()) {
    rs.classList.add('live');
    follow(() => { const b = rs.getBoundingClientRect(); return clamp1(-b.top / (b.height - innerHeight)); }, v => {
      const s = v < .22 ? 0 : v < .48 ? 1 : v < .74 ? 2 : 3; rs.style.setProperty('--v', v.toFixed(4)); if (s === was) return; was = s; rs.dataset.s = s;
      rs.querySelectorAll('.bot').forEach((b, i) => { b.dataset.mood = s === 3 ? (b.dataset.bot === pickBot ? 'happy' : 'look') : [s ? 'happy' : 'thirst', 'wink', 'sleep'][i]; b.tabIndex = s === 3 ? 0 : -1; });
      rs.querySelectorAll('.x3 .btn').forEach(b => { b.tabIndex = s === 3 ? 0 : -1; });
    }, 14);
  } else { rs.dataset.s = 3; rs.classList.remove('live'); }
}
document.addEventListener('pointermove', e => { ptr = [e.clientX, e.clientY]; if (document.querySelector('.bot')) wake(); }, { passive: true });
document.addEventListener('pointerdown', e => { ptr = [e.clientX, e.clientY]; if (document.querySelector('.bot')) wake(); }, { passive: true });

const BOTACT = {
  poke: b => { let m; do m = MOODS[Math.random() * MOODS.length | 0]; while (m === b.dataset.mood); setMood(b, m); },
  water: () => {
    const box = $('.bh-b'), l = [...box.querySelectorAll('.bot')].reverse(); clearTimeout(moodT);
    if (!still.matches) { const r = document.createElement('span'); r.className = 'rain'; r.innerHTML = Array.from({ length: 26 }, (_, i) => `<i style="left:${(i * 37) % 100}%;animation-delay:${((i * 53) % 90) / 100}s"></i>`).join(''); box.append(r); setTimeout(() => r.remove(), 2200); }
    l.forEach((b, i) => setTimeout(() => setMood(b, 'happy'), still.matches ? 0 : 500 + i * 180));
    moodT = setTimeout(() => l.forEach((b, i) => { b.dataset.mood = ['look', 'wink', 'look'][i]; }), 5200);
  },
  pickbot: b => { pickBot = b.dataset.bot; b.parentNode.querySelectorAll('.bot').forEach(x => { x.setAttribute('aria-pressed', String(x === b)); if (x !== b) x.dataset.mood = 'look'; }); setMood(b, 'happy'); },
  botadd: b => { const f = document.querySelector(`.rs .b-${pickBot} img`), r = f.getBoundingClientRect(), n = addCart({ id: 'chau-cay-robot', c: BOTS[pickBot][0], o: '', mode: 'le', qty: 1 }), node = f.cloneNode(); render(); added(n); if (n) { fly({ node, r }); doneBtn(b); } },
  flip: () => flipLamp(),
  lampc: b => { lampOn = b.dataset.v; $('.lamp').style.setProperty('--lc', lampOn); document.querySelectorAll('.lp-c button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); if (still.matches) drawSand(); }
};

/* Mô phỏng cát: lưới 240 x 240 trong vòng tròn. Dải bọt khí ở giữa chỉ để cát lọt qua vài khe nên cát chảy từ từ và đắp thành núi */
const N = 240; let grid = null, sandIO, sandRaf = 0, sandSeen = false, holes = [], tick = 0, flipping = false;
const inside = (x, y) => (x - 119.5) ** 2 + (y - 119.5) ** 2 < 117 ** 2;
const newHoles = () => { holes = Array.from({ length: 3 + (Math.random() * 2 | 0) }, () => 34 + Math.random() * 172); };
function fillSand() {
  grid = new Uint8Array(N * N);
  for (let y = 0; y < 112; y++) for (let x = 0; x < N; x++) if (inside(x, y) && y > 26 + 16 * Math.sin(x / 26) + 9 * Math.sin(x / 11)) grid[y * N + x] = 1 + ((y / 11 + Math.sin(x / 19) * 1.6 | 0) % 4 + 4) % 4;
  newHoles();
}
function stepSand() {
  let moved = 0; tick++;
  for (let y = N - 2; y >= 0; y--) {
    const dir = (tick + y) & 1 ? 1 : -1;
    for (let k = 0; k < N; k++) {
      const x = dir > 0 ? k : N - 1 - k, i = y * N + x, g = grid[i]; if (!g) continue;
      if (y === 119 && !holes.some(h => Math.abs(h - x) < 2.2)) continue; // bọt khí chặn lại
      const go = j => { grid[j] = g; grid[i] = 0; moved++; };
      if (!grid[i + N] && inside(x, y + 1)) go(i + N);
      else { const a = Math.random() < .5 ? 1 : -1; for (const d of [a, -a]) if (!grid[i + N + d] && inside(x + d, y + 1)) { go(i + N + d); break; } else if (y !== 119 && y !== 118 && Math.random() < .45 && !grid[i + d] && !grid[i + d * 2] && !grid[i + N + d * 2] && inside(x + d * 2, y + 1)) { go(i + N + d * 2); break; } }
    }
  }
  return moved;
}
const TONES = [[16, 44, 120], [40, 96, 200], [232, 238, 246], [24, 66, 160]];
function drawSand() {
  const c = $('.lp canvas'); if (!c || !grid) return;
  const x = c.getContext('2d'), im = x.createImageData(N, N), d = im.data, l = [1, 3, 5].map(i => parseInt(lampOn.slice(i, i + 2), 16));
  for (let i = 0; i < N * N; i++) { const g = grid[i]; if (!g) continue; const y = i / N | 0, t = TONES[g - 1], k = .16 + .5 * (y / N) ** 2, s = .82 + ((i * 7919) % 97) / 270; for (let j = 0; j < 3; j++) d[i * 4 + j] = Math.min(255, (t[j] * (1 - k) + l[j] * k) * s); d[i * 4 + 3] = 255; }
  x.putImageData(im, 0, 0);
}
function runSand() { sandRaf = 0; if (!$('.lp') || !sandSeen) return; let m = 0; if (!flipping) { m = stepSand() + stepSand(); if (tick % 700 < 2) newHoles(); drawSand(); } if (m || flipping) sandRaf = requestAnimationFrame(runSand); }
const goSand = () => { if (!sandRaf && sandSeen && !still.matches) sandRaf = requestAnimationFrame(runSand); };
function flipLamp() {
  const r = $('.lp-r'); if (!r || flipping) return;
  const swap = () => { grid.reverse(); newHoles(); };
  if (still.matches) { swap(); for (let i = 0; i < 1500; i++) stepSand(); drawSand(); return; }
  flipping = true; r.firstElementChild.animate([{ transform: 'none' }, { transform: 'rotate(180deg)' }], { duration: 1000, easing: 'cubic-bezier(.5,0,.1,1)' }).finished.then(() => { swap(); flipping = false; drawSand(); goSand(); }, () => { flipping = false; }); goSand();
}
function sand() {
  sandIO?.disconnect(); cancelAnimationFrame(sandRaf); sandRaf = 0; const l = $('.lamp'); if (!l) { sandSeen = false; return; }
  l.style.setProperty('--lc', lampOn); document.querySelectorAll('.lp-c button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === lampOn)));
  if (!grid) { fillSand(); if (still.matches) for (let i = 0; i < 1500; i++) stepSand(); }
  drawSand(); flipping = false;
  sandIO = new IntersectionObserver(([e]) => { sandSeen = e.isIntersecting; goSand(); }, { threshold: .15 }); sandIO.observe($('.lp'));
}

/* Tiêu đề: từng chữ cái bay vào khi cuộn tới, mỗi tiêu đề chạy một lần. Xong thì trả lại chữ thường */
const titled = new Set();
const titleIO = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { titleIO.unobserve(e.target); playTitle(e.target); } }), { threshold: .2 }) : null;
function playTitle(h) { h.classList.add('go'); setTimeout(() => { if (h.plain == null) return; h.innerHTML = h.plain; h.plain = null; h.classList.remove('tl', 'go'); h.removeAttribute('aria-label'); }, 1700); }
function titles(root, now) {
  if (still.matches || !titleIO) return;
  root.querySelectorAll('h1,h2').forEach(h => {
    const text = h.textContent.trim(), key = location.hash + '|' + text; if (!text || titled.has(key) || h.hasAttribute('aria-label') || h.classList.contains('say')) return; titled.add(key);
    h.plain = h.innerHTML; h.setAttribute('aria-label', text); h.innerHTML = `<span aria-hidden="true">${letters(text)}</span>`; h.style.setProperty('--sg', Math.min(24, 620 / text.length).toFixed(1) + 'ms'); h.classList.add('tl');
    if (now) requestAnimationFrame(() => playTitle(h)); else titleIO.observe(h);
  });
}

/* Màn mở đầu, nhịp theo poppr.be: chữ hiện từ phải sang và khép lại thành logo, cong thành vòm, dồn vào giữa,
   ô đỏ hóa thành mặt chậu robot có lá mọc trên đầu, chớp và nhìn quanh, rồi thu nhỏ mờ đi để trang hiện ra. */
function intro() {
  const reload = performance.getEntriesByType('navigation')[0]?.type === 'reload';
  let seen = 0; try { seen = sessionStorage.getItem('gigishang.mo'); sessionStorage.setItem('gigishang.mo', '1'); } catch { /* chế độ riêng tư */ }
  if ((seen && !reload) || still.matches || route().name || scrollY > 10) return;
  const o = document.createElement('div'), root = document.documentElement; o.id = 'intro'; o.setAttribute('aria-hidden', 'true');
  const eye = x => `<g class="ey"><rect class="wh" x="${x - 9}" y="17" width="18" height="30" rx="9"/><g class="pu"><rect x="${x - 4}" y="23" width="8" height="14" rx="4"/></g></g>`;
  o.innerHTML = `<svg class="in-s" viewBox="0 0 198 64"><g class="in-w">${[...'SHANG'].map((c, n) => `<g transform="translate(${84 + n * 24} 18)"><g class="ch"><path d="${GLYPH[c]}"/></g></g>`).join('')}<g class="in-f"><g class="lf"><path d="M32 4C30-9 21-17 8-17 9-5 18 3 32 4Z"/></g><g class="lf"><path d="M32 4C33-13 43-22 57-23 57-9 47 2 32 4Z"/></g><rect class="ti" width="64" height="64" rx="16"/><g class="g"><path d="M29 18.7H12.7V45.3H26.3V32H19.5"/></g><g class="g"><path d="M54 18.7H37.7V45.3H51.3V32H44.5"/></g>${eye(21)}${eye(43)}</g></g></svg>`;
  root.classList.add('intro'); document.body.append(o);
  const all = s => [...o.querySelectorAll(s)], face = o.querySelector('.in-f'), ch = all('.ch'), gs = all('.g'); let over = false;
  const out = 'cubic-bezier(.2,.8,.3,1)', pop = 'cubic-bezier(.3,1.7,.5,1)', an = (el, kf, duration, delay, easing = out, fill = 'both') => el.animate(kf, { duration, delay, easing, fill });
  const move = (x, y = 0, r = 0, s = 1) => `translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`;
  // 1. Từng chữ hiện ra từ bên phải, chạm chữ trước rồi giãn về đúng chỗ
  [...gs, ...ch].forEach((e, i) => an(e, [{ transform: move(46), opacity: 0 }, { transform: move(-5 - i * .6), opacity: 1, offset: .62 }, { transform: move(0), opacity: 1 }], 640, 80 + i * 85));
  an(o.querySelector('.ti'), [{ transform: 'scale(.3)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], 420, 620, pop);
  // 2. Cả hàng cong thành vòm rồi dồn vào giữa
  an(face, [{ transform: move(0), offset: 0 }, { transform: move(3, 5, -13), offset: .42, easing: 'cubic-bezier(.5,0,.6,1)' }, { transform: move(67, 0, 5, 1.22), offset: .8 }, { transform: move(67, 0, 0, 1.15) }], 760, 1620, out, 'forwards');
  ch.forEach((e, i) => { const k = [-1.5, -3, -1, 3, 9][i]; an(e, [{ transform: move(0), opacity: 1 }, { transform: move(-1 - i, k, [-3, 3, 8, 13, 18][i]), opacity: 1, offset: .5, easing: 'cubic-bezier(.6,0,.9,.6)' }, { transform: move(6 - i * 24, 0, 4, .6), opacity: 0 }], 580, 1620, out, 'forwards'); });
  // 3. Hai chữ G thành đôi mắt, lá mọc lên
  gs.forEach(e => an(e, [{ opacity: 1 }, { opacity: 0 }], 130, 2030, 'linear', 'forwards'));
  all('.ey').forEach((e, i) => { an(e, [{ transform: 'scale(.55)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], 300, 2080 + i * 30, pop); });
  all('.lf').forEach((e, i) => an(e, [{ transform: `scale(0) rotate(${i ? 50 : -50}deg)` }, { transform: 'none' }], 520, 2160 + i * 90, pop));
  all('.lf path').forEach((e, i) => an(e, [{ transform: 'none' }, { transform: `rotate(${i ? 9 : -9}deg)` }, { transform: 'none' }], 460, 2660, 'ease-in-out'));
  // 4. Chớp, liếc trái, liếc phải
  all('.wh,.pu').forEach(e => an(e, [{ transform: 'none' }, { transform: 'scaleY(.05)' }, { transform: 'none' }], 170, 2440, 'ease-in-out', 'none'));
  all('.pu rect').forEach(e => an(e, [{ transform: 'none' }, { transform: move(-3.5, 1), offset: .2 }, { transform: move(-3.5, 1), offset: .45 }, { transform: move(3.5, -2), offset: .65 }, { transform: move(3.5, -2), offset: .88 }, { transform: 'none' }], 760, 2600, 'ease-in-out'));
  const T = setTimeout(leave, 3400), SKIP = ['pointerdown', 'keydown', 'wheel', 'touchstart'], skip = () => leave(true);
  // 5. Mặt robot thu nhỏ mờ dần, nền tối tan vào ảnh bìa cùng màu, thanh đầu trang và tiêu đề hiện lên
  function leave(fast) {
    if (over) return; over = true; clearTimeout(T); SKIP.forEach(k => removeEventListener(k, skip, true));
    const ms = fast === true ? 120 : 260; an(o.querySelector('.in-w'), [{ transform: 'none', opacity: 1 }, { transform: 'scale(.5)', opacity: 0 }], ms, 0, 'cubic-bezier(.5,0,.8,.5)');
    setTimeout(() => { root.classList.remove('intro'); an($('.bar'), [{ opacity: 0, transform: 'translateY(-10px)' }, { opacity: 1, transform: 'none' }], 500, 0, out, 'none'); an(o, [{ opacity: 1 }, { opacity: 0 }], fast === true ? 140 : 260, 0, 'linear').onfinish = () => o.remove(); }, ms);
  }
  SKIP.forEach(k => addEventListener(k, skip, { capture: true, passive: true }));
}
