/* Chậu cây robot, ảnh bìa, bốn món gợi ý, màn mở đầu bằng logo và chữ tiêu đề bay vào. */
const letters = (t, from = 0) => { let n = from; return t.split(' ').map(w => `<span class="w">${[...w].map(c => `<i style="--n:${n++}">${esc(c)}</i>`).join('')}</span>`).join(' '); };

/* Ảnh thật của xưởng đã tách nền; khuôn mặt vẽ đè đúng chỗ màn hình. top là vị trí mặt theo phần trăm chiều cao ảnh */
const BOTS = { hong: ['Hồng phấn', 56], xanh: ['Xanh bạc hà', 59.2], tim: ['Tím khói', 59.6] };
const MOODS = ['look', 'happy', 'wink', 'thirst', 'sleep'];
const face = `<svg class="face" viewBox="0 0 100 64" aria-hidden="true"><rect class="scr" x="3" y="2" width="94" height="56" rx="20"/>
<g class="m look"><g class="eye"><rect class="wt" x="14.5" y="7.5" width="25" height="29" rx="9.5"/><rect class="pu" x="21" y="14.5" width="12" height="15" rx="5"/><circle class="gl" cx="32" cy="14" r="2.6"/></g><g class="eye"><rect class="wt" x="60.5" y="7.5" width="25" height="29" rx="9.5"/><rect class="pu" x="67" y="14.5" width="12" height="15" rx="5"/><circle class="gl" cx="78" cy="14" r="2.6"/></g><path class="mo" d="M45 43q5 4 10 0"/></g>
<g class="m happy"><path class="li" d="M15 27q12-18 24 0M61 27q12-18 24 0"/><path class="mf" d="M40 38h20q-1 13-10 13t-10-13z"/><circle class="ck" cx="12" cy="40" r="5"/><circle class="ck" cx="88" cy="40" r="5"/></g>
<g class="m wink"><g class="eye"><rect class="wt" x="14.5" y="7.5" width="25" height="29" rx="9.5"/><rect class="pu" x="21" y="14.5" width="12" height="15" rx="5"/><circle class="gl" cx="32" cy="14" r="2.6"/></g><path class="li" d="M61 26q12-12 24 0"/><path class="mo" d="M47 38q8 2 1 6 9 2 0 7"/></g>
<g class="m thirst"><path class="ha" d="M13.500 20a13.500 13.500 0 0 0 27 0zM59.500 20a13.500 13.500 0 0 0 27 0z"/><circle class="pu" cx="27" cy="24" r="5"/><circle class="pu" cx="73" cy="24" r="5"/><path class="li" d="M11 15l30 5M89 15l-30 5"/><path class="mo" d="M38 47q4-7 8-2t8 0 8 2"/><path class="dr" d="M92 26q6 8 0 11-6-3 0-11z"/></g>
<g class="m sleep"><path class="li" d="M15 22q12 9 24 0M61 22q12 9 24 0"/><path class="mo" d="M47 42h6"/><path class="zz" d="M82 2h8l-8 9h8M92-9h6l-6 7h6"/></g></svg>`;
const bot = (k, mood = 'look', act = 'poke', label = '') => `<button class="bot b-${k}" data-act="${act}" data-bot="${k}" data-mood="${mood}" style="--ft:${BOTS[k][1]}%" aria-label="${label || L('Chạm để chậu robot đổi nét mặt', 'Tap to change the robot’s face')}"><span class="bot-i"><img src="assets/sp/robot-${k}.webp" width="800" height="800" alt="" draggable="false">${face}</span></button>`;
const KEYS = [['chau-cay-robot', L('Chậu cây robot', 'Robot planter')], ['den-cat-chay', L('Đèn cát chảy', 'Moving sand lamp')]];

