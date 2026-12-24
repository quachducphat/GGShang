let fOpen = false;
/* Trên mạng, Cloudflare dùng đường dẫn không đuôi; mở file trên máy thì cần .html */
const EXT = typeof location !== 'undefined' && location.protocol === 'file:' ? '.html' : '';
const purl = p => p.real ? 'san-pham/' + p.id + EXT : '#/sp/' + p.id;
const link = (path, q) => '#/' + path + (q ? '?' + new URLSearchParams(q) : '');
const I = {
  search: '<path d="M10.5 3a7.5 7.5 0 1 1 0 15 7.5 7.5 0 0 1 0-15zM16 16l5 5"/>', cart: '<path d="M2 3h3l3 12h11l2-8H6.5"/><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/>',
  pin: '<path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>', menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  heart: '<path d="M12 20S3 14.5 3 8.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 9 1.5C21 14.5 12 20 12 20z"/>', close: '<path d="M5 5l14 14M19 5L5 19"/>',
  left: '<path d="M15 4l-8 8 8 8"/>', right: '<path d="M9 4l8 8-8 8"/>', check: '<path d="M4 12l5 5L20 6"/>'
};
const icon = n => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
const stars = v => `<span class="stars" role="img" aria-label="${v.toFixed(1)} trên 5 sao" style="--v:${v / 5 * 100}%"></span>`;
const shot = (p, c, cls = '', i = 0) => p.imgs ? `<div class="shot photo ${cls}"><img src="${p.imgs[i]}" width="640" height="640" alt="${esc(p.name)}" ${cls.includes('big') ? 'fetchpriority="high"' : 'loading="lazy"'}></div>` : `<div class="shot ${p.cat === 'den-led' ? 'dark' : ''} ${cls}">${art(p.art, COLORS[c || p.colors[0]])}</div>`;
const off = p => p.list ? Math.round((1 - p.price / p.list) * 100) : 0;
const rateHtml = r => r.n ? `${stars(r.avg)}<span>${r.n}</span>` : '<span>Chưa có đánh giá</span>';
const price = p => `<div class="price"><b>${vnd(p.price)}</b>${p.list ? `<s>${vnd(p.list)}</s>` : ''}</div>`;
function card(p) {
  const r = ratingOf(p), w = S.wish.includes(p.id);
  return `<article class="card"><a href="${purl(p)}" tabindex="-1" aria-hidden="true">${shot(p)}</a>
  <button class="wish ${w ? 'on' : ''}" data-act="wish" data-id="${p.id}" data-k="w${p.id}" aria-pressed="${w}" aria-label="Lưu ${esc(p.name)}">${icon('heart')}</button>
  <div class="card-b"><a class="card-t" href="${purl(p)}">${esc(p.name)}</a>
  <div class="rate ${r.n ? '' : 'none'}">${rateHtml(r)}</div>${price(p)}
  <p class="si ${p.real ? 'none' : ''}">${p.real ? 'Giá sỉ: gửi yêu cầu báo giá' : `Sỉ từ <b>${vnd(tierList(p)[2].price)}</b>, MOQ ${p.moq}`}</p>
  <button class="btn line" data-act="quick" data-id="${p.id}" data-k="q${p.id}">${p.opt ? 'Chọn phân loại' : 'Thêm vào giỏ'}</button></div></article>`;
}
const row = (t, list, more) => list.length ? `<section class="wrap sec"><div class="sec-h"><h2>${t}</h2>${more ? `<a href="${more}">Xem tất cả</a>` : ''}</div><div class="row">${list.map(card).join('')}</div></section>` : '';
const crumbs = a => `<nav class="crumbs" aria-label="Đường dẫn"><a href="#/">Trang chủ</a>${a.map(([t, h]) => h ? `<a href="${h}">${esc(t)}</a>` : `<span>${esc(t)}</span>`).join('')}</nav>`;
const empty = (t, d, h, b) => `<div class="wrap empty"><h1>${t}</h1><p>${d}</p><a class="btn" href="${h}">${b}</a></div>`;

