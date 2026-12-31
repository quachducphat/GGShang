const $ = s => document.querySelector(s);
let toastT;
function toast(html) { const t = $('#toast'); t.innerHTML = html; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 4000); }
function route() { const [path, qs] = (location.hash || window.START || '').replace(/^#\/?/, '').split('?'); const seg = path.split('/').map(s => { try { return decodeURIComponent(s); } catch { return s; } }); return { name: seg[0], args: seg.slice(1).filter(Boolean), q: new URLSearchParams(qs) }; }
const cartN = () => S.cart.filter(l => !l.later).length;

function header() {
  const { name, q } = route();
  const slim = name === 'thanh-toan';
  $('#header').className = slim ? 'slim' : '';
  const here = on => on ? ' aria-current="page"' : '', n = cartN(), w = S.wish.length;
  const tool = (href, ic, label, on, k = '') => `<a class="ib" href="${href}" aria-label="${label}${k ? `, ${k}` : ''}" data-tip="${label}"${here(on)}>${icon(ic)}${k ? `<i>${k}</i>` : ''}</a>`;
  /* Hai khu tách biệt: hàng của shop và nhập hàng Trung Quốc */
  const imp = name === 'nhap-hang', ways = c => AU ? '' : `<nav class="ways ${c}" aria-label="${L('Chọn khu', 'Choose an area')}"><a href="#/"${imp ? '' : ' class="on"'}>${icon('bag')}Shop GG Shang</a><a href="#/nhap-hang"${imp ? ' class="on" aria-current="page"' : ''}>${icon('truck')}${L('Nhập hàng Trung Quốc', 'Import from China')}</a></nav>`;
  const city = S.addr ? esc(S.addr.city) : '', to = city ? L('Giao đến ', 'Deliver to ') + city : L('Chọn địa chỉ giao hàng', 'Set delivery address');
  $('#header').innerHTML = `${slim || imp ? '' : newsHtml()}<div class="bar"><div class="top wrap"><a class="logo" href="#/" aria-label="GIGI SHANG, ${L('trang chủ', 'home')}">${logoFull('#fff')}</a>
  ${slim ? `<span class="grow"></span><a href="#/gio-hang">${L('Quay lại giỏ hàng', 'Back to cart')}</a>` : `<nav class="nav" aria-label="${L('Danh mục', 'Menu')}"><button class="nav-m" data-act="menu" data-k="menu" aria-label="${L('Danh mục sản phẩm', 'All categories')}">${icon('menu')}<span>${L('Danh mục', 'Menu')}</span></button>${AU ? `<a class="w2" href="#/gioi-thieu"${here(name === 'gioi-thieu')}>${L('Giới thiệu', 'About')}</a>` : ''}</nav>${ways('ways-d')}
  <form class="search" id="find" data-form="search" role="search"><input name="q" type="search" autocomplete="off" placeholder="${L('Tìm sản phẩm', 'Search products')}" aria-label="${L('Tìm sản phẩm', 'Search products')}" value="${name === 'tim' ? esc(q.get('q')) : ''}" role="combobox" aria-expanded="false" aria-controls="sug"><button aria-label="${L('Tìm', 'Search')}">${icon('search')}</button><ul id="sug" role="listbox" hidden></ul></form>
  <div class="tools"><button class="ib find" data-act="find" aria-label="${L('Mở ô tìm kiếm', 'Open search')}" aria-expanded="false" aria-controls="find">${icon('search')}</button><button class="mk" data-act="market" data-k="mk" data-tip="${L('Tiếng Việt', 'English')}, ${AU ? 'AUD' : 'VND'}" aria-label="${L('Đổi quốc gia, tiền tệ và ngôn ngữ. Đang chọn: ', 'Change country, currency and language. Now: ')}${AU ? 'Australia, AUD' : 'Việt Nam, VND'}, ${L('Tiếng Việt', 'English')}"><b>${LG.toUpperCase()}</b><span>${AU ? 'A$' : '₫'}</span></button><button class="ib m-hide${city ? ' set' : ''}" data-act="addr" data-k="addr" data-tip="${to}" aria-label="${to}">${icon('pin')}</button>${tool('#/yeu-thich', 'heart', L('Yêu thích', 'Wishlist'), name === 'yeu-thich', w).replace('"ib"', '"ib m-hide"')}${tool('#/don-hang', 'box', L('Theo dõi đơn hàng', 'Track orders'), name === 'don-hang').replace('"ib"', '"ib m-hide"')}<a class="ib cart" href="#/gio-hang" data-tip="${L('Giỏ hàng', 'Cart')}" aria-label="${L('Giỏ hàng', 'Cart')}, ${n} ${L('loại sản phẩm', 'items')}"${here(name === 'gio-hang')}>${icon('cart')}<i>${n}</i></a></div>`}</div></div>${slim ? '' : ways('ways-m')}`;
}
function footer() {
  const col = (t, l) => `<div><h2>${t}</h2>${l.map(([a, b]) => `<a href="${b}">${a}</a>`).join('')}</div>`;
  $('#footer').innerHTML = `<button class="totop" data-act="top">${L('Về đầu trang', 'Back to top')}</button><div class="wrap fcols"><div class="flogo">${logoFull('#fff')}<p>${AU ? L('Chậu cây robot, đèn trang trí và đồ công nghệ, giao tới nhà cô chú ở Úc.', 'Robot planters, mood lighting and home tech, delivered across Australia.') : L('Phụ kiện công nghệ, đèn LED và đồ thông minh cho gia đình. Bán lẻ và nhập sỉ tận gốc.', 'Tech accessories, LED lights and home tech. Retail and bulk import.')}</p><button class="lk mk-l" data-act="market">${AU ? 'Australia, AUD' : 'Việt Nam, VND'}, ${L('Tiếng Việt', 'English')}</button></div>
  ${col(L('Mua sắm', 'Shop'), Object.entries(CATS).map(([k, c]) => [tr(c.name), link('tim', { cat: k })]))}${col(L('Hỗ trợ', 'Help'), [[L('Theo dõi đơn hàng', 'Track an order'), '#/don-hang'], ...Object.entries(POLICY).map(([k, v]) => [v[0], link('chinh-sach/' + k)])])}${col('GIGI SHANG', [[L('Giới thiệu', 'About us'), '#/gioi-thieu'], ...(AU ? [] : [[L('Nhập hàng Trung Quốc', 'Import from China'), '#/nhap-hang']])]).replace(/<\/div>$/, rideOff ? `<button class="lk" data-act="rideon">${L('Gọi GiGi quay lại', 'Bring back GiGi')}</button></div>` : '</div>')}</div>
  <div class="wrap legal"><p>${esc(CONFIG.company)}. ${L('MST', 'Vietnam tax ID')} ${esc(CONFIG.taxId)}. ${esc(CONFIG.address)}. ${esc(CONFIG.hotline)}, ${esc(CONFIG.email)}</p><p>${L('Bản demo: giá, tồn kho và thời gian giao là số tạm, chưa nhận đơn thật.', 'Demo: prices, stock and delivery times are provisional. We are not taking real orders yet.')}</p></div>`;
}
/* Nhớ vị trí cuộn của từng trang để bấm Quay lại thì về đúng chỗ cũ */
let scrollT; history.scrollRestoration = 'manual';
const keepY = () => { try { history.replaceState({ y: scrollY }, ''); } catch { /* trình duyệt giới hạn số lần ghi */ } };
addEventListener('scroll', () => { clearTimeout(scrollT); scrollT = setTimeout(keepY, 120); }, { passive: true });
addEventListener('pagehide', keepY);

let lastHash = null;
function render() {
  const { name, args, q } = route(), key = document.activeElement?.dataset?.k, moved = lastHash !== location.hash;
  const fTop = $('.filters')?.scrollTop;
  const rowPos = moved ? [] : [...document.querySelectorAll('.row,.t5,.sn ul,.look')].map(e => e.scrollLeft);
  if (!['thanh-toan', 'chinh-sach'].includes(name) && S.buy) { S.buy = null; save(); }
  header();
  $('#main').innerHTML = (Object.hasOwn(PAGES, name) ? PAGES[name] : PAGES[404])(args, q);
  const h = $('#main h1'), seo = name === 'sp' && byId(args[0])?.seo; document.title = (seo ? seo[0] + ' | ' : name && h ? h.textContent + ' | ' : '') + 'GIGI SHANG' + (name ? '' : ' | ' + L('Chậu cây robot, đèn cát chảy, đồ công nghệ', 'Robot planters, moving sand lamps, home tech'));
  if (moved) { const sameList = name === 'tim' && lastHash?.startsWith('#/tim') && key; lastHash = location.hash; if (!sameList) { clearTimeout(scrollT); scrollTo(0, history.state?.y || 0); if (!key) $('#main').focus({ preventScroll: true }); } }
  else document.querySelectorAll('.row,.t5,.sn ul,.look').forEach((e, i) => { e.scrollLeft = rowPos[i] || 0; });
  if (moved && name === 'sp') counts($('.buy'));
  titles($('#main')); lightUp(); restOff(); plainForms(); buyBar(); drive(); rideCheck(); motion(); touchShow();
  if (key && fTop && $('.filters')) $('.filters').scrollTop = fTop;
  if (key) document.querySelector(`[data-k="${CSS.escape(key)}"]`)?.focus({ preventScroll: true });
}
function openDlg(html, cls = '') { const d = $('#dlg'); d.className = cls; d.innerHTML = `<button class="x" data-act="close" aria-label="${L('Đóng', 'Close')}">${icon('close')}</button>${html}`; plainForms(); d.showModal(); titles(d, 1); }
const cur = () => ({ id: sel.id, c: sel.c, o: sel.o, mode: sel.mode, qty: sel.qty });
const lineOf = b => S.cart.find(l => lineKey(l) === b.dataset.l);
function added(n, l) { if (n) say(L('Ngon, vào giỏ rồi.', 'Nice, it is in your cart.'), 'happy'); toast(n ? `${L(`Đã thêm ${n} sản phẩm`, `Added ${n} to your cart`)}. <a href="#/gio-hang">${L('Xem giỏ hàng', 'View cart')}</a>${shipBar(totals(S.cart.filter(x => !x.later)).le)}` : L('Giỏ hàng đã có hết số lượng còn trong kho.', 'Your cart already has all we have in stock.')); }
function setSelQty(v) { const p = byId(sel.id); sel.qty = sel.mode === 'si' ? clampQty(cur(), v) : Math.max(1, Math.min(p.stock, Math.floor(+v) || 1)); }

/* Báo lỗi ngay dưới ô nhập, thay cho hộp báo của trình duyệt */
const plainForms = () => document.querySelectorAll('form').forEach(f => { f.noValidate = true; });
const normPhone = v => { const n = v.replace(/[\s.()-]/g, '').replace(AU ? /^\+?61(?=\d{9}$)/ : /^\+?84(?=\d{9}$)/, '0'); return n; };
function errText(el) {
  const v = el.validity, name = el.closest('label')?.firstChild?.textContent.trim().replace(/^./, c => c.toLowerCase());
  if (v.valueMissing) return el.type === 'checkbox' ? L('Cô chú cần đánh dấu đồng ý để đặt hàng.', 'Please tick the box to place your order.') : `${el.tagName === 'SELECT' ? L('Chọn', 'Choose your') : L('Nhập', 'Enter your')} ${name}.`;
  if (v.patternMismatch) return el.name === 'zip' ? L('Mã bưu chính Úc gồm 4 số. Ví dụ: 2000.', 'Australian postcodes have 4 digits, such as 2000.') : AU ? L('Số điện thoại Úc gồm 10 số, bắt đầu bằng 0. Ví dụ: 0412 345 678.', 'Use a 10-digit Australian number, such as 0412 345 678.') : L('Số điện thoại gồm 10 số, bắt đầu bằng 0. Ví dụ: 0912345678.', 'Use a 10-digit Vietnamese number starting with 0, such as 0912345678.');
  if (el.minLength > 0 && el.value.trim().length < el.minLength) return L(`Viết ít nhất ${el.minLength} ký tự.`, `Write at least ${el.minLength} characters.`);
  if (v.rangeUnderflow) return L(`Nhập số từ ${el.min} trở lên.`, `Enter ${el.min} or more.`);
  return v.valid ? '' : L('Giá trị chưa đúng, cô chú kiểm tra lại giúp con.', 'Please check this value.');
}
let errN = 0;
function setErr(el, msg) {
  let e = document.getElementById(el.getAttribute('aria-describedby'));
  if (!msg) { e?.remove(); el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby'); return; }
  if (!e) { e = document.createElement('span'); e.className = 'err'; e.id = 'err' + ++errN; el.closest('label').append(e); el.setAttribute('aria-describedby', e.id); }
  e.textContent = msg; el.setAttribute('aria-invalid', 'true');
}
const checkEl = el => { if (el.type === 'tel') el.value = normPhone(el.value); if (el.required && el.type !== 'checkbox' && el.tagName !== 'SELECT' && !el.value.trim()) el.value = ''; const m = errText(el); setErr(el, m); return !m; };
const checkForm = f => { const bad = [...f.elements].filter(el => el.willValidate && el.name !== undefined && el.tagName !== 'BUTTON' && !checkEl(el)); bad[0]?.focus(); return !bad.length; };
const CHECKED = ['addr', 'coaddr', 'review', 'quote', 'place'];

/* Thanh mua hàng ở đáy màn hình điện thoại, ẩn khi khung mua đang hiện */
let barOn = false, barIO;
function buyBar() {
  barIO?.disconnect(); const m = $('.mbar'), box = $('.buy .btn'); if (!m || !box || !('IntersectionObserver' in window)) return;
  m.classList.toggle('on', barOn); m.inert = !barOn;
  barIO = new IntersectionObserver(([e]) => { barOn = !e.isIntersecting; if (barOn && phone.matches && !hasCode() && !told.has('bar')) setTimeout(() => { if (barOn && ride?.classList.contains('up')) { told.add('bar'); say(L(`Nhớ lấy mã ${CODE}, bớt được chút đó.`, `Grab code ${CODE} first, it saves you a bit.`), 'wink'); } }, 900); m.classList.toggle('on', barOn); m.inert = !barOn; }); barIO.observe(box);
}

/* Chuyển động: ảnh bay vào giỏ, đèn sáng khi cuộn tới. Tắt hết nếu máy khách chọn giảm chuyển động. */
const still = matchMedia('(prefers-reduced-motion: reduce)');
const photoOf = b => {
  const box = b.closest('.card,.t5-i,.pk-i,.combo') || $('.pd .big') || $('.t5-i');
  const img = box && box.querySelector('img,svg'); return img && { node: img.cloneNode(true), r: img.getBoundingClientRect() };
};
function fly(from) {
  if (!from || still.matches) return;
  const cart = $('.cart').getBoundingClientRect(), seen = cart.bottom > 0, to = seen ? cart : $('#toast').getBoundingClientRect();
  const { node, r } = from, x = to.left + (seen ? 16 : to.width / 2) - r.left - r.width / 2, y = to.top + to.height / 2 - r.top - r.height / 2;
  node.setAttribute('class', 'fly'); node.removeAttribute('loading'); node.alt = ''; Object.assign(node.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' }); document.body.append(node);
  node.animate([{ transform: 'none', opacity: .95 }, { transform: `translate(${x}px,${y}px) scale(${28 / r.width})`, opacity: .5 }], { duration: 620, easing: 'cubic-bezier(.5,0,.2,1)' }).onfinish = () => {
    node.remove(); if (seen) $('.cart i')?.animate([{ scale: 1 }, { scale: 1.45 }, { scale: 1 }], { duration: 280, easing: 'ease-out' });
  };
}
/* Thẻ hàng, đèn Tết, dải vừa xem: cuộn tới thì mới chạy, mỗi thứ một lần */
const litOnce = new Set();
const viewIO = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { viewIO.unobserve(e.target); e.target.classList.add('in'); if (e.target.matches('.card,.duo')) counts(e.target); const k = e.target.dataset.v1; if (k) litOnce.add(k); } }), { threshold: .12 }) : null;
function lightUp() {
  viewIO?.disconnect();
  [['.tet', 'tet'], ['.sn', 'sn'], ['.duo', 'duo'], ['.look', 'look'], ['.card', '']].forEach(([s, k]) => document.querySelectorAll(s).forEach(e => { if (k) e.dataset.v1 = k; if (k && litOnce.has(k)) e.classList.add('in', 'was'); else if (!viewIO || still.matches) e.classList.add('in'); else viewIO.observe(e); }));
}
setTimeout(() => document.documentElement.classList.add('ran'), 5000); // vẽ lại trang thì không chạy lại màn bật đèn

/* Xe tải chạy theo vị trí cuộn */
const phone = matchMedia('(max-width: 860px)');
let driving = 0;
function drive() {
  driving = 0; const r = $('.route'); if (!r) return;
  const b = r.getBoundingClientRect(), v = innerHeight, li = [...r.querySelectorAll('li')];
  const p = still.matches ? 1 : Math.min(1, Math.max(0, phone.matches ? (v * .6 - b.top) / b.height : (v * .85 - b.top) / (v * .5)));
  if (r.dataset.p === p.toFixed(4)) return; r.dataset.p = p.toFixed(4); r.style.setProperty('--p', p.toFixed(4));
  li.forEach(e => e.classList.toggle('on', p > 0 && p >= (phone.matches ? e.offsetTop / b.height : e.offsetLeft / b.width) - .01));
}
let routeSeen = false, routeIO = null;
const askDrive = () => { if (routeSeen) driving ||= requestAnimationFrame(drive); };
/* Phần nào ra khỏi màn hình thì hình động ở phần đó nghỉ, máy chỉ lo phần khách đang xem */
const restIO = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('zz', !e.isIntersecting)), { rootMargin: '-70px 0px 0px' }) : null; // bớt 70px vì thanh đầu trang che chỗ đó
function restOff() {
  restIO?.disconnect(); if (restIO) document.querySelectorAll('#main>*,#main .end>*,#main .grid .card,#footer').forEach(e => restIO.observe(e));
  routeIO?.disconnect(); const r = $('.route'); routeSeen = !!r && !('IntersectionObserver' in window); if (r && 'IntersectionObserver' in window) { routeIO = new IntersectionObserver(([e]) => { routeSeen = e.isIntersecting; drive(); }, { rootMargin: '60px 0px' }); routeIO.observe(r); }
}
addEventListener('scroll', askDrive, { passive: true }); addEventListener('resize', askDrive);