/* Dây đèn vắt ngang: mỗi bóng sáng nối tiếp nhau */
const lights = (w, n, dip, id) => { const seg = w / n, g = ['', '', '']; let d = 'M0 8', k = 0; for (let i = 0; i < n; i++) { const x = i * seg; d += `Q${x + seg / 2} ${8 + dip * 2} ${x + seg} 8`; for (const t of [.2, .5, .8]) { const X = (x + seg * t).toFixed(1), y = 8 + dip * 4 * t * (1 - t), b = c => `<g${c}><path d="M${X} ${y.toFixed(1)}v5"/><circle class="ha1" cx="${X}" cy="${(y + 11).toFixed(1)}" r="13"/><circle cx="${X}" cy="${(y + 11).toFixed(1)}" r="4.600"/></g>`; if (k % 3) g[0] += b(''); else { g[0] += b(' class="dm"'); g[k % 2 + 1] += b(''); } k++; } } const svg = (c, s) => `<svg class="wire ${c}${id}" viewBox="0 0 ${w} ${dip + 40}" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${s}</svg>`; return svg('', `<path class="wr" d="${d}"/>${g[0]}`) + svg('tw ', g[1]) + svg('tw ', g[2]); };
const PETALS = `<div class="pt" aria-hidden="true">${Array.from({ length: 14 }, (_, i) => `<i style="left:${(i * 37 + 5) % 100}%;--d:${9 + i % 5 * 1.7}s;--w:${-i * 1.3}s;--s:${.7 + i % 4 * .22}"></i>`).join('')}</div>`;

/* Ảnh bìa: GiGi tự giới thiệu, hai nút lớn, rồi các danh mục chính */
const catPic = { 'di-duong': ['bom-lop-mini', 0], 'den-led': ['den-tulip', 0], 'gia-dung': ['may-khuech-tan-hanh-tinh', 0], 'goc-ban': ['dong-ho-lat-so', 0], 'thu-cung': ['may-loc-nuoc-inox', 0] };
const catBtns = () => `<nav class="bh-k" id="danh-muc" aria-label="${L('Danh mục chính', 'Main categories')}">${Object.entries(CATS).map(([k, c], i) => { const l = PRODUCTS.filter(p => p.cat === k), p = byId(catPic[k]?.[0]) || l[0]; return l.length ? `<a href="${link('tim', { cat: k })}" style="--i:${i}"><img src="${nho(p.imgs[0])}" width="800" height="800" alt=""><span><b>${tr(c.name)}</b><small>${l.length} ${L('món', l.length > 1 ? 'items' : 'item')}</small></span></a>` : ''; }).join('')}</nav>`;
const heroSec = () => {
  const tet = tetOn(), t = L(['Con chào cô chú,', 'con là GiGi'], ['Hi there,', 'I am GiGi']); let n = 0;
  return `<section class="bh gg ${tet ? 'tt' : ''}">${tet ? `${lights(1440, 8, 30, 'top')}<div class="dao">${canhDao()}</div>${PETALS}` : ''}<div class="wrap"><h1 aria-label="${t.join(' ')}">${t.map(x => { const h = `<span class="hx" aria-hidden="true">${letters(x, n)} </span>`; n += x.length; return h; }).join('')}</h1>
  <div class="bh-c"><p>${L('Con là bé robot táo đỏ của nhà GG Shang. <b>Sứ mệnh của con</b> là đem hàng cao cấp giá xưởng đến tận tay cô chú, kể thật từng món và đi cùng tới lúc nhận hàng.', 'I am the little red apple robot at GG Shang. <b>My job</b> is to find good things for your home, tell you honestly about each one, and stay with you until your parcel arrives.')}</p><div class="acts"><a class="btn go" href="#/tim" data-k="hero1">${L('Tất cả sản phẩm', 'All products')}</a><button class="btn line go" data-act="menu" data-k="hero2">${L('Danh mục chính', 'Main categories')}</button><button class="btn line go" data-act="chat" data-k="hero3">${L('Hỏi GiGi', 'Ask GiGi')}</button></div></div>
  <div class="bh-g"><p class="bh-q">${tet ? L('Chạm con để bóc lì xì', 'Tap me for a red envelope') : L('Chạm con để hỏi nha', 'Tap me and ask away')}</p>${gigi({ mood: 'happy', act: tet ? 'lixi' : 'chat', hold: tet ? 1 : 0, label: tet ? L('GiGi cầm bao lì xì, chạm để bóc', 'GiGi is holding a red envelope, tap to open it') : L('GiGi, chạm để trò chuyện', 'GiGi, tap to chat') })}</div>
  ${catBtns()}</div></section>`;
};