/* Thanh tiến độ miễn phí giao hàng */
const shipBar = le => { if (!le) return ''; const k = Math.min(1, le / CONFIG.freeShipFrom), left = CONFIG.freeShipFrom - le; return `<div class="sbar"><p>${left > 0 ? `Thêm <b>${vnd(left)}</b> hàng có sẵn để được miễn phí giao` : 'Đơn này được <b>miễn phí giao tiêu chuẩn</b>'}</p><i><b style="--k:${k}"></b></i></div>`; };
const TETCOPY = {
  'den-day-phao-hoa': ['Cho cành đào, cành mai', '100 bóng trên 3 m dây đồng mảnh. Quấn vài vòng quanh cành rồi cắm USB, chỉnh bằng remote.', 0],
  'den-ban-khong-day': ['Cho mâm cơm tất niên', 'Đặt giữa bàn mà không vướng dây. Sạc đầy dùng 6-10 giờ, hết Tết để đầu giường.', 1]
};
/* Tuyến Trung - Việt: xe chạy theo tay cuộn, đi tới đâu sáng tới đó */
const TRUCK = '<svg viewBox="0 0 30 66" aria-hidden="true"><rect x="1" y="1" width="28" height="44" rx="3" fill="#d9121f"/><path d="M6 1v44M24 1v44" stroke="#a50a15"/><g transform="translate(7 15) scale(.16)" fill="none" stroke="#fff" stroke-width="11"><path d="M44 14H12v60h30V46H28M94 14H62v60h30V46H78"/></g><rect x="12" y="45" width="6" height="4" fill="#0d0d0e"/><rect x="2" y="48" width="26" height="17" rx="4" fill="#fff" stroke="#0d0d0e" stroke-width="1.500"/><path d="M5 57h20v4a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z" fill="#0d0d0e"/></svg>';
const wayHtml = steps => `<div class="route" style="--n:${steps.length}"><div class="road" aria-hidden="true"><i></i><b>${TRUCK}</b></div><ol>${steps.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol></div>`;
const routeSec = () => `<section class="ship"><div class="wrap sec"><div class="ship-h"><div><h2>Từ xưởng Trung Quốc về tận tay bạn</h2><p>Bạn gửi link 1688, Taobao hoặc chọn hàng trên web. Phần còn lại chúng tôi lo.</p></div><p class="ship-n"><b>12-20 ngày</b> từ khi nhận cọc</p></div>
  ${wayHtml([['Xưởng Trung Quốc', 'Đặt mua và lấy hàng tận xưởng.'], ['Kho Quảng Châu', 'Đếm số lượng, chụp ảnh, đóng kiện.'], ['Thông quan', 'Khai báo và làm thủ tục nhập khẩu.'], ['Kho Việt Nam', `Cước ${vnd(CONFIG.freightPerKg)}/kg, tính riêng từng khoản.`], ['Giao tận nơi', 'Bạn kiểm hàng rồi thanh toán phần còn lại.']])}
  <a class="btn" href="${link('nhap-hang')}">Tính chi phí nhập hàng</a></div></section>`;

/* Hàng cao cấp: món nào vào giữa màn hình thì sáng đèn */
const PREMIUM = [['khuech-tan-cuc-quang', 0, 'Cực quang trong phòng khách', 'Khói hình sứa, đèn đổi màu, có hộp quà'], ['den-ban-khong-day', 2, 'Thân nhôm, ánh sáng vô cấp', 'Pin 2.000mAh, dùng 6-10 giờ'], ['den-nen-tv', 0, 'Cả phòng thành rạp phim', 'Cảm biến đổi màu theo hình trên TV'], ['qua-cau-pha-le', 0, 'Thiên hà trong khối pha lê', 'Khắc 3D bên trong, đế phát sáng']];
const premiumSec = () => `<section class="pre"><div class="wrap sec"><h2>Tuyển chọn cao cấp từ Trung Quốc</h2><p>Bốn món đẹp nhất trong đợt chọn hàng này, hợp để tặng và để trưng.</p><div class="pre-r">${PREMIUM.map(([id, i, t, d]) => { const p = byId(id); return `<a class="pre-i" href="${purl(p)}"><img src="${p.imgs[i]}" width="640" height="640" alt="${esc(p.name)}" loading="lazy"><span><strong>${t}</strong><small>${d}</small><b>${vnd(p.price)}</b></span></a>`; }).join('')}</div></div></section>`;

let tetLit = false;
function tetSec() {
  const s = tetSet();
  return `<section class="wrap tet" id="den-tet"><h2>Hai món đèn cho Tết này</h2><div class="tet-g">${TET.main.map(id => { const p = byId(id), [t, d, i] = TETCOPY[id]; return `<article class="tet-i ${tetLit ? 'lit' : ''}"><a class="tet-p" href="${purl(p)}" tabindex="-1" aria-hidden="true"><img src="${p.imgs[i]}" width="640" height="640" alt=""></a><h3>${t}</h3><a class="tet-n" href="${purl(p)}">${esc(p.name)}</a><p>${d}</p><div class="tet-b">${price(p)}<button class="btn line" data-act="quick" data-id="${id}" data-k="t${id}">Thêm vào giỏ</button></div></article>`; }).join('')}</div>
  <div class="tet-set"><div><h3>Lấy cả hai</h3><p>Tự áp mã ${s.code}${s.free ? ', miễn phí giao tiêu chuẩn' : ''}. ${tetBy() ? tetBy() + '.' : ''}</p></div><p class="tet-pr"><s>${vnd(s.full)}</s><b>${vnd(s.now)}</b></p><button class="btn" data-act="tetset" data-k="tetset">Thêm cả bộ vào giỏ</button></div></section>`;
}

const PAGES = {};