const mouse = matchMedia('(hover: hover) and (min-width: 861px)');
/* Rê chuột vào ảnh trong thẻ hàng: các ảnh khác của món đó hiện lần lượt, rời ra thì về lại ảnh đầu.
   Chuột dừng lại một chút mới chạy, lướt ngang thì thôi. Tới lượt ảnh nào mới tải ảnh đó. */
let turn = null;
function turnEnd() {
  if (!turn) return; const { box, t } = turn; turn = null; clearTimeout(t); box.querySelector('.tn')?.remove();
  box.querySelectorAll('.alt').forEach(im => { im.animate({ opacity: 0 }, { duration: 220, easing: 'ease-out', fill: 'forwards' }).onfinish = () => im.remove(); });
}
function turnGo(box) {
  const l = byId(box.closest('.card').querySelector('.wish').dataset.id).imgs; if (l.length < 2) return;
  const me = turn = { box, t: 0 }, on = () => turn === me && box.isConnected;
  const wait = (i, ms) => {
    const im = new Image(640, 640); im.alt = ''; im.className = 'alt'; im.src = nho(l[i]);
    me.t = setTimeout(() => im.decode().catch(() => { im.src = l[i]; return im.decode(); }).then(() => show(i, im), () => { if (on()) wait((i + 1) % l.length, 1300); }), ms);
  };
  const show = (i, im) => {
    if (!on()) return; const old = [...box.querySelectorAll('.alt')], bar = box.querySelector('.tn') || box.appendChild(Object.assign(document.createElement('span'), { className: 'tn', innerHTML: '<i></i>'.repeat(l.length) }));
    box.append(im); im.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 380, easing: 'ease-in-out' }).onfinish = () => old.forEach(x => x.remove());
    [...bar.children].forEach((x, k) => x.classList.toggle('on', k === i)); wait((i + 1) % l.length, 1300);
  };
  me.t = setTimeout(() => { if (on()) wait(1, 140); }, 200);
}
document.addEventListener('pointerover', e => {
  const a = e.pointerType === 'mouse' && mouse.matches && !still.matches && e.target.closest?.('.card>a:first-child,.card>.wish'), box = a ? a.parentNode.querySelector('.shot.photo') : null;
  if (box !== (turn?.box || null)) { turnEnd(); if (box) turnGo(box); }
});
document.documentElement.addEventListener('pointerleave', turnEnd);
addEventListener('error', e => { const m = e.target.tagName === 'IMG' && e.target.getAttribute('src')?.match(/^(.*sp\/)nho\/(.+)\.webp$/); if (m) e.target.src = m[1] + m[2] + '.jpg'; }, true);
/* Điện thoại không có rê chuột nên trang tự diễn theo tay vuốt:
   đèn sáng khi vuốt tới, thẻ giữa màn hình thì nút mua đỏ lên, ảnh sản phẩm vuốt ngang được */
