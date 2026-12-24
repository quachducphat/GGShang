const modeTag = l => `<span class="tag ${l.mode === 'si' ? 'red' : ''}">${l.mode === 'si' ? 'Nhập sỉ' : 'Hàng có sẵn'}</span>`;
const lineSub = l => [l.c, l.o].filter(Boolean).map(esc).join(', ');
function sumTable(t, coupon, full) {
  const rows = [];
  if (t.le) rows.push(['Hàng có sẵn', vnd(t.le)]);
  if (t.discount) rows.push([`Mã ${coupon}`, '-' + vnd(t.discount)]);
  if (t.le) rows.push(['Phí giao hàng', t.shipFee ? vnd(t.shipFee) : 'Miễn phí']);
  if (t.si) rows.push(['Hàng nhập sỉ', vnd(t.si)], [`Cước nhập (${t.kg} kg)`, vnd(t.freight)]);
  return `<table class="tb sum"><tbody>${rows.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}<tr class="tt"><td>Tổng cộng</td><td>${vnd(t.total)}</td></tr>${full ? `<tr><td>Trả trước</td><td><b>${vnd(t.dueNow)}</b></td></tr><tr><td>Trả khi nhận hàng</td><td><b>${vnd(t.later)}</b></td></tr>` : ''}</tbody></table>${t.si ? '<p class="mut">Hàng nhập chưa gồm thuế nhập khẩu và VAT, sẽ xác nhận trong báo giá.</p>' : ''}`;
}
PAGES['gio-hang'] = () => {
  const on = S.cart.filter(l => !l.later), later = S.cart.filter(l => l.later);
  if (!S.cart.length) return empty('Giỏ hàng đang trống', 'Chọn vài món cho góc làm việc hoặc căn phòng của bạn.', '#/tim', 'Xem sản phẩm');
  const t = totals(on);
  const line = l => { const p = byId(l.id), k = esc(lineKey(l)), u = unitPrice(p, l.o, l.mode, l.qty); return `<li class="ln"><a href="${purl(p)}">${shot(p, l.c)}</a><div><a class="card-t" href="${purl(p)}">${esc(p.name)}</a><p class="mut">${lineSub(l)}</p>${modeTag(l)}
  <div class="ln-a">${l.later ? '' : `<div class="qty"><button data-act="cq" data-l="${k}" data-d="-1" data-k="-${k}" aria-label="Giảm">−</button><input type="number" value="${l.qty}" data-ch="cqty" data-l="${k}" data-k="n${k}" aria-label="Số lượng"><button data-act="cq" data-l="${k}" data-d="1" data-k="+${k}" aria-label="Tăng">+</button></div>`}<button class="lk" data-act="later" data-l="${k}">${l.later ? 'Chuyển vào giỏ' : 'Để mua sau'}</button><button class="lk" data-act="del" data-l="${k}">Xóa</button></div>${l.mode === 'si' ? `<p class="mut">Tối thiểu ${p.moq} cái</p>` : ''}</div><div class="ln-p"><b>${vnd(u * l.qty)}</b><span class="mut">${vnd(u)} / cái</span></div></li>`; };
  return `<div class="wrap"><h1>Giỏ hàng</h1><div class="co"><div>${on.length ? `<ul class="lns">${on.map(line).join('')}</ul>` : '<p>Không có sản phẩm nào sẵn sàng đặt.</p>'}${later.length ? `<h2>Để mua sau</h2><ul class="lns">${later.map(line).join('')}</ul>` : ''}</div>
  ${on.length ? `<aside class="box side"><h2>Tạm tính</h2>${shipBar(t.le)}${sumTable(t, S.coupon)}<a class="btn" href="${link('thanh-toan/1')}" data-act="cartco">Tiến hành đặt hàng</a></aside>` : ''}</div></div>`;
};

const STEPS = ['Địa chỉ', 'Vận chuyển', 'Thanh toán', 'Xác nhận'];
const PAYS = { cod: ['Thanh toán khi nhận hàng (COD)', 'Trả tiền mặt hoặc chuyển khoản cho người giao.'], bank: ['Chuyển khoản ngân hàng', 'Thông tin tài khoản hiện sau khi đặt hàng.'], wallet: ['Ví điện tử / QR', 'Mô phỏng. Cần nối cổng thanh toán khi mở bán.'] };
const coLines = () => S.buy ? [S.buy] : S.cart.filter(l => !l.later);
const addrFields = (a = S.addr || {}) => `<div class="f2"><label>Họ tên<input name="name" required maxlength="60" autocomplete="name" value="${esc(a.name)}"></label><label>Số điện thoại<input name="phone" type="tel" required pattern="0[0-9]{9}" title="10 số, bắt đầu bằng 0" autocomplete="tel" value="${esc(a.phone)}"></label><label>Tỉnh / thành phố<select name="city" required><option value="">Chọn</option>${CITIES.map(c => `<option ${c === a.city ? 'selected' : ''}>${c}</option>`).join('')}</select></label><label>Phường / xã<input name="ward" required maxlength="60" value="${esc(a.ward)}"></label></div><label>Số nhà, tên đường<input name="street" required maxlength="120" autocomplete="street-address" value="${esc(a.street)}"></label><label>Ghi chú giao hàng (không bắt buộc)<input name="note" maxlength="200" value="${esc(a.note)}"></label>`;
const addrText = a => `<b>${esc(a.name)}</b>, ${esc(a.phone)}<br>${esc([a.street, a.ward, a.city].join(', '))}${a.note ? `<br><span class="mut">Ghi chú: ${esc(a.note)}</span>` : ''}`;
const radio = (n, v, on, t, d, pr = '') => `<label class="opt-r"><input type="radio" name="${n}" value="${v}" data-ch="co" data-k="${n}${v}" ${on ? 'checked' : ''}><span><b>${t}</b><small>${d}</small></span><em>${pr}</em></label>`;