/* Bốn món gợi ý bên cạnh chậu robot: [mã hàng, ảnh]. Nước nào không bán món đó thì lấy món kế tiếp */
const PICKS = [['den-day-bong-edison', 0], ['de-ham-nong', 0], ['may-khuech-tan-lo-suoi', 0], ['suoi-tay-tach-doi', 0], ['dai-vai-rung-nhiet', 0], ['den-tulip', 0]];
const picks = () => `<div class="pk">${PICKS.filter(([id]) => byId(id)).slice(0, 4).map(([id, j], i) => { const p = byId(id); return `<article class="pk-i" style="--i:${i}"><a class="pk-l" href="${purl(p)}" tabindex="-1" aria-hidden="true"><img src="${p.imgs[j]}" width="800" height="800" alt="" loading="lazy" decoding="async">${fx(p)}${saleTag(p)}</a><div class="pk-c"><h3><a href="${purl(p)}">${esc(p.name)}</a></h3>${salePrice(p.price)}<div class="pk-h"><div>${codeRow(p, 'pk' + i)}<div class="acts"><button class="btn" data-act="quickbuy" data-id="${id}" data-k="pb${i}">${L('Mua ngay', 'Buy now')}</button><button class="btn pk-a" data-act="quick" data-id="${id}" data-k="pa${i}">${p.opt ? L('Chọn loại', 'Choose options') : L('Thêm vào giỏ', 'Add to cart')}</button></div></div></div></div></article>`; }).join('')}</div>`;

/* Chậu robot và bốn món gợi ý đứng cạnh nhau trong một màn hình */
const duoSec = () => { const p = byId('chau-cay-robot'); return `<section class="wrap duo" data-say="${L('Mấy bạn của con đó, cô chú tưới thử đi.', 'My friends here. Give them some water.')}" data-mo="happy"><div class="rs"><div class="rs-t"><h2><a href="${purl(p)}">${esc(p.name)}</a></h2><p>${L('Cây khát thì chậu nhăn mặt. Chọn một em rồi tưới thử.', 'Thirsty plant, grumpy pot. Pick one, then water it.')} ${L('Cây không đi kèm.', 'Plant not included.')}</p>${salePrice(p.price)}${codeRow(p, 'cr')}<div class="acts"><button class="btn go white" data-act="botbuy" data-k="botbuy">${L('Mua ngay', 'Buy now')}</button><button class="btn rs-a" data-act="botadd" data-k="botadd">${L('Thêm vào giỏ', 'Add to cart')}</button><button class="btn line go" data-act="water" data-k="water">${L('Tưới thử', 'Water it')}</button></div></div>
  <div class="rs-b" role="group" aria-label="${L('Chọn màu', 'Choose a colour')}">${Object.keys(BOTS).map(k => bot(k, 'thirst', 'pickbot', L('Chọn màu ', 'Choose ') + tr(BOTS[k][0]))).join('')}</div></div>${picks()}</section>`; };

/* ---------- Phần chạy ---------- */
let moodT = 0, watered = false, pickBot = 'hong';
const setMood = (b, m) => { b.dataset.mood = m; if (!still.matches) b.firstChild.animate([{ transform: 'none' }, { transform: 'scale(1.05,.93)', offset: .2 }, { transform: 'translateY(-7%) scale(.97,1.04) rotate(-2deg)', offset: .5 }, { transform: 'scale(1.03,.96)', offset: .8 }, { transform: 'none' }], { duration: 620, easing: 'ease-out' }); };
/* Chậu robot: con đang chọn thì to lên, đã tưới thì vui */
function bots() {
  const rs = $('.rs'); if (rs) rs.querySelectorAll('.bot').forEach(b => { b.setAttribute('aria-pressed', String(b.dataset.bot === pickBot)); if (watered) b.dataset.mood = b.dataset.bot === pickBot ? 'happy' : 'look'; });
}

