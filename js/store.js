/* Dữ liệu người dùng, lưu trong trình duyệt (localStorage). Khi có máy chủ thì thay load/save bằng API. */
const KEY = 'gigishang.v1';
const S = Object.assign({ cart: [], wish: [], seen: [], orders: [], quotes: [], reviews: {}, addr: null, buy: null, coupon: '', co: { ship: 'std', pay: 'cod' } }, load());
function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* chế độ riêng tư: chỉ giữ trong phiên */ } }

const byId = id => PRODUCTS.find(p => p.id === id);
S.cart = S.cart.filter(l => byId(l.id));
if (S.buy && !byId(S.buy.id)) S.buy = null;

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const vnd = n => Math.round(n).toLocaleString('vi-VN') + 'đ';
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
const tetOn = () => TET.on && tetDays() > 0;
const tetBy = () => Date.now() < +new Date(TET.orderBy + 'T23:59:59+07:00') ? `Đặt trước hết ${TET.orderBy.split('-').slice(1).reverse().map(Number).join('/')} để nhận trước Tết` : '';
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
function addCart(l) {
  const old = S.cart.find(x => lineKey(x) === lineKey(l));
  const had = old && !old.later ? old.qty : 0, q = clampQty(l, had + l.qty);
  if (q <= had) return 0;
  if (old) { old.qty = q; old.later = false; } else S.cart.push({ ...l, qty: q });
  save(); return q - had;
}
function totals(lines, co = S.co, coupon = S.coupon) {
  const sum = m => lines.filter(l => l.mode === m).reduce((a, l) => a + unitPrice(byId(l.id), l.o, m, l.qty) * l.qty, 0);
  const le = sum('le'), si = sum('si');
  const cp = CONFIG.coupons[coupon], discount = cp && le && le >= (cp.min || 0) ? Math.round(cp.off(le)) : 0;
  const shipFee = !le ? 0 : co.ship === 'fast' ? CONFIG.shipFast : le >= CONFIG.freeShipFrom ? 0 : CONFIG.shipStandard;
  const kg = Math.ceil(lines.filter(l => l.mode === 'si').reduce((a, l) => a + byId(l.id).kg * l.qty, 0) - 1e-9);
  const freight = kg * CONFIG.freightPerKg;
  const deposit = Math.round(si * CONFIG.depositRate);
  const total = le - discount + shipFee + si + freight;
  const dueNow = co.pay === 'cod' ? deposit : le - discount + shipFee + deposit;
  return { le, si, discount, shipFee, kg, freight, deposit, total, dueNow, later: total - dueNow };
}
const FLOW = {
  le: ['Đã đặt hàng', 'Đang đóng gói', 'Đang giao', 'Đã giao'],
  si: ['Đã đặt hàng', 'Đã nhận cọc', 'Mua tại xưởng', 'Kho Quảng Châu', 'Thông quan', 'Kho Việt Nam', 'Đã giao']
};
const ratingOf = p => { const m = S.reviews[p.id] || []; const n = p.n + m.length; return { n, avg: !n ? 0 : (p.rate * p.n + m.reduce((a, r) => a + r.stars, 0)) / n }; };