PAGES[''] = () => {
  const cat = k => PRODUCTS.filter(p => p.cat === k);
  const deals = [...PRODUCTS].sort((a, b) => off(b) - off(a)).slice(0, 8);
  const seen = S.seen.map(byId).filter(Boolean);
  const tile = (k, ids) => `<div class="tile"><h2>${CATS[k].name}</h2><div class="tile-g">${ids.map(([id, t]) => { const p = byId(id); return `<a href="${purl(p)}">${shot(p)}<span>${t}</span></a>`; }).join('')}</div><a class="more" href="${link('tim', { cat: k })}">Xem ${CATS[k].name.replace(/^./, x => x.toLowerCase())}</a></div>`;
  return `<section class="hero" aria-label="Nổi bật"><div class="slides" id="slides">
    ${tetOn() ? `<div class="slide st">${canhDao()}<div class="wrap"><div><h1>Đèn lên,<br>Tết về.</h1><p>Dây đèn pháo hoa cho cành đào, đèn bàn không dây cho mâm cơm tất niên.</p><a class="btn white" href="#den-tet" data-act="jump" data-to="den-tet">Xem đèn Tết</a></div></div></div>` : `<div class="slide s1"><div class="wrap"><div><h1>Bật đèn lên,<br>phòng khác hẳn.</h1><p>LED dây, neon và đèn không khí cho phòng ngủ, góc game, quán cà phê.</p><a class="btn" href="${link('tim', { cat: 'den-led' })}">Xem đèn LED</a></div><div class="hero-art">${art('neon', COLORS['Đỏ'])}</div></div></div>`}
    <div class="slide s2"><div class="wrap"><div><h2>Nhập tận xưởng, giá theo số lượng.</h2><p>Xem giá sỉ ngay trên từng sản phẩm, hoặc gửi link 1688, Taobao để nhận báo giá.</p><a class="btn white" href="${link('nhap-hang')}">Tính giá nhập hàng</a></div><div class="hero-art mark">${logoMark('#0d0d0e')}</div></div></div>
    <div class="slide s3"><div class="wrap"><div><h2>Nhà gọn hơn nhờ vài món thông minh.</h2><p>Robot dọn nhà, camera, ổ cắm và công tắc điều khiển từ điện thoại.</p><a class="btn" href="${link('tim', { cat: 'gia-dung' })}">Xem đồ cho gia đình</a></div><div class="hero-art">${art('robot', COLORS['Đen'])}</div></div></div>
  </div><button class="nav-b l" data-act="slide" data-d="-1" aria-label="Slide trước">${icon('left')}</button><button class="nav-b r" data-act="slide" data-d="1" aria-label="Slide sau">${icon('right')}</button></section>
  ${tetOn() ? tetSec() : ''}
  ${premiumSec()}${routeSec()}
  <div class="wrap tiles">${tile('phu-kien', [['may-in-mini', 'Máy in mini'], ['bo-ve-sinh-20in1', 'Bộ vệ sinh'], ['gia-do-hut-chan-khong', 'Giá đỡ'], ['kep-day-nam-cham', 'Kẹp dây']])}${tile('den-led', [['den-nen-tv', 'Đèn nền TV'], ['den-ban-khong-day', 'Đèn bàn'], ['den-thien-ha', 'Đèn thiên hà'], ['den-day-phao-hoa', 'Dây đèn']])}${tile('gia-dung', [['khuech-tan-sua', 'Khói hình sứa'], ['khuech-tan-mua', 'Mưa rơi'], ['hut-bui-robot-mini', 'Hút bụi mini'], ['may-cat-long-xu', 'Cắt lông xù']])}</div>
  ${row('Sản phẩm nổi bật', ['den-nen-tv', 'den-ban-khong-day', 'khuech-tan-sua', 'den-day-phao-hoa', 'gia-do-hut-chan-khong', 'bo-ve-sinh-20in1', 'den-thien-ha', 'may-in-mini', 'den-chieu-sao-12-canh', 'den-nen-man-hinh'].map(byId), link('tim'))}
  <section class="band"><div class="wrap sec"><div class="sec-h"><h2>Đèn LED trang trí</h2><a href="${link('tim', { cat: 'den-led' })}">Xem tất cả</a></div><div class="row">${cat('den-led').map(card).join('')}</div></div></section>
  ${row('Công nghệ cho gia đình', cat('gia-dung'), link('tim', { cat: 'gia-dung' }))}${row('Phụ kiện công nghệ', cat('phu-kien'), link('tim', { cat: 'phu-kien' }))}${row('Giảm nhiều nhất', deals, link('tim', { sort: 'off' }))}${row('Bạn vừa xem', seen)}`;
};