const BOTACT = {
  poke: b => { let m; const all = b.classList.contains('gigi') ? MOODS.filter(x => x !== 'thirst') : MOODS; do m = all[Math.random() * all.length | 0]; while (m === b.dataset.mood); setMood(b, m); },
  water: b => {
    const box = b.closest('.rs')?.querySelector('.rs-b') || $('.bh-b'), l = [...box.querySelectorAll('.bot')].reverse(); clearTimeout(moodT); watered = true;
    if (!still.matches) { const r = document.createElement('span'); r.className = 'rain'; r.innerHTML = Array.from({ length: 26 }, (_, i) => `<i style="left:${(i * 37) % 100}%;animation-delay:${((i * 53) % 90) / 100}s"></i>`).join(''); box.append(r); setTimeout(() => r.remove(), 2200); }
    l.forEach((b, i) => setTimeout(() => setMood(b, 'happy'), still.matches ? 0 : 500 + i * 180));
  },
  pickbot: b => { pickBot = b.dataset.bot; b.parentNode.querySelectorAll('.bot').forEach(x => { x.setAttribute('aria-pressed', String(x === b)); if (x !== b) x.dataset.mood = 'look'; }); setMood(b, 'happy'); },
  botadd: b => { const f = document.querySelector(`.rs .b-${pickBot} img`), r = f.getBoundingClientRect(), n = addCart({ id: 'chau-cay-robot', c: BOTS[pickBot][0], o: '', mode: 'le', qty: 1 }), node = f.cloneNode(); render(); added(n); if (n) { fly({ node, r }); doneBtn(b); } },
  botbuy: () => { autoCode(); S.buy = { id: 'chau-cay-robot', c: BOTS[pickBot][0], o: '', mode: 'le', qty: 1 }; save(); location.hash = link('thanh-toan/1'); }
};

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
  if ((seen && !reload) || route().name || scrollY > 10) return;
  const g = AU ? null : gate(); if (still.matches) { g?.start(); return; }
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
    if (over) return; over = true; clearTimeout(T); g?.start(); SKIP.forEach(k => removeEventListener(k, skip, true));
    const hero = g ? g.querySelector('.gigi') : $('.bh-g .gigi'), svg = o.querySelector('.in-s');
    if (hero && fast !== true) { if (g) hero.style.opacity = 0; // quả táo bay về đúng chỗ linh vật ở ảnh bìa
      root.classList.add('land'); const a = o.querySelector('.ti').getBoundingClientRect(), b = hero.querySelector('.g-b').getBoundingClientRect(), s = svg.getBoundingClientRect();
      if (b.bottom > 80 && b.top < innerHeight * .9 && b.width) {
        svg.style.transformOrigin = `${a.left + a.width / 2 - s.left}px ${a.top + a.height / 2 - s.top}px`; root.classList.remove('intro'); an($('.bar'), [{ opacity: 0, transform: 'translateY(-10px)' }, { opacity: 1, transform: 'none' }], 500, 0, out, 'none');
        an(o, [{ backgroundColor: '#0d0d0e' }, { backgroundColor: 'rgba(13,13,14,0)' }], 480, 0, 'linear');
        an(svg, [{ transform: 'none' }, { transform: `translate(${b.left + b.width / 2 - a.left - a.width / 2}px,${b.top + b.height / 2 - a.top - a.height / 2}px) scale(${b.width / a.width})` }], 720, 0, 'cubic-bezier(.6,0,.2,1)').onfinish = () => { root.classList.add('landed'); root.classList.remove('land'); o.remove(); hero.style.opacity = ''; setMood(hero, 'happy'); };
        return;
      }
      root.classList.remove('land'); hero.style.opacity = '';
    }
    const ms = fast === true ? 120 : 260; an(o.querySelector('.in-w'), [{ transform: 'none', opacity: 1 }, { transform: 'scale(.5)', opacity: 0 }], ms, 0, 'cubic-bezier(.5,0,.8,.5)');
    setTimeout(() => { root.classList.remove('intro'); an($('.bar'), [{ opacity: 0, transform: 'translateY(-10px)' }, { opacity: 1, transform: 'none' }], 500, 0, out, 'none'); an(o, [{ opacity: 1 }, { opacity: 0 }], fast === true ? 140 : 260, 0, 'linear').onfinish = () => o.remove(); }, ms);
  }
  SKIP.forEach(k => addEventListener(k, skip, { capture: true, passive: true }));
}

