const $ = s => document.querySelector(s);
let toastT;
function toast(html) { const t = $('#toast'); t.innerHTML = html; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 4000); }
function route() { const [path, qs] = (location.hash || window.START || '').replace(/^#\/?/, '').split('?'); const seg = path.split('/').map(s => { try { return decodeURIComponent(s); } catch { return s; } }); return { name: seg[0], args: seg.slice(1).filter(Boolean), q: new URLSearchParams(qs) }; }
const cartN = () => S.cart.filter(l => !l.later).length;

function header() {
  const { name, q } = route(), cat = name === 'tim' ? q.get('cat') : '';
  const slim = name === 'thanh-toan';
  $('#header').className = slim ? 'slim' : '';
  $('#header').innerHTML = `${!slim && tetOn() ? `<p class="tet-s"><b>Còn ${tetDays()} ngày tới ${TET.name}.</b> ${tetBy() ? tetBy().replace(' để nhận trước Tết', '<span class="hide-s"> để nhận trước Tết</span>') + '.' : ''}</p>` : ''}<div class="bar"><div class="top wrap"><a class="logo" href="#/" aria-label="GIGI SHANG, trang chủ">${logoFull('#fff')}</a>
  ${slim ? '<span class="grow"></span><a href="#/gio-hang">Quay lại giỏ hàng</a>' : `<button class="hb loc" data-act="addr">${icon('pin')}<span><small>Giao đến</small><b>${S.addr ? esc(S.addr.city) : 'Chọn địa chỉ'}</b></span></button>
  <form class="search" data-form="search" role="search"><select name="cat" aria-label="Ngành hàng"><option value="">Tất cả</option>${Object.entries(CATS).map(([k, c]) => `<option value="${k}" ${cat === k ? 'selected' : ''}>${c.name}</option>`).join('')}</select><input name="q" type="search" autocomplete="off" placeholder="Tìm sản phẩm" aria-label="Tìm sản phẩm" value="${name === 'tim' ? esc(q.get('q')) : ''}" role="combobox" aria-expanded="false" aria-controls="sug"><button aria-label="Tìm">${icon('search')}</button><ul id="sug" role="listbox" hidden></ul></form>
  <a class="hb hide-s" href="#/yeu-thich"><span><small>Danh sách</small><b>Yêu thích</b></span></a><a class="hb hide-s" href="#/don-hang"><span><small>Theo dõi</small><b>Đơn hàng</b></span></a><a class="hb cart" href="#/gio-hang" aria-label="Giỏ hàng, ${cartN()} loại sản phẩm">${icon('cart')}<i>${cartN()}</i><b class="hide-s">Giỏ hàng</b></a>`}</div></div>
  ${slim ? '' : `<nav class="sub" aria-label="Danh mục"><div class="wrap"><button data-act="menu">${icon('menu')}Danh mục</button>${Object.entries(CATS).map(([k, c]) => `<a href="${link('tim', { cat: k })}" ${cat === k ? 'aria-current="page"' : ''}>${c.name}</a>`).join('')}<a class="hot" href="#/nhap-hang" ${name === 'nhap-hang' ? 'aria-current="page"' : ''}>Nhập hàng tận gốc</a><a href="#/gioi-thieu" ${name === 'gioi-thieu' ? 'aria-current="page"' : ''}>Giới thiệu</a><a class="show-s" href="#/don-hang" ${name === 'don-hang' ? 'aria-current="page"' : ''}>Đơn hàng</a></div></nav>`}`;
}
function footer() {
  const col = (t, l) => `<div><h2>${t}</h2>${l.map(([a, b]) => `<a href="${b}">${a}</a>`).join('')}</div>`;
  $('#footer').innerHTML = `<button class="totop" data-act="top">Về đầu trang</button><div class="wrap fcols"><div class="flogo">${logoFull('#fff')}<p>Phụ kiện công nghệ, đèn LED và đồ thông minh cho gia đình. Bán lẻ và nhập sỉ tận gốc.</p></div>
  ${col('Mua sắm', Object.entries(CATS).map(([k, c]) => [c.name, link('tim', { cat: k })]))}${col('Hỗ trợ', [['Theo dõi đơn hàng', '#/don-hang'], ...Object.entries(POLICY).map(([k, v]) => [v[0], link('chinh-sach/' + k)])])}${col('GIGI SHANG', [['Giới thiệu', '#/gioi-thieu'], ['Nhập hàng tận gốc', '#/nhap-hang']])}</div>
  <div class="wrap legal"><p>${esc(CONFIG.company)}. MST ${esc(CONFIG.taxId)}. ${esc(CONFIG.address)}. ${esc(CONFIG.hotline)}, ${esc(CONFIG.email)}</p><p>Bản demo: sản phẩm, giá và đánh giá là dữ liệu mẫu.</p></div>`;
}
/* Nhớ vị trí cuộn của từng trang để bấm Quay lại thì về đúng chỗ cũ */
let scrollT; history.scrollRestoration = 'manual';
const keepY = () => { try { history.replaceState({ y: scrollY }, ''); } catch { /* trình duyệt giới hạn số lần ghi */ } };
addEventListener('scroll', () => { clearTimeout(scrollT); scrollT = setTimeout(keepY, 120); }, { passive: true });
addEventListener('pagehide', keepY);

let lastHash = null;
function render() {
  const { name, args, q } = route(), key = document.activeElement?.dataset?.k, moved = lastHash !== location.hash;
  const rowPos = moved ? [] : [...document.querySelectorAll('.row,.slides')].map(e => e.scrollLeft);
  if (!['thanh-toan', 'chinh-sach'].includes(name) && S.buy) { S.buy = null; save(); }
  header();
  $('#main').innerHTML = (Object.hasOwn(PAGES, name) ? PAGES[name] : PAGES[404])(args, q);
  const h = $('#main h1'), seo = name === 'sp' && byId(args[0])?.seo; document.title = (seo ? seo[0] + ' | ' : name && h ? h.textContent + ' | ' : '') + 'GIGI SHANG';
  if (moved) { const sameList = name === 'tim' && lastHash?.startsWith('#/tim') && key; lastHash = location.hash; if (!sameList) { clearTimeout(scrollT); scrollTo(0, history.state?.y || 0); if (!key) $('#main').focus({ preventScroll: true }); } }
  else document.querySelectorAll('.row,.slides').forEach((e, i) => { e.scrollLeft = rowPos[i] || 0; });
  lightUp(); plainForms(); buyBar(); premium(); drive();
  if (key) document.querySelector(`[data-k="${CSS.escape(key)}"]`)?.focus({ preventScroll: true });
}
function openDlg(html, cls = '') { const d = $('#dlg'); d.className = cls; d.innerHTML = `<button class="x" data-act="close" aria-label="Đóng">${icon('close')}</button>${html}`; plainForms(); d.showModal(); }
const cur = () => ({ id: sel.id, c: sel.c, o: sel.o, mode: sel.mode, qty: sel.qty });
const lineOf = b => S.cart.find(l => lineKey(l) === b.dataset.l);
function added(n, l) { toast(n ? `Đã thêm ${n} sản phẩm. <a href="#/gio-hang">Xem giỏ hàng</a>${shipBar(totals(S.cart.filter(x => !x.later)).le)}` : 'Giỏ hàng đã có hết số lượng còn trong kho.'); }
function setSelQty(v) { const p = byId(sel.id); sel.qty = sel.mode === 'si' ? clampQty(cur(), v) : Math.max(1, Math.min(p.stock, Math.floor(+v) || 1)); }

/* Báo lỗi ngay dưới ô nhập, thay cho hộp báo của trình duyệt */
const plainForms = () => document.querySelectorAll('form').forEach(f => { f.noValidate = true; });
const normPhone = v => { const n = v.replace(/[\s.()-]/g, '').replace(/^\+?84(?=\d{9}$)/, '0'); return n; };
function errText(el) {
  const v = el.validity, name = el.closest('label')?.firstChild?.textContent.trim().replace(/^./, c => c.toLowerCase());
  if (v.valueMissing) return el.type === 'checkbox' ? 'Bạn cần đánh dấu đồng ý để đặt hàng.' : `${el.tagName === 'SELECT' ? 'Chọn' : 'Nhập'} ${name}.`;
  if (v.patternMismatch) return 'Số điện thoại gồm 10 số, bắt đầu bằng 0. Ví dụ: 0912345678.';
  if (el.minLength > 0 && el.value.trim().length < el.minLength) return `Viết ít nhất ${el.minLength} ký tự.`;
  if (v.rangeUnderflow) return `Nhập số từ ${el.min} trở lên.`;
  return v.valid ? '' : 'Giá trị chưa đúng, kiểm tra lại giúp mình.';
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
  barIO = new IntersectionObserver(([e]) => { barOn = !e.isIntersecting; m.classList.toggle('on', barOn); m.inert = !barOn; }); barIO.observe(box);
}

/* Chuyển động: ảnh bay vào giỏ, đèn sáng khi cuộn tới. Tắt hết nếu máy khách chọn giảm chuyển động. */
const still = matchMedia('(prefers-reduced-motion: reduce)');
const photoOf = b => { const img = (b.closest('.card,.tet-i,.combo') || $('.pd .big') || $('.tet-i'))?.querySelector('img,svg'); return img && { node: img.cloneNode(true), r: img.getBoundingClientRect() }; };
function fly(from) {
  if (!from || still.matches) return;
  const cart = $('.cart').getBoundingClientRect(), seen = cart.bottom > 0, to = seen ? cart : $('#toast').getBoundingClientRect();
  const { node, r } = from, x = to.left + (seen ? 16 : to.width / 2) - r.left - r.width / 2, y = to.top + to.height / 2 - r.top - r.height / 2;
  node.setAttribute('class', 'fly'); node.removeAttribute('loading'); node.alt = ''; Object.assign(node.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' }); document.body.append(node);
  node.animate([{ transform: 'none', opacity: .95 }, { transform: `translate(${x}px,${y}px) scale(${28 / r.width})`, opacity: .5 }], { duration: 620, easing: 'cubic-bezier(.5,0,.2,1)' }).onfinish = () => {
    node.remove(); if (seen) $('.cart i')?.animate([{ scale: 1 }, { scale: 1.45 }, { scale: 1 }], { duration: 280, easing: 'ease-out' });
  };
}
function lightUp() {
  const l = document.querySelectorAll('.tet-i:not(.lit)'); if (!l.length) return;
  const on = e => { e.classList.add('lit'); tetLit = true; };
  if (still.matches || !('IntersectionObserver' in window)) return l.forEach(on);
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { on(e.target); io.unobserve(e.target); } }), { threshold: .12 });
  l.forEach(e => io.observe(e));
}
setTimeout(() => document.documentElement.classList.add('ran'), 5000); // vẽ lại trang thì không chạy lại màn bật đèn

