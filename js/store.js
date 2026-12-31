/* Dữ liệu người dùng, lưu trong trình duyệt (localStorage). Khi có máy chủ thì thay load/save bằng API. */
const KEY = AU ? 'gigishang.au.v1' : 'gigishang.v1'; // mỗi nước một giỏ hàng, vì giá và địa chỉ khác nhau
const S = Object.assign({ cart: [], wish: [], seen: [], orders: [], quotes: [], reviews: {}, addr: null, buy: null, coupon: '', co: { ship: 'std', pay: AU ? 'card' : 'cod' } }, load());
function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* chế độ riêng tư: chỉ giữ trong phiên */ } }

const byId = id => PRODUCTS.find(p => p.id === id);
S.cart = S.cart.filter(l => byId(l.id));
if (S.buy && !byId(S.buy.id)) S.buy = null;

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const plain = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const r1000 = n => Math.round(n / 1000) * 1000;

function optDelta(p, o) { return p.opt ? (p.opt[1].find(v => v[0] === o) || p.opt[1][0])[1] : 0; }
function tierList(p, o) {
  return CONFIG.tiers.map(([m, k], i, a) => ({ from: p.moq * m, to: a[i + 1] ? p.moq * a[i + 1][0] - 1 : null, price: r1000((p.price + optDelta(p, o)) * k) }));
}
function unitPrice(p, o, mode, qty) {
  if (mode !== 'si') return p.price + optDelta(p, o);
  const t = tierList(p, o); return (t.filter(x => qty >= x.from).pop() || t[0]).price;
}
/* Chủ đề Tết */
const TET = CONFIG.tet;
const tetDays = () => Math.ceil((new Date(TET.date) - Date.now()) / 864e5);
const tetOn = () => TET.on && !AU && tetDays() > 0;
const tetLink = () => '#/tim?' + new URLSearchParams({ cat: 'den-led', sub: 'Đèn Tết' });
TET.name = L(TET.name, 'Tết, Lunar New Year');
const tetBy = () => Date.now() < +new Date(TET.orderBy + 'T23:59:59+07:00') ? L('Đặt trước hết ', 'Order by ') + TET.orderBy.split('-').slice(1).reverse().map(Number).join('/') + L(' để nhận trước Tết', ' to receive it before Tết') : '';
/* Giá mua cả bộ, dùng mã giảm nhiều nhất đang có */
function tetSet() {
  const full = TET.main.reduce((a, id) => a + byId(id).price, 0);
  const [code, cut] = Object.entries(CONFIG.coupons).map(([k, c]) => [k, full >= (c.min || 0) ? Math.round(c.off(full)) : 0]).sort((a, b) => b[1] - a[1])[0];
  return { full, code, now: full - cut, free: full >= CONFIG.freeShipFrom };
}
const lineKey = l => [l.id, l.c, l.o || '', l.mode].join('|');
/* Tồn kho dùng chung cho mọi màu và phân loại của một sản phẩm. */
function clampQty(l, qty, lines = S.cart) {
  const p = byId(l.id); qty = Math.floor(Number(qty)) || 0;
  if (l.mode === 'si') return Math.min(99999, Math.max(p.moq, qty));
  const other = lines.filter(x => x.id === l.id && x.mode === 'le' && !x.later && lineKey(x) !== lineKey(l)).reduce((a, x) => a + x.qty, 0);
  return Math.max(0, Math.min(p.stock - other, Math.max(1, qty)));
}
/* Chưa có mã nào thì tự gài mã chung, đúng với giá đang hiện trên web */
const autoCode = () => { if (!S.coupon) S.coupon = CODE; };
function addCart(l) {
  if (l.mode === 'le') autoCode();
  const old = S.cart.find(x => lineKey(x) === lineKey(l));
  const had = old && !old.later ? old.qty : 0, q = clampQty(l, had + l.qty);
  if (q <= had) return 0;
  if (old) { old.qty = q; old.later = false; } else S.cart.push({ ...l, qty: q });
  save(); return q - had;
}
function totals(lines, co = S.co, coupon = S.coupon) {
  const sum = m => lines.filter(l => l.mode === m).reduce((a, l) => a + unitPrice(byId(l.id), l.o, m, l.qty) * l.qty, 0);
  const le = sum('le'), si = sum('si');
  const cp = CONFIG.coupons[coupon], discount = cp && le && le >= (cp.min || 0) ? cent(cp.off(le)) : 0;
  const shipFee = !le ? 0 : co.ship === 'fast' ? CONFIG.shipFast : le >= CONFIG.freeShipFrom ? 0 : CONFIG.shipStandard;
  const kg = Math.ceil(lines.filter(l => l.mode === 'si').reduce((a, l) => a + byId(l.id).kg * l.qty, 0) - 1e-9);
  const freight = kg * CONFIG.freightPerKg;
  const deposit = cent(si * CONFIG.depositRate);
  const total = cent(le - discount + shipFee + si + freight);
  const dueNow = co.pay === 'cod' ? deposit : cent(le - discount + shipFee + deposit);
  return { le, si, discount, shipFee, kg, freight, deposit, total, dueNow, later: total - dueNow };
}
/* Thời gian giao, số lấy từ CONFIG */
const shipDays = k => AU ? L(`dự kiến ${k === 'fast' ? CONFIG.daysFast : CONFIG.days} ngày làm việc`, `est. ${k === 'fast' ? CONFIG.daysFast : CONFIG.days} business days`) : (k === 'fast' ? CONFIG.daysFast : CONFIG.days) + L(' ngày', ' days');
const FLOW = {
  le: AU ? L(['Đã đặt hàng', 'Mua và kiểm hàng', 'Đang bay sang Úc', 'Hải quan Úc', 'Đã giao'], ['Ordered', 'Packed and checked', 'In the air', 'Australian customs', 'Delivered']) : L(['Đã đặt hàng', 'Đang đóng gói', 'Đang giao', 'Đã giao'], ['Ordered', 'Packing', 'On the way', 'Delivered']),
  si: L(['Đã đặt hàng', 'Đã nhận cọc', 'Mua tại xưởng', 'Kho Quảng Châu', 'Thông quan', 'Kho Việt Nam', 'Đã giao'], ['Ordered', 'Deposit received', 'Bought at factory', 'Guangzhou warehouse', 'Customs', 'Vietnam warehouse', 'Delivered'])
};
const ratingOf = p => { const m = S.reviews[p.id] || []; const n = p.n + m.length; return { n, avg: !n ? 0 : (p.rate * p.n + m.reduce((a, r) => a + r.stars, 0)) / n }; };