/* Chuyện của GiGi, dùng ở màn chọn lối và trang Giới thiệu */
const GIGI_STORY = () => L(['Con là GiGi, bé robot táo đỏ, năm nay con 2 tuổi. Có hôm con nghe cô chú than: đồ đẹp thì thích, mà giá thì đau.', 'Thế là con lon ton chạy tới tận xưởng hỏi giá. Chân con ngắn, nhưng tay con ôm được cả thùng hàng to.', 'Giờ ngày nào con cũng chở hàng về. Con thích nhất lúc cô chú mở hộp rồi cười.'], ['I am GiGi, a little red apple robot, and I am 2 years old. One day I heard you sigh: lovely things, painful prices.', 'So I toddled all the way to the factory to ask. My legs are short, but my arms can hug a very big box.', 'Now I bring goods home every day. My favourite part is when you open the box and smile.']).map(x => `<p>${x}</p>`).join('');

/* Túi mua hàng: GiGi cầm khi mời vào shop, đổi sang thùng hàng khi mời đi nhập */
const G_BAG = '<g class="g-bag"><path class="bg-h" d="M-18 3v-5q0-5 5-5t5 5v5"/><rect x="-26" y="2" width="26" height="27" rx="2.500"/><text x="-13" y="20" text-anchor="middle">GG</text></g>';