/* Xe tải chạy theo vị trí cuộn */
const phone = matchMedia('(max-width: 860px)');
let driving = 0;
function drive() {
  driving = 0; const r = $('.route'); if (!r) return;
  const b = r.getBoundingClientRect(), v = innerHeight, li = [...r.querySelectorAll('li')];
  const p = still.matches ? 1 : Math.min(1, Math.max(0, phone.matches ? (v * .6 - b.top) / b.height : (v * .85 - b.top) / (v * .5)));
  r.style.setProperty('--p', p.toFixed(4));
  li.forEach(e => e.classList.toggle('on', p > 0 && p >= (phone.matches ? e.offsetTop / b.height : e.offsetLeft / b.width) - .01));
}
const askDrive = () => { driving ||= requestAnimationFrame(drive); };
addEventListener('scroll', askDrive, { passive: true }); addEventListener('resize', askDrive);

function premium() {
  const l = document.querySelectorAll('.pre-i'); if (!l.length) return;
  if (still.matches || !('IntersectionObserver' in window)) return l.forEach(e => e.classList.add('act'));
  const io = new IntersectionObserver(es => es.forEach(e => { const on = e.intersectionRatio > .74; if (on || phone.matches) e.target.classList.toggle('act', on); }), { threshold: [.5, .75, .9] });
  l.forEach(e => io.observe(e));
}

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
  const html = b.innerHTML; b.style.minWidth = b.offsetWidth + 'px'; b.classList.add('done'); b.innerHTML = icon('check') + '<span>Đã thêm</span>';
  setTimeout(() => { b.classList.remove('done'); b.innerHTML = html; b.style.minWidth = ''; }, 1400);
}