PAGES['thanh-toan'] = ([s = '1']) => {
  const L = coLines(); if (!L.length) return empty('Chưa có gì để đặt', 'Giỏ hàng đang trống.', '#/tim', 'Xem sản phẩm');
  let n = Math.min(4, Math.max(1, +s || 1)); if (!S.addr) n = 1;
  const t = totals(L), next = (i, txt) => `<div class="acts">${i > 2 ? `<a class="btn line" href="${link('thanh-toan/' + (i - 2))}">Quay lại</a>` : ''}<a class="btn" href="${link('thanh-toan/' + i)}">${txt}</a></div>`;
  const body = [
    () => `<h1>Giao hàng đến đâu?</h1><form class="form" data-form="coaddr">${addrFields()}<button class="btn">Tiếp tục chọn vận chuyển</button></form>`,
    () => `<h1>Cách vận chuyển</h1>${t.le ? `<h2 class="h3">Hàng có sẵn</h2>${radio('ship', 'std', S.co.ship === 'std', 'Giao tiêu chuẩn', '2-4 ngày', t.le >= CONFIG.freeShipFrom ? 'Miễn phí' : vnd(CONFIG.shipStandard))}${radio('ship', 'fast', S.co.ship === 'fast', 'Giao nhanh', '1-2 ngày', vnd(CONFIG.shipFast))}` : ''}${t.si ? `<h2 class="h3">Hàng nhập từ Trung Quốc</h2><div class="opt-r"><span><b>Đường bộ Quảng Châu - Việt Nam</b><small>12-20 ngày từ khi nhận cọc, ${t.kg} kg</small></span><em>${vnd(t.freight)}</em></div>` : ''}${next(3, 'Tiếp tục thanh toán')}`,
    () => `<h1>Cách thanh toán</h1>${Object.entries(PAYS).map(([k, v]) => radio('pay', k, S.co.pay === k, v[0], v[1])).join('')}${t.si ? `<p class="note">Đơn có hàng nhập nên cần chuyển khoản trước <b>${vnd(t.deposit)}</b> tiền cọc (${CONFIG.depositRate * 100}%), kể cả khi chọn COD.</p>` : ''}
    <form class="cp" data-form="coupon"><label>Mã giảm giá<input name="code" value="${esc(S.coupon)}" placeholder="GIGI10"></label><button class="btn line">Áp dụng</button></form><p class="mut">Mã dùng thử: ${Object.entries(CONFIG.coupons).map(([k, v]) => `<b>${k}</b> (${v.label.toLowerCase()})`).join(', ')}.</p>${next(4, 'Xem lại đơn hàng')}`,
    () => `<h1>Xem lại và đặt hàng</h1><dl class="rvw"><div><dt>Giao đến</dt><dd>${addrText(S.addr)}</dd><a href="${link('thanh-toan/1')}">Đổi</a></div><div><dt>Vận chuyển</dt><dd>${[t.le && (S.co.ship === 'fast' ? 'Giao nhanh 1-2 ngày' : 'Giao tiêu chuẩn 2-4 ngày'), t.si && 'Hàng nhập 12-20 ngày'].filter(Boolean).join('<br>')}</dd><a href="${link('thanh-toan/2')}">Đổi</a></div><div><dt>Thanh toán</dt><dd>${PAYS[S.co.pay][0]}</dd><a href="${link('thanh-toan/3')}">Đổi</a></div></dl><ul class="lns">${L.map(l => miniLine(l)).join('')}</ul>
    <form data-form="place"><label class="ck"><input type="checkbox" required>Tôi đồng ý với <a href="${link('chinh-sach/doi-tra')}">chính sách đổi trả</a> và <a href="${link('chinh-sach/van-chuyen')}">vận chuyển</a>.</label><div class="acts"><a class="btn line" href="${link('thanh-toan/3')}">Quay lại</a><button class="btn">Đặt hàng, ${vnd(t.total)}</button></div></form>`
  ][n - 1]();
  return `<div class="wrap"><ol class="prog">${STEPS.map((x, i) => `<li class="${i + 1 < n ? 'done' : ''}" ${i + 1 === n ? 'aria-current="step"' : ''}>${i + 1 < n ? `<a href="${link('thanh-toan/' + (i + 1))}">${x}</a>` : x}</li>`).join('')}</ol><div class="co"><section class="box">${body}</section><aside class="box side"><h2>Đơn hàng</h2><ul class="mini">${L.map(l => `<li><span>${esc(byId(l.id).name)}<small class="mut">${lineSub(l)} x ${l.qty}</small></span></li>`).join('')}</ul>${sumTable(t, S.coupon, true)}</aside></div></div>`;
};
function miniLine(l) { const p = byId(l.id), u = l.price ?? unitPrice(p, l.o, l.mode, l.qty); return `<li class="ln sm">${p ? shot(p, l.c) : ''}<div><b>${esc(p ? p.name : l.name)}</b><p class="mut">${lineSub(l)} x ${l.qty}</p>${modeTag(l)}</div><div class="ln-p"><b>${vnd(u * l.qty)}</b></div></li>`; }