/* Mã giảm giá đang chạy cho mọi món */
const CODE = 'GIGI10', codeOf = () => CONFIG.coupons[CODE];
const hasCode = () => S.coupon === CODE;
const cutPrice = n => cent(n - codeOf().off(n)); // giá một món sau khi trừ mã
const codeText = () => L(codeOf().label, codeOf().en);

/* Giá sau mã là số chính, giá gốc gạch nhỏ bên cạnh. Bỏ món vào giỏ thì mã tự gài (addCart), nên số khách thấy đúng là số khách trả */
const salePrice = (n, was = n) => `<div class="price sale"><b class="ct" data-a="${n}" data-b="${cutPrice(n)}">${money(cutPrice(n))}</b><s><span class="vh">${L('Giá gốc', 'Was')} </span>${money(was)}</s></div>`;
const codeRow = (p, k) => hasCode()
  ? `<p class="pc on">${icon('check')}<span>${L('Đã trừ mã', 'Code')} ${CODE}${L('', ' applied')}</span></p>`
  : `<button class="pc" data-act="takecode" data-k="${k}"><span>${L('Lấy mã', 'Get code')} <b>${CODE}</b><span class="pc-x">${L(' để có giá này', ' for this price')}</span></span></button>`;
/* Giá nơi khác bán cùng mẫu, lấy từ config.js, phải có link và ngày xem */
const refOf = p => { const r = !AU && CONFIG.giaNoiKhac?.[p.id]; return r && r.noi && /^https:/.test(r.link) && r.gia > cutPrice(p.price) && Date.now() - new Date(r.ngay) < 30 * 864e5 ? { ...r, pct: Math.floor((1 - cutPrice(p.price) / r.gia) * 100) } : null; };
const refRow = p => { const r = refOf(p); return r ? `<p class="rf">${esc(r.noi)} ${L('bán', 'sells it for')} <a href="${esc(r.link)}" target="_blank" rel="nofollow noopener">${money(r.gia)}</a> <span>(${L('xem ngày', 'checked')} ${r.ngay.split('-').slice(1).reverse().map(Number).join('/')})</span></p>` : ''; };
/* Huy hiệu giảm giá: số phần trăm thật của từng món là chính, Gigi nhỏ ngồi trên mép thẻ */
const cutPct = n => Math.round((1 - cutPrice(n) / n) * 100); // món giá cao chạm mức giảm tối đa nên phần trăm thật nhỏ hơn 10
const seal = (t, top = '') => `<span class="sl" aria-hidden="true"><svg viewBox="0 0 64 74"><g class="sl-l"><path d="M32 16C30 5 22 0 10 0 11 10 19 17 32 16Z"/><path d="M32 16C33 3 42-4 54-5 54 7 45 15 32 16Z"/></g><rect class="sl-b" x="4" y="15" width="56" height="56" rx="15"/><g class="sl-e"><rect x="15" y="26" width="14" height="22" rx="7"/><rect x="35" y="26" width="14" height="22" rx="7"/></g><g class="sl-p"><rect x="19" y="32" width="7" height="12" rx="3.500"/><rect x="39" y="32" width="7" height="12" rx="3.500"/></g></svg><b class="sl-s">${top ? `<i>${top}</i>` : '-'}${t}<small>%</small></b></span>`;
const saleTag = p => { const r = refOf(p); return r ? seal(r.pct, L('Rẻ hơn', 'Cheaper')) : seal(cutPct(p.price)); };