let undoCart = null;
const ACT = {
  skip: () => { $('#main').focus(); $('#main').scrollIntoView(); },
  top: () => scrollTo({ top: 0, behavior: 'smooth' }), close: () => $('#dlg').close(),
  slide: b => { const s = $('#slides'), n = s.children.length, i = Math.round(s.scrollLeft / s.clientWidth); s.scrollTo({ left: ((i + +b.dataset.d + n) % n) * s.clientWidth, behavior: 'smooth' }); },
  menu: () => openDlg(`<h2>Danh mục</h2>${Object.entries(CATS).map(([k, c]) => `<h3><a href="${link('tim', { cat: k })}">${c.name}</a></h3>${c.subs.map(s => `<a href="${link('tim', { cat: k, sub: s })}">${s}</a>`).join('')}`).join('')}<h3>Dịch vụ</h3><a href="#/nhap-hang">Nhập hàng tận gốc</a><a href="#/yeu-thich">Yêu thích</a><a href="#/don-hang">Đơn hàng</a><a href="#/gioi-thieu">Giới thiệu</a>`, 'drawer'),
  addr: () => openDlg(`<h2>Địa chỉ giao hàng</h2><form class="form" data-form="addr">${addrFields()}<button class="btn">Lưu địa chỉ</button></form>`),
  wish: b => { const id = b.dataset.id, on = S.wish.includes(id); S.wish = on ? S.wish.filter(x => x !== id) : [id, ...S.wish]; save(); render(); if (!on) document.querySelector(`[data-k="${CSS.escape(b.dataset.k)}"]`)?.classList.add('pop'); toast(on ? 'Đã bỏ khỏi yêu thích' : 'Đã lưu. <a href="#/yeu-thich">Xem danh sách</a>'); },
  quick: b => { const p = byId(b.dataset.id); if (p.opt) { location.hash = link('sp/' + p.id); return; } const f = photoOf(b), n = addCart({ id: p.id, c: p.colors[0], o: '', mode: 'le', qty: 1 }); render(); added(n); if (n) { fly(f); doneBtn(b); } },
  tetset: b => { const f = photoOf(b), n = TET.main.reduce((a, id) => a + addCart({ id, c: byId(id).colors[0], o: '', mode: 'le', qty: 1 }), 0); if (n) { S.coupon = tetSet().code; save(); } render(); added(n); if (n) { fly(f); doneBtn(b); } },
  view: b => { sel.view = +b.dataset.i; render(); }, color: b => { sel.c = b.dataset.v; render(); }, opt: b => { sel.o = b.dataset.v; render(); },
  mode: b => { if (sel.mode === b.dataset.v) return; sel.mode = b.dataset.v; sel.qty = sel.mode === 'si' ? byId(sel.id).moq : 1; render(); },
  pq: b => { setSelQty(sel.qty + +b.dataset.d * (sel.mode === 'si' ? 10 : 1)); render(); },
  add: b => { const f = photoOf(b), n = addCart(cur()); render(); added(n); if (n) { fly(f); doneBtn(b); } },
  buynow: () => { S.buy = cur(); save(); location.hash = link('thanh-toan/1'); },
  combo: b => { const f = photoOf(b), m = byId(b.dataset.id); const n = addCart({ ...cur(), mode: 'le', qty: 1 }) + addCart({ id: m.id, c: m.colors[0], o: '', mode: 'le', qty: 1 }); render(); added(n); if (n) { fly(f); doneBtn(b); } },
  jump: b => document.getElementById(b.dataset.to).scrollIntoView({ behavior: 'smooth' }),
  cq: b => { const l = lineOf(b); l.qty = clampQty(l, l.qty + +b.dataset.d * (l.mode === 'si' ? 10 : 1)) || l.qty; save(); render(); },
  del: b => { const l = lineOf(b); undoCart = S.cart; S.cart = S.cart.filter(x => x !== l); save(); render(); toast('Đã xóa khỏi giỏ hàng. <button class="lk" data-act="undo">Hoàn tác</button>'); },
  undo: () => { if (!undoCart) return; S.cart = undoCart; undoCart = null; save(); render(); toast('Đã đưa lại vào giỏ hàng'); },
  later: b => { const l = lineOf(b); if (l.later) { const q = clampQty(l, l.qty); if (!q) return toast('Giỏ hàng đã có hết số lượng còn trong kho.'); l.qty = q; } l.later = !l.later; save(); render(); },
  cartco: () => { S.buy = null; save(); location.hash = link('thanh-toan/1'); },
  adv: b => { const o = S.orders.find(x => x.code === b.dataset.code), m = b.dataset.m; o.prog[m] = Math.min(FLOW[m].length - 1, o.prog[m] + 1); save(); render(); },
  cancel: b => openDlg(`<h2>Hủy đơn ${esc(b.dataset.code)}?</h2><p>Đơn đã hủy không khôi phục được, nhưng bạn có thể mua lại.</p><div class="acts"><button class="btn line" data-act="close">Giữ đơn</button><button class="btn" data-act="cancelok" data-code="${esc(b.dataset.code)}">Hủy đơn</button></div>`),
  cancelok: b => { const o = S.orders.find(x => x.code === b.dataset.code); if (canCancel(o)) o.cancel = true; save(); $('#dlg').close(); render(); toast('Đã hủy đơn'); },
  again: b => { const o = S.orders.find(x => x.code === b.dataset.code); let n = 0; o.lines.forEach(({ id, c, o: op, mode, qty }) => { if (byId(id)) n += addCart({ id, c, o: op, mode, qty }); }); location.hash = '#/gio-hang'; added(n); }
};
const FORM = {
  search: (f, d) => { const q = {}; if (d.get('q').trim()) q.q = d.get('q').trim(); if (d.get('cat')) q.cat = d.get('cat'); document.activeElement.blur(); const h = link('tim', q); if (h === location.hash) render(); else location.hash = h; },
  filter: (f, d) => applyFilter(f),
  addr: (f, d) => { S.addr = clean(d); save(); $('#dlg').close(); render(); toast('Đã lưu địa chỉ'); },
  coaddr: (f, d) => { S.addr = clean(d); save(); location.hash = link('thanh-toan/2'); },
  coupon: (f, d) => { const c = d.get('code').trim().toUpperCase(), x = CONFIG.coupons[c], le = totals(coLines()).le; if (c && (!x || !le || le < (x.min || 0))) { S.coupon = ''; save(); render(); const el = $('.cp input'); el.value = c; setErr(el, !x ? 'Mã này không tồn tại. Kiểm tra lại từng ký tự.' : `Mã chỉ dùng cho hàng có sẵn${x.min ? ' từ ' + vnd(x.min) : ''}.`); el.focus(); return; } else { S.coupon = c; toast(c ? 'Đã áp dụng mã' : 'Đã bỏ mã giảm giá'); } save(); render(); },
  place: () => { const o = placeOrder(); if (o) location.replace(link('don-hang/' + o.code + '/moi')); },
  review: (f, d) => { const x = clean(d); (S.reviews[sel.id] ||= []).unshift({ name: x.name, stars: +x.stars, text: x.text }); save(); render(); toast('Đã đăng đánh giá'); },
  quote: (f, d) => { S.quotes.unshift({ ...clean(d), code: 'BG' + Date.now().toString(36).slice(-6).toUpperCase() }); save(); render(); toast('Đã lưu yêu cầu báo giá'); },
  calc: () => {}
};
const clean = d => Object.fromEntries([...d].map(([k, v]) => [k, v.trim()]));
function applyFilter(f) {
  const old = route().q, q = new URLSearchParams(); if (old.get('q')) q.set('q', old.get('q'));
  for (const [k, v] of new FormData(f)) if (v && !(k === 'sub' && (old.get('cat') || '') !== (new FormData(f).get('cat') || ''))) q.append(k, v);
  if (old.get('sort')) q.set('sort', old.get('sort')); fOpen = true; location.hash = '#/tim?' + q;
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
    const v = e.target.value.trim(), l = v ? findProducts(new URLSearchParams({ q: v, cat: f.cat.value })).slice(0, 7) : [], s = $('#sug');
    s.innerHTML = l.map((p, i) => `<li role="option" id="s${i}" aria-selected="false"><a tabindex="-1" href="${purl(p)}">${esc(p.name)}<b>${vnd(p.price)}</b></a></li>`).join(''); s.hidden = !l.length; e.target.setAttribute('aria-expanded', String(!!l.length));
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
footer(); render();