function findProducts(q) {
  const words = plain(q.get('q') || '').split(/\s+/).filter(Boolean), cat = q.get('cat'), subs = q.getAll('sub'), cols = q.getAll('mau');
  const min = +q.get('min') || 0, max = +q.get('max') || Infinity, rate = +q.get('rate') || 0;
  const list = PRODUCTS.filter(p => {
    const hay = plain([p.name, CATS[p.cat].name, p.sub, p.colors.join(' '), p.bullets.join(' ')].join(' '));
    return words.every(w => hay.includes(w)) && (!cat || p.cat === cat) && (!subs.length || subs.includes(p.sub)) && (!cols.length || cols.some(c => p.colors.includes(c))) && p.price >= min && p.price <= max && ratingOf(p).avg >= rate;
  });
  const by = { asc: (a, b) => a.price - b.price, desc: (a, b) => b.price - a.price, rate: (a, b) => ratingOf(b).avg - ratingOf(a).avg, off: (a, b) => off(b) - off(a), pop: (a, b) => !!b.real - !!a.real || (a.real ? 0 : b.n - a.n) }[q.get('sort') || 'pop'];
  return by ? list.sort(by) : list;
}
PAGES.tim = (a, q) => {
  const list = findProducts(q), cat = CATS[q.get('cat')], text = q.get('q');
  const subs = cat ? cat.subs : Object.values(CATS).flatMap(c => c.subs), size = 12;
  const pages = Math.max(1, Math.ceil(list.length / size)), pg = Math.min(pages, Math.max(1, +q.get('trang') || 1));
  const cb = (n, v, extra = '') => `<label class="ck"><input type="checkbox" name="${n}" value="${esc(v)}" data-k="f${esc(n + v)}" ${q.getAll(n).includes(v) ? 'checked' : ''}>${extra}${esc(v)}</label>`;
  const pq = n => { const x = new URLSearchParams(q); x.set('trang', n); return '#/tim?' + x; };
  const title = text ? `Kết quả cho “${esc(text)}”` : cat ? cat.name : 'Tất cả sản phẩm';
  return `<div class="wrap">${crumbs([[cat ? cat.name : 'Tất cả sản phẩm']])}<div class="list-h"><div><h1>${title}</h1><p class="mut">${list.length} sản phẩm</p></div>
  <label class="sort">Sắp xếp <select data-ch="sort" data-k="sort">${[['pop', 'Nổi bật'], ['asc', 'Giá thấp đến cao'], ['desc', 'Giá cao đến thấp'], ['rate', 'Điểm cao nhất'], ['off', 'Giảm nhiều nhất']].map(([v, t]) => `<option value="${v}" ${(q.get('sort') || 'pop') === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label></div>
  <div class="list"><details class="filters" ${innerWidth > 860 || fOpen ? 'open' : ''}><summary>Bộ lọc</summary><form data-form="filter">
  <fieldset><legend>Ngành hàng</legend>${[['', 'Tất cả'], ...Object.entries(CATS).map(([k, c]) => [k, c.name])].map(([k, n]) => `<label class="ck"><input type="radio" name="cat" value="${k}" data-k="fc${k}" ${(q.get('cat') || '') === k ? 'checked' : ''}>${n}</label>`).join('')}</fieldset>
  <fieldset><legend>Loại</legend>${subs.map(s => cb('sub', s)).join('')}</fieldset>
  <fieldset><legend>Giá (đồng)</legend><div class="mm"><input name="min" type="number" min="0" step="1000" placeholder="Từ" aria-label="Giá từ" value="${esc(q.get('min'))}"><input name="max" type="number" min="0" step="1000" placeholder="Đến" aria-label="Giá đến" value="${esc(q.get('max'))}"></div><button class="btn line sm">Áp dụng giá</button></fieldset>
  <fieldset><legend>Đánh giá</legend>${[['', 'Tất cả'], ['4.5', 'Từ 4,5 sao'], ['4.7', 'Từ 4,7 sao']].map(([v, t]) => `<label class="ck"><input type="radio" name="rate" value="${v}" data-k="fr${v}" ${(q.get('rate') || '') === v ? 'checked' : ''}>${t}</label>`).join('')}</fieldset>
  <fieldset><legend>Màu</legend>${Object.keys(COLORS).map(c => cb('mau', c, `<i class="dot" style="background:${c === 'Đa màu' ? 'conic-gradient(red,orange,lime,cyan,blue,red)' : COLORS[c]}"></i>`)).join('')}</fieldset>
  <a href="#/tim">Xóa bộ lọc</a></form></details>
  <div>${list.length ? `<div class="grid">${list.slice((pg - 1) * size, pg * size).map(card).join('')}</div>` : `<div class="empty"><h2>Không có sản phẩm phù hợp</h2><p>Thử từ khóa ngắn hơn, bỏ bớt bộ lọc, hoặc gửi link để chúng tôi tìm nguồn hàng.</p><a class="btn" href="${link('nhap-hang')}">Gửi yêu cầu tìm hàng</a></div>`}
  ${pages > 1 ? `<nav class="pager" aria-label="Trang">${Array.from({ length: pages }, (_, i) => `<a href="${pq(i + 1)}" ${i + 1 === pg ? 'aria-current="page"' : ''}>${i + 1}</a>`).join('')}</nav>` : ''}</div></div></div>`;
};

/* Lựa chọn đang mở trên trang sản phẩm */
let sel = {};
PAGES.sp = ([id]) => {
  const p = byId(id); if (!p) return PAGES[404]();
  if (sel.id !== id) sel = { id, c: p.colors[0], o: p.opt ? p.opt[1][0][0] : '', mode: 'le', qty: 1, view: 0 };
  S.seen = [id, ...S.seen.filter(x => x !== id)].slice(0, 8); save();
  const r = ratingOf(p), si = sel.mode === 'si', u = unitPrice(p, sel.o, sel.mode, sel.qty), tiers = tierList(p, sel.o), mine = S.reviews[id] || [];
  const views = ['Toàn cảnh', 'Cận cảnh', 'Góc nghiêng'], pals = PRODUCTS.filter(x => x.cat === p.cat && x.id !== id), mate = pals.find(x => !x.opt && x.sub !== p.sub) || pals.find(x => !x.opt);
  return `<div class="wrap">${crumbs([[CATS[p.cat].name, link('tim', { cat: p.cat })], [p.sub, link('tim', { cat: p.cat, sub: p.sub })], [p.name]])}
  <div class="pd"><div class="gal"><div class="thumbs">${(p.imgs || views).map((v, i) => `<button data-act="view" data-i="${i}" data-k="v${i}" aria-label="${p.imgs ? 'Ảnh ' + (i + 1) : v}" aria-pressed="${sel.view === i}">${shot(p, sel.c, 'v' + i, i)}</button>`).join('')}</div>${shot(p, sel.c, 'big v' + sel.view, sel.view)}</div>
  <div class="info"><h1>${esc(p.name)}</h1><a class="rate" href="#danh-gia" data-act="jump" data-to="danh-gia">${r.n ? `${stars(r.avg)}<span>${r.avg.toFixed(1)} (${r.n} đánh giá)</span>` : '<span>Chưa có đánh giá</span>'}</a>
  <p class="mut">Mã hàng: GS-${p.id.toUpperCase()}</p>
  <div class="opts"><p>Màu: <b>${sel.c}</b></p><div class="chips">${p.colors.map(c => `<button data-act="color" data-v="${c}" data-k="c${c}" aria-pressed="${c === sel.c}"><i class="dot" style="background:${c === 'Đa màu' ? 'conic-gradient(red,orange,lime,cyan,blue,red)' : COLORS[c]}"></i>${c}</button>`).join('')}</div>
  ${p.opt ? `<p>${p.opt[0]}: <b>${sel.o}</b></p><div class="chips">${p.opt[1].map(([v]) => `<button data-act="opt" data-v="${esc(v)}" data-k="o${esc(v)}" aria-pressed="${v === sel.o}">${esc(v)}</button>`).join('')}</div>` : ''}</div>
  <h2 class="h3">Điểm chính</h2><ul class="ticks">${p.bullets.map(b => `<li>${icon('check')}${esc(b)}</li>`).join('')}</ul>
  ${p.real ? '<p>Mua số lượng lớn? <a href="#/nhap-hang">Gửi yêu cầu báo giá sỉ</a></p>' : `<h2 class="h3">Giá theo số lượng</h2><table class="tb"><thead><tr><th>Số lượng</th><th>Đơn giá</th><th>Nguồn hàng</th></tr></thead><tbody><tr class="${si ? '' : 'on'}"><td>Mua lẻ</td><td>${vnd(unitPrice(p, sel.o, 'le', 1))}</td><td>Có sẵn</td></tr>${tiers.map(t => `<tr class="${si && u === t.price ? 'on' : ''}"><td>${t.to ? `${t.from.toLocaleString('vi-VN')} - ${t.to.toLocaleString('vi-VN')}` : `Từ ${t.from.toLocaleString('vi-VN')}`}</td><td>${vnd(t.price)}</td><td>Nhập xưởng</td></tr>`).join('')}</tbody></table>`}</div>
  <aside class="buy">${p.real ? '' : `<div class="seg" role="group" aria-label="Hình thức mua"><button data-act="mode" data-v="le" data-k="mle" aria-pressed="${!si}">Mua lẻ</button><button data-act="mode" data-v="si" data-k="msi" aria-pressed="${si}">Nhập sỉ</button></div>`}
  <div class="price lg"><b>${vnd(u)}</b>${si ? '<span>/ cái</span>' : p.list ? `<s>${vnd(p.list + optDelta(p, sel.o))}</s><em>-${Math.round((1 - u / (p.list + optDelta(p, sel.o))) * 100)}%</em>` : ''}</div>
  ${si ? `<p>Đặt tối thiểu <b>${p.moq}</b> cái. Dự kiến 12-20 ngày về kho Việt Nam.</p><p>Cọc trước ${CONFIG.depositRate * 100}% tiền hàng. Cước ${vnd(CONFIG.freightPerKg)}/kg.</p>` : `<p class="ok">Còn ${p.stock} sản phẩm</p><p>Giao 2-4 ngày đến <button class="lk" data-act="addr" data-k="ad">${S.addr ? esc(S.addr.city) : 'chọn địa chỉ'}</button>. Miễn phí giao từ ${vnd(CONFIG.freeShipFrom)}.</p><p>Thanh toán khi nhận hàng.</p>${tetOn() && tetBy() ? `<p class="tet-l">${tetBy()}.</p>` : ''}`}
  <div class="qty"><button data-act="pq" data-d="-1" data-k="pq-" aria-label="Giảm">−</button><input type="number" inputmode="numeric" value="${sel.qty}" data-ch="pqty" data-k="pq" aria-label="Số lượng"><button data-act="pq" data-d="1" data-k="pq+" aria-label="Tăng">+</button></div>
  <p>Tạm tính <b>${vnd(u * sel.qty)}</b></p>
  <button class="btn dark" data-act="add" data-k="add">Thêm vào giỏ</button><button class="btn" data-act="buynow" data-k="buy">${si ? 'Đặt nhập ngay' : 'Mua ngay'}</button>
  <button class="lk" data-act="wish" data-id="${id}" data-k="wl">${S.wish.includes(id) ? 'Bỏ khỏi danh sách yêu thích' : 'Lưu vào yêu thích'}</button>
  <p class="mut">Bảo hành ${p.war} tháng. Đổi trả trong 7 ngày nếu lỗi.</p></aside></div>
  <section class="two"><div><h2>Mô tả sản phẩm</h2><p>${esc(p.desc)}</p>${p.more ? `<p>${esc(p.more)}</p>` : ''}<h3>Trong hộp có</h3><ul class="dots">${p.box.map(b => `<li>${esc(b)}</li>`).join('')}</ul></div>
  <div><h2>Thông số</h2><table class="tb spec"><tbody>${Object.entries({ ...p.specs, ...(p.real ? {} : { 'Khối lượng đóng gói': p.kg.toLocaleString('vi-VN') + ' kg' }), 'Xuất xứ': 'Trung Quốc', 'Bảo hành': p.war + ' tháng', ...(p.real ? {} : { 'MOQ nhập sỉ': p.moq + ' cái' }) }).map(([a, b]) => `<tr><th>${esc(a)}</th><td>${esc(b)}</td></tr>`).join('')}</tbody></table></div></section>
  ${p.guide ? `<section class="guide"><div><h2>Hướng dẫn sử dụng</h2><ol>${p.guide.map(s => `<li>${esc(s)}</li>`).join('')}</ol><h3>Lưu ý</h3><ul class="dots">${p.notes.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div><figure><img src="${p.guideImg || p.imgs[p.imgs.length - 1]}" width="640" height="640" alt="Cách dùng ${esc(p.name)}" loading="lazy"></figure></section><section><h2>Câu hỏi thường gặp</h2><div class="faq">${p.faq.map(([a, b]) => `<details open><summary>${esc(a)}</summary><p>${esc(b)}</p></details>`).join('')}</div></section>` : ''}
  <section class="combo"><h2>Mua kèm</h2><div>${shot(p, sel.c)}<span>+</span><a href="${purl(mate)}">${shot(mate)}</a><div><p>${esc(p.name)}</p><p><a href="${purl(mate)}">${esc(mate.name)}</a></p><p>Tổng: <b>${vnd(unitPrice(p, sel.o, 'le', 1) + mate.price)}</b></p><button class="btn dark" data-act="combo" data-id="${mate.id}" data-k="combo">Thêm cả hai vào giỏ</button></div></div></section>
  <section class="rev" id="danh-gia"><div><h2>Đánh giá</h2>${r.n ? `<p class="big-r"><b>${r.avg.toFixed(1)}</b>${stars(r.avg)}</p><p class="mut">${r.n} đánh giá.${p.real ? '' : ' Điểm và số lượt là dữ liệu mẫu.'}</p>` : '<p>Chưa có đánh giá. Bạn đã dùng sản phẩm này? Hãy là người đầu tiên chia sẻ.</p>'}
  <form data-form="review" class="form"><h3>Viết đánh giá</h3><label>Số sao<select name="stars">${[5, 4, 3, 2, 1].map(n => `<option>${n}</option>`).join('')}</select></label><label>Tên hiển thị<input name="name" required maxlength="40" value="${esc(S.addr?.name)}"></label><label>Nội dung<textarea name="text" required minlength="10" maxlength="600" rows="3"></textarea></label><button class="btn dark">Gửi đánh giá</button></form></div>
  <div>${[...mine.map(x => ({ ...x, mine: 1 })), ...(p.real ? [] : SAMPLE_REVIEWS)].map(x => `<article class="rv"><p><b>${esc(x.name)}</b> <span class="tag">${x.mine ? 'Bạn viết' : 'Đánh giá mẫu'}</span></p>${stars(x.stars)}${x.title ? `<h3>${esc(x.title)}</h3>` : ''}<p>${esc(x.text)}</p></article>`).join('')}</div></section></div>
  ${row('Sản phẩm tương tự', pals.slice(0, 7), link('tim', { cat: p.cat }))}
  <div class="mbar"><button class="btn dark" data-act="add">Thêm vào giỏ</button><button class="btn" data-act="buynow">Mua ngay ${vnd(u * sel.qty)}</button></div>`;
};

PAGES['yeu-thich'] = () => { const l = S.wish.map(byId).filter(Boolean); return l.length ? `<div class="wrap">${crumbs([['Yêu thích']])}<h1>Sản phẩm yêu thích</h1><div class="grid g5">${l.map(card).join('')}</div></div>` : empty('Chưa có sản phẩm yêu thích', 'Bấm hình trái tim trên sản phẩm để lưu lại.', '#/tim', 'Xem sản phẩm'); };

PAGES['nhap-hang'] = () => `<section class="page-h"><div class="wrap"><h1>Nhập hàng tận gốc từ Trung Quốc</h1><p>Từ xưởng đến kho của bạn, mỗi chặng đều có mốc theo dõi và mỗi khoản phí đều tách riêng.</p></div></section><div class="wrap">
  <h2>Quy trình 6 bước</h2>${wayHtml([['Gửi yêu cầu', 'Chọn hàng trên web hoặc gửi link 1688, Taobao, Tmall.'], ['Nhận báo giá', 'Báo giá gồm tiền hàng, phí mua hộ, cước và thuế dự kiến.'], [`Đặt cọc ${CONFIG.depositRate * 100}%`, 'Chốt mẫu, màu, số lượng rồi đặt cọc để mua hàng.'], ['Mua và kiểm hàng', 'Hàng về kho Quảng Châu, đếm số lượng và chụp ảnh ngoại quan.'], ['Vận chuyển, thông quan', 'Đóng kiện, khai báo và đưa hàng về kho Việt Nam.'], ['Giao và tất toán', 'Bạn kiểm hàng, thanh toán phần còn lại và nhận chứng từ.']])}
  <div class="two"><section class="box"><h2>Tính thử chi phí</h2><form class="form" data-form="calc" data-live="calc"><div class="f2"><label>Giá mỗi cái (tệ)<input name="cny" type="number" min="0" step="0.1" value="25"></label><label>Số lượng<input name="qty" type="number" min="1" value="100"></label><label>Cân nặng mỗi cái (kg)<input name="kg" type="number" min="0" step="0.01" value="0.3"></label><label>Ship nội địa TQ (tệ)<input name="ship" type="number" min="0" value="80"></label></div></form><div id="calc" aria-live="polite">${calcHtml(25, 100, .3, 80)}</div></section>
  <section class="box"><h2>Yêu cầu báo giá</h2><form class="form" data-form="quote"><label>Link sản phẩm hoặc mô tả hàng cần tìm<textarea name="item" required rows="3" maxlength="1000" placeholder="https://detail.1688.com/..."></textarea></label><div class="f2"><label>Số lượng<input name="qty" type="number" min="1" required value="100"></label><label>Giá mong muốn (không bắt buộc)<input name="target" type="number" min="0"></label><label>Họ tên<input name="name" required maxlength="60" autocomplete="name" value="${esc(S.addr?.name)}"></label><label>Số điện thoại<input name="phone" type="tel" required pattern="0[0-9]{9}" title="10 số, bắt đầu bằng 0" autocomplete="tel" value="${esc(S.addr?.phone)}"></label></div><label>Ghi chú (không bắt buộc)<textarea name="note" rows="2" maxlength="500"></textarea></label><button class="btn">Gửi yêu cầu</button></form></section></div>
  ${S.quotes.length ? `<section><h2>Yêu cầu của bạn</h2><table class="tb"><thead><tr><th>Mã</th><th>Hàng cần tìm</th><th>Số lượng</th><th>Trạng thái</th></tr></thead><tbody>${S.quotes.map(x => `<tr><td>${x.code}</td><td class="brk">${esc(x.item)}</td><td>${esc(x.qty)}</td><td>Chờ báo giá</td></tr>`).join('')}</tbody></table></section>` : ''}
  <h2>Câu hỏi thường gặp</h2><div class="faq">${[['Hàng về mất bao lâu?', 'Mức tham khảo là 12-20 ngày từ khi nhận cọc. Dịp Tết và mùa sale tháng 11 thường lâu hơn.'], ['Thuế tính thế nào?', 'Thuế nhập khẩu và VAT phụ thuộc mã HS của từng mặt hàng, nên được ghi riêng trong báo giá.'], ['Nhận hàng lỗi hoặc thiếu thì sao?', 'Quay video khi mở kiện và báo trong 3 ngày. Hàng thiếu, sai mẫu hoặc lỗi sẽ được bù hoặc hoàn tiền phần tương ứng.'], ['Có đặt mẫu trước được không?', 'Được. Mua lẻ một sản phẩm có sẵn để kiểm tra chất lượng trước khi nhập số lượng lớn.']].map(([a, b]) => `<details><summary>${a}</summary><p>${b}</p></details>`).join('')}</div></div>`;
function calcHtml(cny, qty, kg, ship) {
  const g = cny * qty * CONFIG.cnyRate, s = ship * CONFIG.cnyRate, f = (g + s) * CONFIG.serviceFee, w = Math.ceil(kg * qty - 1e-9), v = w * CONFIG.freightPerKg, t = g + s + f + v;
  return `<table class="tb sum"><tbody>${[[`Tiền hàng (${vnd(CONFIG.cnyRate)}/tệ)`, g], ['Ship nội địa Trung Quốc', s], [`Phí mua hộ ${CONFIG.serviceFee * 100}%`, f], [`Cước về Việt Nam (${w} kg)`, v]].map(([a, b]) => `<tr><td>${a}</td><td>${vnd(b)}</td></tr>`).join('')}<tr class="tt"><td>Tổng dự kiến</td><td>${vnd(t)}</td></tr><tr><td>Giá vốn mỗi cái</td><td><b>${vnd(qty ? t / qty : 0)}</b></td></tr></tbody></table><p class="mut">Chưa gồm thuế nhập khẩu và VAT. Tỷ giá và mức phí là số mẫu.</p>`;
}

PAGES['gioi-thieu'] = () => `<section class="page-h"><div class="wrap"><h1>Từ xưởng sản xuất đến căn phòng của bạn</h1><p>GIGI SHANG bán phụ kiện công nghệ, đèn LED trang trí và thiết bị thông minh cho gia đình Việt, đồng thời nhập hàng số lượng lớn cho cửa hàng và đại lý.</p></div></section><div class="wrap about">
  <section class="two"><div><h2>Câu chuyện</h2><p>GIGI SHANG bắt đầu từ một câu hỏi đơn giản: vì sao cùng một sợi cáp, cùng một chiếc đèn, giá ở xưởng và giá ở cửa hàng lại cách nhau nhiều đến vậy?</p><p>Phần lớn khoảng cách nằm ở các tầng trung gian. Chúng tôi chọn làm việc thẳng với xưởng, gom đơn để giảm cước, rồi công khai giá theo số lượng để người mua một chiếc và người mua một nghìn chiếc đều biết mình trả cho điều gì.</p></div><div class="about-m">${logoFull('#0d0d0e')}<p>Hai chữ G trong ô đỏ bo góc: một chữ cho nơi làm ra sản phẩm, một chữ cho nơi sản phẩm được dùng.</p></div></section>
  <section class="two"><div><h2>Sứ mệnh</h2><p>Đưa đồ công nghệ hữu ích đến mọi nhà với giá gần nhất với giá xưởng.</p></div><div><h2>Tầm nhìn</h2><p>Trở thành cầu nối nguồn hàng mà cửa hàng nhỏ ở Việt Nam tin dùng đầu tiên khi muốn nhập hàng.</p></div></section>
  <section><h2>Bốn nguyên tắc làm việc</h2><div class="val">${[['Nói đúng về sản phẩm', 'Thông số nào chưa kiểm chứng thì không đưa lên trang bán hàng.'], ['Giá rõ từng khoản', 'Tiền hàng, cước, phí dịch vụ và thuế luôn được tách riêng.'], ['Kiểm trước khi giao', 'Đếm số lượng và xem ngoại quan trước khi kiện hàng rời kho.'], ['Sai thì sửa', 'Hàng lỗi được đổi hoặc hoàn tiền theo chính sách đã công bố.']].map(([a, b]) => `<div><h3>${a}</h3><p>${b}</p></div>`).join('')}</div></section>
  <section class="two"><div><h2>Chúng tôi chọn hàng thế nào</h2><ul class="dots"><li>So sánh nhiều xưởng cho cùng một mặt hàng</li><li>Đặt mẫu và dùng thử trước khi nhập</li><li>Đối chiếu chứng từ của lô hàng với thông số công bố</li><li>Ghi lại tỷ lệ lỗi để quyết định có nhập tiếp hay không</li></ul></div><div><h2>Phục vụ ai</h2><ul class="dots"><li>Người mua lẻ cho nhà và góc làm việc</li><li>Cửa hàng phụ kiện, đại lý và người bán online</li><li>Quán cà phê, studio, homestay cần đèn trang trí</li><li>Doanh nghiệp đặt quà tặng số lượng lớn</li></ul></div></section>
  <section class="box"><h2>Thông tin doanh nghiệp</h2><table class="tb spec"><tbody>${[['Tên công ty', CONFIG.company], ['Mã số thuế', CONFIG.taxId], ['Địa chỉ', CONFIG.address], ['Hotline', CONFIG.hotline], ['Email', CONFIG.email]].map(([a, b]) => `<tr><th>${a}</th><td>${esc(b)}</td></tr>`).join('')}</tbody></table></section></div>`;

const POLICY = {
  'doi-tra': ['Đổi trả', [['Thời hạn', 'Hàng lẻ được đổi trả trong 7 ngày từ khi nhận nếu lỗi, sai mẫu hoặc thiếu phụ kiện.'], ['Điều kiện', 'Sản phẩm còn đủ hộp và phụ kiện, không rơi vỡ hay vào nước. Nên quay video khi mở hàng.'], ['Hàng nhập sỉ', 'Báo lỗi hoặc thiếu trong 3 ngày từ khi nhận kiện. Phần lỗi được bù hàng hoặc hoàn tiền. Không áp dụng đổi trả vì đổi ý sau khi xưởng đã xuất hàng.'], ['Hoàn tiền', 'Hoàn qua phương thức đã thanh toán trong 3-7 ngày làm việc sau khi nhận lại hàng.']]],
  'bao-hanh': ['Bảo hành', [['Thời gian', 'Từ 3 đến 24 tháng tùy sản phẩm, ghi rõ ở mục Thông số.'], ['Được bảo hành', 'Lỗi linh kiện và lỗi sản xuất trong điều kiện dùng bình thường.'], ['Không bảo hành', 'Rơi vỡ, vào nước ngoài mức cho phép, cháy do sai nguồn điện, tự ý tháo sửa.'], ['Cách gửi', 'Cung cấp mã đơn hàng cho bộ phận hỗ trợ để nhận hướng dẫn gửi máy.']]],
  'van-chuyen': ['Vận chuyển', [['Hàng có sẵn', `Giao tiêu chuẩn 2-4 ngày, phí ${vnd(CONFIG.shipStandard)}, miễn phí từ ${vnd(CONFIG.freeShipFrom)}. Giao nhanh 1-2 ngày, phí ${vnd(CONFIG.shipFast)}.`], ['Hàng nhập', `Dự kiến 12-20 ngày. Cước ${vnd(CONFIG.freightPerKg)}/kg, làm tròn lên theo kg cho cả đơn.`], ['Kiểm hàng', 'Bạn được kiểm tra bên ngoài kiện hàng trước khi thanh toán.']]],
  'bao-mat': ['Bảo mật thông tin', [['Bản demo này', 'Địa chỉ, giỏ hàng và đơn hàng chỉ lưu trong trình duyệt của bạn, không gửi đi đâu.'], ['Khi mở bán', 'Thông tin chỉ dùng để xử lý đơn, giao hàng và bảo hành. Cần cập nhật mục này theo hệ thống và đối tác thực tế.']]]
};
PAGES['chinh-sach'] = ([k = 'doi-tra']) => { const x = POLICY[k]; if (!x) return PAGES[404](); return `<div class="wrap">${crumbs([['Chính sách'], [x[0]]])}<div class="pol"><nav aria-label="Chính sách">${Object.entries(POLICY).map(([i, v]) => `<a href="${link('chinh-sach/' + i)}" ${i === k ? 'aria-current="page"' : ''}>${v[0]}</a>`).join('')}</nav><article><h1>${x[0]}</h1>${x[1].map(([a, b]) => `<h2>${a}</h2><p>${b}</p>`).join('')}</article></div></div>`; };
PAGES[404] = () => empty('Không tìm thấy trang này', 'Đường dẫn có thể đã đổi hoặc sản phẩm không còn bán.', '#/', 'Về trang chủ');