let showIO = [];
function touchShow() {
  showIO.forEach(o => o.disconnect()); showIO = []; if (!phone.matches || !('IntersectionObserver' in window)) return;
  const watch = (els, opt, fn) => { if (!els.length) return; const o = new IntersectionObserver(l => l.forEach(fn), opt); els.forEach(e => o.observe(e)); showIO.push(o); };
  // Tấm nào gần mép trái nhất (chỗ vuốt dừng lại) thì tấm đó sáng; đo lại theo từng lần vuốt nên không bao giờ sáng nhầm tấm
  const deck = (s, on) => { const b = $(s); if (!b) return; const l = [...b.children], dots = b.nextElementSibling; let at = -1, raf = 0;
    const pick = () => { raf = 0; if (!phone.matches || !b.isConnected) return; const end = b.scrollLeft + b.clientWidth >= b.scrollWidth - 4, x = b.scrollLeft + l[0].offsetLeft, i = end ? l.length - 1 : l.reduce((m, e, k) => Math.abs(e.offsetLeft - x) < Math.abs(l[m].offsetLeft - x) ? k : m, 0); if (i === at) return; at = i; on(i, l); if (dots?.matches('.pips')) [...dots.children].forEach((d, k) => d.classList.toggle('on', k === i)); };
    b.addEventListener('scroll', () => { raf ||= requestAnimationFrame(pick); }, { passive: true }); pick(); };
  deck('.t5', (i, l) => { openTet(i); l.forEach((e, k) => e.classList.toggle('on', k === i)); }); deck('.look', (i, l) => l.forEach((e, j) => e.classList.toggle('act', j === i)));
  if (!still.matches) watch(document.querySelectorAll('.card'), { rootMargin: '-34% 0px -30%', threshold: 0 }, e => { const c = e.target, r = e.boundingClientRect; if (e.isIntersecting && r.left > -r.width * .3 && r.right < innerWidth + r.width * .3) c.classList.add('live'); else c.classList.remove('live'); });
}
let sw = null;
document.addEventListener('touchstart', e => { const g = e.target.closest?.('.gal .big'); sw = g && e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
document.addEventListener('touchend', e => {
  if (!sw) return; const x = e.changedTouches[0].clientX - sw[0], y = e.changedTouches[0].clientY - sw[1]; sw = null; if (Math.abs(x) < 40 || Math.abs(y) > Math.abs(x)) return;
  const n = document.querySelectorAll('.thumbs button').length, d = x < 0 ? 1 : -1; sel.view = (sel.view + d + n) % n; render();
  const t = document.querySelectorAll('.thumbs button')[sel.view]; t.parentNode.scrollTo({ left: t.offsetLeft - t.parentNode.clientWidth / 2 + 32, behavior: still.matches ? 'auto' : 'smooth' });
  if (!still.matches) $('.gal .big img').animate([{ transform: `translateX(${d * 60}%)`, opacity: .2 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)' });
}, { passive: true });

/* Hiệu ứng nút riêng cho điện thoại: gợn sáng chỗ ngón tay, nút đổi thành dấu tích, rung nhẹ */
document.addEventListener('pointerdown', e => {
  const b = e.target.closest('.btn'); if (!b || !phone.matches || still.matches || e.pointerType === 'mouse') return;
  const r = b.getBoundingClientRect(), s = document.createElement('span'), d = Math.max(r.width, r.height) * 2;
  s.className = 'rip'; Object.assign(s.style, { width: d + 'px', height: d + 'px', left: e.clientX - r.left - d / 2 + 'px', top: e.clientY - r.top - d / 2 + 'px' });
  b.append(s); setTimeout(() => s.remove(), 600);
});
function doneBtn(old) {
  if (!phone.matches) return;
  if (!still.matches) navigator.vibrate?.(12);
  const b = old.dataset.k ? document.querySelector(`[data-k="${CSS.escape(old.dataset.k)}"]`) : $(old.closest('.mbar') ? '.mbar .btn' : `.buy [data-act="${old.dataset.act}"]`); if (!b) return;
  const html = b.innerHTML; b.style.minWidth = b.offsetWidth + 'px'; b.classList.add('done'); b.innerHTML = icon('check') + `<span>${L('Đã thêm', 'Added')}</span>`;
  setTimeout(() => { b.classList.remove('done'); b.innerHTML = html; b.style.minWidth = ''; }, 1400);
}

/* Đổi quốc gia hoặc ngôn ngữ. Sang nước mới thì chép giỏ hàng qua nếu bên đó đang trống, giá tự tính lại theo tiền nước đó */
const goMarket = (mk, lg) => {
  if (mk !== MK) { const k = mk === 'au' ? 'gigishang.au.v1' : 'gigishang.v1'; try { const o = JSON.parse(localStorage.getItem(k)) || {}; if (!o.cart?.length) { o.cart = S.cart.filter(l => l.mode === 'le' && EN[l.id]); localStorage.setItem(k, JSON.stringify(o)); } } catch { /* chế độ riêng tư */ } }
  try { localStorage.setItem('gigishang.khu', JSON.stringify({ mk, lg })); } catch { return; }
  location.reload();
};
let undoCart = null;
/* Thẻ nội dung ở trang sản phẩm: bấm hoặc dùng phím mũi tên */
function openTab(k) { pdTab = k; document.querySelectorAll('.tab-l button').forEach(b => { const on = b.dataset.v === k; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; $('#tp-' + b.dataset.v).hidden = !on; }); }
document.addEventListener('keydown', e => {
  const b = e.target.closest?.('.tab-l button'); if (!b || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return; e.preventDefault();
  const l = [...b.parentNode.children], n = l[(l.indexOf(b) + (e.key === 'ArrowRight' ? 1 : -1) + l.length) % l.length]; openTab(n.dataset.v); n.focus();
});
/* Đèn Tết: rê chuột hoặc bấm tới tấm nào thì tấm đó mở.
   Vị trí mới đặt xong ngay một lần, rồi các lớp ảnh trượt từ chỗ cũ sang chỗ mới. Trượt thì card đồ họa lo, không phải tính lại bố cục từng khung hình.
   Đổi ý giữa chừng thì tất cả cùng trượt tiếp từ chỗ đang đứng, khe giữa các tấm luôn đều nhau. */
let tetRun = [], tetT = 0, tetGo = -1;
function openTet(i) {
  if (i === tetAt) return; tetAt = i;
  const box = $('.t5'), l = [...box.children], m = phone.matches || still.matches ? [] : l.flatMap(e => [e, e.querySelector('.t5-w'), e.querySelector('.t5-w img')]);
  const spots = () => { const x = m.map(e => e.getBoundingClientRect().left); return x.map((v, k) => k % 3 ? v - x[k - 1] : v); }, from = spots();
  tetRun.forEach(a => a.cancel()); box.style.setProperty('--a', i);
  l.forEach((e, j) => { e.classList.toggle('on', j === i); e.querySelector('.t5-o').setAttribute('aria-expanded', String(j === i)); });
  const to = spots();
  tetRun = m.flatMap((e, k) => Math.abs(from[k] - to[k]) > .5 ? e.animate([{ transform: `translateX(${from[k] - to[k]}px)` }, { transform: 'none' }], { duration: 660, easing: 'cubic-bezier(.45,.05,.15,1)' }) : []);
}
/* Chỉ mở khi khách thật sự đưa chuột tới, lướt trang ngang qua thì không mở */
document.addEventListener('pointermove', e => {
  const c = e.pointerType === 'mouse' && mouse.matches && e.target.closest?.('.t5-i:not(.on)'), i = c ? [...c.parentNode.children].indexOf(c) : -1;
  if (i === tetGo) return; tetGo = i; clearTimeout(tetT); if (c) tetT = setTimeout(() => { tetGo = -1; openTet(i); }, 120);
}, { passive: true });
const ACT = {
  skip: () => { $('#main').focus(); $('#main').scrollIntoView(); },
  top: () => scrollTo({ top: 0, behavior: 'smooth' }), close: () => $('#dlg').close(),
  menu: () => openDlg(`<h2>${L('Danh mục sản phẩm', 'Shop by category')}</h2><a class="btn dr-all" href="#/tim">${L('Tất cả sản phẩm', 'All products')}</a><div class="dr-t">${[tetOn() && [tetLink(), L('Đèn Tết', 'Tết lights'), byId(TET.main[0]).imgs[0]], ...KEYS.map(([id, t]) => [purl(byId(id)), t, byId(id).imgs[0]])].filter(Boolean).map(([h, t, im], i) => `<a href="${h}" style="--i:${i}"><img src="${im}" width="800" height="800" alt=""><b>${t}</b></a>`).join('')}</div>${Object.entries(CATS).map(([k, c]) => { const l = PRODUCTS.filter(p => p.cat === k), im = byId(catPic[k]?.[0]) || l[0]; return l.length ? `<section class="dr-c"><h3><a href="${link('tim', { cat: k })}"><img src="${nho(im.imgs[0])}" width="160" height="160" alt=""><span>${tr(c.name)}<small>${l.length} ${L('món', l.length > 1 ? 'items' : 'item')}</small></span>${icon('right')}</a></h3><ul>${c.subs.filter(s => l.some(p => p.sub === s)).map(s => `<li><a href="${link('tim', { cat: k, sub: s })}">${tr(s)}</a></li>`).join('')}</ul></section>` : ''; }).join('')}${AU ? '' : `<a class="dr-i" href="#/nhap-hang">${icon('truck')}<span><b>${L('Nhập hàng Trung Quốc', 'Import from China')}</b><small>${L('Dịch vụ riêng, gửi link là có báo giá', 'A separate service, by quote')}</small></span></a>`}<h3>${L('Của cô chú', 'Your account')}</h3><a href="#/yeu-thich">${L('Yêu thích', 'Wishlist')}</a><a href="#/don-hang">${L('Theo dõi đơn hàng', 'Track orders')}</a><button class="lk" data-act="addr">${L('Địa chỉ giao hàng', 'Delivery address')}</button><a href="#/gioi-thieu">${L('Giới thiệu', 'About us')}</a>${gigiPic('wink', 'dr-g')}`, 'drawer'),
  find: b => { const on = $('.bar').classList.toggle('seek'); b.setAttribute('aria-expanded', on); if (on) $('.search input').focus(); },
  market: () => openDlg(`<h2>${L('Cô chú mua hàng từ đâu?', 'Where are you shopping from?')}</h2><div class="mk-g">${[['vn', 'Việt Nam', L('Giá đồng, giao toàn quốc', 'Prices in VND'), 'vi'], ['au', 'Australia', L('Giá đô la Úc, giao tới Úc', 'Prices in AUD, shipped to Australia'), 'en']].map(([k, t, d, l]) => `<button data-act="goto" data-mk="${k}" data-lg="${k === MK ? LG : l}" aria-pressed="${k === MK}"><span class="mk-f ${k}" aria-hidden="true">${k.toUpperCase()}</span><b>${t}</b><small>${d}</small></button>`).join('')}</div><h3>${L('Ngôn ngữ', 'Language')}</h3><div class="chips">${[['vi', 'Tiếng Việt'], ['en', 'English']].map(([l, t]) => `<button data-act="goto" data-mk="${MK}" data-lg="${l}" aria-pressed="${l === LG}" lang="${l}">${t}</button>`).join('')}</div>`, 'mk-d'),
  goto: b => b.dataset.mk === MK && b.dataset.lg === LG ? $('#dlg').close() : goMarket(b.dataset.mk, b.dataset.lg),
  addr: () => openDlg(`<h2>${L('Địa chỉ giao hàng', 'Delivery address')}</h2><form class="form" data-form="addr">${addrFields()}<button class="btn">${L('Lưu địa chỉ', 'Save address')}</button></form>`),
  wish: b => { const id = b.dataset.id, on = S.wish.includes(id); S.wish = on ? S.wish.filter(x => x !== id) : [id, ...S.wish]; save(); render(); if (!on) say(L('Con giữ món này cho cô chú.', 'I will keep this one for you.'), 'wink'); if (!on) document.querySelector(`[data-k="${CSS.escape(b.dataset.k)}"]`)?.classList.add('pop'); toast(on ? L('Đã bỏ khỏi yêu thích', 'Removed from wishlist') : L('Đã lưu. <a href="#/yeu-thich">Xem danh sách</a>', 'Saved. <a href="#/yeu-thich">View wishlist</a>')); },
  quick: b => { const p = byId(b.dataset.id); if (p.opt) { location.hash = link('sp/' + p.id); return; } const f = photoOf(b), n = addCart({ id: p.id, c: p.colors[0], o: '', mode: 'le', qty: 1 }); render(); added(n); if (n) { fly(f); doneBtn(b); } },
  view: b => { sel.view = +b.dataset.i; render(); }, color: b => { sel.c = b.dataset.v; sel.view = byId(sel.id).cimg?.[sel.c] ?? sel.view; render(); }, opt: b => { sel.o = b.dataset.v; render(); },
  mode: b => { if (sel.mode === b.dataset.v) return; sel.mode = b.dataset.v; sel.qty = sel.mode === 'si' ? byId(sel.id).moq : 1; render(); },
  pq: b => { setSelQty(sel.qty + +b.dataset.d * (sel.mode === 'si' ? 10 : 1)); render(); },
  add: b => { const f = photoOf(b), n = addCart(cur()); render(); added(n); if (n) { fly(f); doneBtn(b); } },
  quickbuy: b => { const p = byId(b.dataset.id); if (p.opt) { location.hash = link('sp/' + p.id); return; } autoCode(); S.buy = { id: p.id, c: p.colors[0], o: '', mode: 'le', qty: 1 }; save(); location.hash = link('thanh-toan/1'); },
  buynow: () => { if (cur().mode === 'le') autoCode(); S.buy = cur(); save(); location.hash = link('thanh-toan/1'); },
  combo: b => { const f = photoOf(b), m = byId(b.dataset.id); const n = addCart({ ...cur(), mode: 'le', qty: 1 }) + addCart({ id: m.id, c: m.colors[0], o: '', mode: 'le', qty: 1 }); render(); added(n); if (n) { fly(f); doneBtn(b); } },
  jump: b => { const to = b.dataset.to; if (to === 'danh-gia') openTab(to); document.getElementById(to === 'danh-gia' ? 'chi-tiet' : to).scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth' }); },
  tab: b => openTab(b.dataset.v), tetopen: b => openTet(+b.dataset.i),
  shelf: b => { shelf = b.dataset.v; document.querySelectorAll('.shop .chips button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); const r = $('#shelf'); r.innerHTML = shelfRow(); r.scrollLeft = 0; r.classList.remove('in'); r.offsetWidth; r.classList.add('in'); $('#shelf-a').href = link('tim', shelf ? { nc: shelf } : null); lightUp(); },
  slide: b => { const r = $('#shelf'); r.scrollBy({ left: +b.dataset.d * r.clientWidth * .8, behavior: still.matches ? 'auto' : 'smooth' }); },
  unseen: () => { S.seen = []; save(); render(); toast(L('Đã xóa lịch sử xem', 'History cleared')); },
  cq: b => { const l = lineOf(b); l.qty = clampQty(l, l.qty + +b.dataset.d * (l.mode === 'si' ? 10 : 1)) || l.qty; save(); render(); },
  del: b => { const l = lineOf(b); undoCart = S.cart; S.cart = S.cart.filter(x => x !== l); save(); render(); toast(L('Đã xóa khỏi giỏ hàng. <button class="lk" data-act="undo">Hoàn tác</button>', 'Removed from cart. <button class="lk" data-act="undo">Undo</button>')); },
  undo: () => { if (!undoCart) return; S.cart = undoCart; undoCart = null; save(); render(); toast(L('Đã đưa lại vào giỏ hàng', 'Back in your cart')); },
  later: b => { const l = lineOf(b); if (l.later) { const q = clampQty(l, l.qty); if (!q) return toast(L('Giỏ hàng đã có hết số lượng còn trong kho.', 'Your cart already has all we have in stock.')); l.qty = q; } l.later = !l.later; save(); render(); },
  cartco: () => { S.buy = null; save(); location.hash = link('thanh-toan/1'); },
  adv: b => { const o = S.orders.find(x => x.code === b.dataset.code), m = b.dataset.m; o.prog[m] = Math.min(FLOW[m].length - 1, o.prog[m] + 1); save(); render(); },
  cancel: b => openDlg(`<h2>${L('Hủy đơn', 'Cancel order')} ${esc(b.dataset.code)}?</h2><p>${L('Đơn đã hủy không khôi phục được, nhưng cô chú có thể mua lại.', 'A cancelled order cannot be restored, but you can buy again.')}</p><div class="acts"><button class="btn line" data-act="close">${L('Giữ đơn', 'Keep order')}</button><button class="btn" data-act="cancelok" data-code="${esc(b.dataset.code)}">${L('Hủy đơn', 'Cancel order')}</button></div>`),
  cancelok: b => { const o = S.orders.find(x => x.code === b.dataset.code); if (canCancel(o)) o.cancel = true; save(); $('#dlg').close(); render(); toast(L('Đã hủy đơn', 'Order cancelled')); },
  again: b => { const o = S.orders.find(x => x.code === b.dataset.code); let n = 0; o.lines.forEach(({ id, c, o: op, mode, qty }) => { if (byId(id)) n += addCart({ id, c, o: op, mode, qty }); }); location.hash = '#/gio-hang'; added(n); }
};
Object.assign(ACT, BOTACT);
const FORM = {
  search: (f, d) => { const q = {}; if (d.get('q').trim()) q.q = d.get('q').trim(); if (d.get('cat')) q.cat = d.get('cat'); document.activeElement.blur(); const h = link('tim', q); if (h === location.hash) render(); else location.hash = h; },
  filter: (f, d) => applyFilter(f),
  addr: (f, d) => { S.addr = clean(d); save(); $('#dlg').close(); render(); toast(L('Đã lưu địa chỉ', 'Address saved')); },
  coaddr: (f, d) => { S.addr = clean(d); save(); location.hash = link('thanh-toan/2'); },
  coupon: (f, d) => { const c = d.get('code').trim().toUpperCase(), x = CONFIG.coupons[c], le = totals(coLines()).le; if (c && (!x || !le || le < (x.min || 0))) { S.coupon = ''; save(); render(); const el = $('.cp input'); el.value = c; setErr(el, !x ? L('Mã này không tồn tại. Kiểm tra lại từng ký tự.', 'We can’t find this code. Check each character.') : L('Mã chỉ dùng cho hàng có sẵn', 'This code is for in-stock items') + (x.min ? L(' từ ', ' from ') + money(x.min) : '') + '.'); el.focus(); return; } else { S.coupon = c; toast(c ? L('Đã áp dụng mã', 'Code applied') : L('Đã bỏ mã giảm giá', 'Code removed')); } save(); render(); },
  place: () => { const o = placeOrder(); if (o) location.replace(link('don-hang/' + o.code + '/moi')); },
  review: (f, d) => { const x = clean(d); (S.reviews[sel.id] ||= []).unshift({ name: x.name, stars: +x.stars, text: x.text }); save(); render(); toast(L('Đã đăng đánh giá', 'Review posted')); },
  quote: (f, d) => { S.quotes.unshift({ ...clean(d), code: 'BG' + Date.now().toString(36).slice(-6).toUpperCase() }); save(); render(); toast(L('Đã lưu yêu cầu báo giá', 'Quote request saved')); },
  calc: () => {}
};
const clean = d => Object.fromEntries([...d].map(([k, v]) => [k, v.trim()]));
function applyFilter(f) {
  const old = route().q, q = new URLSearchParams(); if (old.get('q')) q.set('q', old.get('q')); if (old.get('nc')) q.set('nc', old.get('nc'));
  for (const [k, v] of new FormData(f)) if (v && !(k === 'sub' && (old.get('cat') || '') !== (new FormData(f).get('cat') || ''))) q.append(k, v);
  if (old.get('sort')) q.set('sort', old.get('sort')); fOpen = true; fMore = !!f.querySelector('.f-more')?.open; location.hash = '#/tim?' + q;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (b) { if (b.tagName === 'A') e.preventDefault(); ACT[b.dataset.act](b); }
  else if (e.target.closest('#dlg a') || e.target === $('#dlg')) $('#dlg').close();
  if (!e.target.closest('.search')) hideSug();
});
document.addEventListener('submit', e => { e.preventDefault(); const f = e.target; if (CHECKED.includes(f.dataset.form) && !checkForm(f)) return; FORM[f.dataset.form]?.(f, new FormData(f)); });
document.addEventListener('change', e => {
  const t = e.target, k = t.dataset.ch;
  if (k === 'sort') { const q = route().q; q.set('sort', t.value); q.delete('trang'); location.hash = '#/tim?' + q; }
  else if (k === 'pqty') { setSelQty(t.value); render(); }
  else if (k === 'cqty') { const l = lineOf(t); l.qty = clampQty(l, t.value) || l.qty; save(); render(); }
  else if (k === 'co') { S.co[t.name] = t.value; save(); render(); }
  else if (t.form?.dataset.form === 'filter' && t.type !== 'number') applyFilter(t.form);
});
function hideSug() { const s = $('#sug'); if (s) { s.hidden = true; $('.search input').setAttribute('aria-expanded', 'false'); } }
// đang bấm nút thì để nút tự kiểm tra, tránh dòng lỗi hiện ra đẩy nút đi làm khách bấm hụt
let pressing = false;
document.addEventListener('pointerdown', e => { pressing = !!e.target.closest('button,a'); }, true);
document.addEventListener('pointerup', () => { pressing = false; }, true); document.addEventListener('pointercancel', () => { pressing = false; }, true);
document.addEventListener('focusout', e => { const el = e.target; if (!pressing && el.willValidate && CHECKED.includes(el.form?.dataset.form) && el.tagName !== 'BUTTON' && (el.value.trim() && el.type !== 'checkbox')) checkEl(el); });
document.addEventListener('input', e => {
  if (e.target.getAttribute('aria-invalid') && !errText(e.target)) setErr(e.target, '');
  const f = e.target.form;
  if (f?.dataset.live === 'calc') { const v = n => Math.max(0, +f[n].value || 0); $('#calc').innerHTML = calcHtml(v('cny'), Math.floor(v('qty')), v('kg'), v('ship')); }
  if (f?.dataset.form === 'search' && e.target.name === 'q') {
    const v = e.target.value.trim(), l = v ? findProducts(new URLSearchParams({ q: v })).slice(0, 7) : [], s = $('#sug');
    s.innerHTML = l.map((p, i) => `<li role="option" id="s${i}" aria-selected="false"><a tabindex="-1" href="${purl(p)}">${esc(p.name)}<b>${money(cutPrice(p.price))}</b></a></li>`).join(''); s.hidden = !l.length; e.target.setAttribute('aria-expanded', String(!!l.length));
  }
});
document.addEventListener('keydown', e => {
  if (!e.target.matches('.search input')) return;
  const it = [...document.querySelectorAll('#sug li')], i = it.findIndex(x => x.ariaSelected === 'true');
  if (e.key === 'Escape') hideSug();
  if (/^Arrow(Up|Down)$/.test(e.key) && it.length) { e.preventDefault(); const n = (i + (e.key === 'ArrowDown' ? 1 : i < 0 ? 0 : -1) + it.length) % it.length; it.forEach((x, j) => x.setAttribute('aria-selected', String(j === n))); e.target.setAttribute('aria-activedescendant', 's' + n); }
  if (e.key === 'Enter' && i >= 0 && !$('#sug').hidden) { e.preventDefault(); it[i].firstChild.click(); }
});
addEventListener('hashchange', () => { if ($('#dlg').open) $('#dlg').close(); render(); });
document.documentElement.lang = LG === 'en' ? (AU ? 'en-AU' : 'en') : 'vi'; $('.skip').textContent = L('Tới nội dung chính', 'Skip to main content');
footer(); rideInit(); chatInit(); render(); titles($('#footer'), 1); intro();