function placeOrder() {
  const L = coLines(); if (!L.length || !S.addr) return null;
  const d = new Date(), code = 'GS' + d.toISOString().slice(2, 10).replace(/-/g, '') + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
  const o = { code, at: d.toISOString(), addr: { ...S.addr }, co: { ...S.co }, coupon: S.coupon, t: totals(L), lines: L.map(l => ({ ...l, name: byId(l.id).name, price: unitPrice(byId(l.id), l.o, l.mode, l.qty) })), prog: { le: 0, si: 0 } };
  S.orders.unshift(o);
  if (S.buy) S.buy = null; else S.cart = S.cart.filter(l => l.later);
  S.coupon = ''; save(); return o;
}
const canCancel = o => !o.cancel && o.prog.le < 2 && o.prog.si < 2;
const flows = o => ['le', 'si'].filter(m => o.lines.some(l => l.mode === m));
const status = o => o.cancel ? 'Đã hủy' : flows(o).map(m => FLOW[m][o.prog[m]]).join(' / ');

PAGES['don-hang'] = ([code, fresh]) => {
  if (!code) return S.orders.length ? `<div class="wrap">${crumbs([['Đơn hàng']])}<h1>Đơn hàng của bạn</h1>${S.orders.map(o => `<article class="box ord"><header><div><small>Mã đơn</small><b>${o.code}</b></div><div><small>Ngày đặt</small><b>${new Date(o.at).toLocaleDateString('vi-VN')}</b></div><div><small>Tổng</small><b>${vnd(o.t.total)}</b></div><div><small>Trạng thái</small><b>${status(o)}</b></div><a class="btn line sm" href="${link('don-hang/' + o.code)}">Xem chi tiết</a></header><p>${o.lines.map(l => `${esc(l.name)} x ${l.qty}`).join('; ')}</p></article>`).join('')}</div>` : empty('Chưa có đơn hàng', 'Đơn bạn đặt trên trình duyệt này sẽ hiện ở đây.', '#/tim', 'Xem sản phẩm');
  const o = S.orders.find(x => x.code === code); if (!o) return PAGES[404]();
  return `<div class="wrap">${crumbs([['Đơn hàng', '#/don-hang'], [o.code]])}${fresh ? `<div class="okb">${icon('check')}<div><h1>Đã đặt hàng</h1><p>Mã đơn <b>${o.code}</b>. Theo dõi từng chặng ở bên dưới.</p></div></div>` : `<h1>Đơn ${o.code}</h1>`}
  <div class="co"><div>${o.cancel ? '<p class="note">Đơn đã được hủy.</p>' : flows(o).map(m => `<section class="box"><h2>${m === 'si' ? 'Hàng nhập từ Trung Quốc' : 'Hàng có sẵn'}</h2><ol class="track">${FLOW[m].map((s, i) => `<li class="${i < o.prog[m] ? 'done' : i === o.prog[m] ? 'done now' : ''}" ${i === o.prog[m] ? 'aria-current="step"' : ''}>${s}</li>`).join('')}</ol>${o.prog[m] < FLOW[m].length - 1 ? `<button class="lk" data-act="adv" data-code="${o.code}" data-m="${m}" data-k="adv${m}">Demo: chuyển sang bước tiếp theo</button>` : ''}</section>`).join('')}
  <section class="box"><h2>Sản phẩm</h2><ul class="lns">${o.lines.map(miniLine).join('')}</ul></section></div>
  <aside class="box side"><h2>Thanh toán</h2><p>${PAYS[o.co.pay][0]}</p>${sumTable(o.t, o.coupon, true)}${o.t.dueNow && !o.cancel ? `<div class="note"><b>Cần thanh toán trước ${vnd(o.t.dueNow)}</b><br>${esc(CONFIG.bank.name)}, ${esc(CONFIG.bank.number)}<br>${esc(CONFIG.bank.owner)}<br>Nội dung: ${o.code}<br><small>Bản demo, không chuyển tiền thật.</small></div>` : ''}<h2>Giao đến</h2><p>${addrText(o.addr)}</p><div class="acts col"><button class="btn dark" data-act="again" data-code="${o.code}">Mua lại</button>${canCancel(o) ? `<button class="btn line" data-act="cancel" data-code="${o.code}">Hủy đơn</button>` : ''}</div></aside></div></div>`;
};