/* Hai lối vào: nhập hàng Trung Quốc và shop. Chỉ có ở Việt Nam, vì bên Úc không có dịch vụ nhập hàng */
function gate() {
  const g = document.createElement('div'), rest = ['#header', '#main', '#footer', '#ride', '#chat-b', '.skip'].map($).filter(Boolean); g.id = 'gate';
  g.setAttribute('role', 'dialog'); g.tabIndex = -1; g.setAttribute('aria-modal', 'true'); g.setAttribute('aria-labelledby', 'gt-q');
  const words = t => t.split(' ').map((w, i) => `<i style="--i:${i}">${w}</i>`).join(' '), pts = l => `<span class="gt-l">${l.map((x, i) => `<span style="--i:${i}">${icon('check')}<span>${x}</span></span>`).join('')}</span>`;
  g.innerHTML = `<button class="gt gt-s" data-act="gate" data-v="shop"><span class="gt-p" aria-hidden="true">${['den-cat-chay', 'chau-cay-robot', 'den-tulip'].map(byId).filter(Boolean).map((p, i) => `<img src="${nho(p.imgs[0])}" width="800" height="800" alt="" style="--i:${i}">`).join('')}</span><span class="gt-t"><strong>${L('Vào shop GG\u00a0Shang', 'Shop at GG\u00a0Shang')}</strong><span>${L(`${PRODUCTS.length} món đồ hay cho nhà mình, mua một cái cũng giao.`, `${PRODUCTS.length} good things for your home. Buy just one if you like.`)}</span>${pts(L([`Giao tận nhà ${CONFIG.days} ngày`, 'Nhận hàng rồi mới trả tiền', 'Hàng lỗi được đổi trong 7 ngày'], [`At your door in ${CONFIG.days} days`, 'Pay when it arrives', 'Faulty items swapped within 7 days']))}<em>${L('Vào shop', 'Enter the shop')}${icon('right')}</em></span></button>
  <button class="gt gt-i" data-act="gate" data-v="nhap"><span class="gt-road" aria-hidden="true"><i></i><b>${TRUCK}</b></span><span class="gt-t"><strong>${L('Nhập hàng Trung Quốc', 'Import from China')}</strong><span>${L('Cô chú gửi link 1688, Taobao. Phần còn lại để shop lo.', 'Send a 1688 or Taobao link. We handle the rest.')}</span>${pts(L(['<b>Hỗ trợ vận chuyển hàng số lượng lớn</b>', 'Mua hộ, đếm hàng, chụp ảnh tại kho', 'Lo thủ tục hải quan, giao tận nơi'], ['<b>Large shipments welcome</b>', 'We buy, count and photograph your goods', 'Customs handled, delivered to you']))}<em>${L('Đi nhập hàng', 'Start importing')}${icon('right')}</em></span></button>
  <div class="gt-g"><div class="gt-c"><p class="gt-m" id="gt-q">${words(L('Sứ mệnh của GiGi: đem hàng cao cấp giá xưởng đến tận tay cô chú', 'GiGi has one mission: premium goods at factory prices, right to your hands'))}</p><div class="gt-n">${GIGI_STORY()}</div><div class="gt-h"><p class="h-s">${L('Cần mua đồ dùng liền? Bấm <b>Vào shop</b> nha.', 'Want it for your home? Tap <b>Enter the shop</b>.')}</p><p class="h-i">${L('Có link hàng Trung Quốc? Bấm <b>Đi nhập hàng</b> nha.', 'Got a link from China? Tap <b>Start importing</b>.')}</p></div></div>${gigiPic('look', '', 2).replace('<g class="g-bx">', G_BAG + '<g class="g-bx">')}</div>`;
  document.body.append(g); document.documentElement.classList.add('gated'); rest.forEach(e => { e.inert = true; }); motion();
  const face = g.querySelector('.gigi'), at = e => { const b = e.target.closest?.('.gt'), v = b ? b.dataset.v : ''; if (g.dataset.at === v) return; g.dataset.at = v; if (v && ready) { tip(v); tour(7000, 2); } };
  // GiGi thay phiên chỉ từng lối cho khách biết bấm đâu; khách rê vào lối nào thì GiGi chỉ lối đó
  let ready = false, T = 0; const tip = v => { g.dataset.tip = v; face.dataset.mood = 'look'; }, tour = (wait, n) => { clearTimeout(T); if (n && !still.matches) T = setTimeout(() => { if (!g.dataset.at) tip(g.dataset.tip === 'shop' ? 'nhap' : 'shop'); tour(3600, n - 1); }, wait); };
  g.start = () => { g.classList.add('open'); if (still.matches) { ready = true; return; } const mood = (m, t) => setTimeout(() => { if (!g.dataset.go && !g.dataset.tip) face.dataset.mood = m; }, t); mood('sleep', 1900); mood('look', 2600); mood('happy', 3300); setTimeout(() => { ready = true; g.classList.add('tell'); tip(g.dataset.at || 'shop'); tour(3600, 8); }, 4000); };
  face.addEventListener('click', () => { face.dataset.mood = 'wink'; face.querySelector('.bot-i').animate([{ transform: 'none' }, { transform: 'scale(1.1,.86)', offset: .2 }, { transform: 'translateY(-46px) rotate(180deg)', offset: .55 }, { transform: 'rotate(360deg) scale(1.1,.88)', offset: .85 }, { transform: 'rotate(360deg)' }], { duration: 850, easing: 'ease-in-out' }); });
  g.addEventListener('pointerover', at); g.addEventListener('focusin', at);
  g.close = v => {
    if (g.dataset.go) return; clearTimeout(T); g.dataset.go = v; face.dataset.mood = 'happy'; if (v === 'nhap') location.hash = '#/nhap-hang';
    rest.forEach(e => { e.inert = e.id === 'ride' ? !e.classList.contains('up') : false; }); document.documentElement.classList.remove('gated');
    setTimeout(() => { g.remove(); motion(); $('#main').focus({ preventScroll: true }); }, still.matches ? 0 : 620);
  };
  addEventListener('hashchange', () => g.close(route().name === 'nhap-hang' ? 'nhap' : 'shop'), { once: true }); // bấm Quay lại hay mở link khác thì màn này tự nhường chỗ
  g.addEventListener('keydown', e => { if ($('#intro')) return; const l = [...g.querySelectorAll('.gt')], i = l.indexOf(document.activeElement); if (e.key === 'Escape') g.close('shop'); else if (e.key === 'Tab' || /^Arrow/.test(e.key)) { e.preventDefault(); (l[(i + 1) % 2]).focus(); } });
  setTimeout(() => { if (g.isConnected && !g.contains(document.activeElement)) g.focus({ preventScroll: true }); }, 60);
  return g;
}
BOTACT.gate = b => $('#gate')?.close(b.dataset.v);
