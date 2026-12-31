/* Khuyến mãi có chuyển động và linh vật GiGi chạy theo tay cuộn.
   Mọi con số ở đây đều tính từ mã giảm giá và phí giao trong config.js, không ghi tay. */
/* Dòng khuyến mãi trên cùng, lần lượt từng tin */
let newsAt = 0;
const news = () => [
  tetOn() && `<b>${L(`Còn ${tetDays()} ngày tới ${TET.name}.`, `${tetDays()} days to ${TET.name}.`)}</b> ${tetBy() ? tetBy().replace(/ (để nhận|to receive).*/, '<span class="hide-s">$&</span>') + '.' : ''}`,
  hasCode() ? `<b>${L(`Đã gài mã ${CODE}.`, `${CODE} is on.`)}</b> ${L('Vào giỏ là tự trừ.', 'It comes off in your cart.')}` : `<b>${L('Giảm 10% hàng lẻ.', '10% off.')}</b> <button class="lk" data-act="takecode" data-k="news">${L(`Lấy mã ${CODE}`, `Get code ${CODE}`)}</button>`,
  `<b>${L('Miễn phí giao', 'Free delivery')}</b> ${L('cho đơn từ', 'over')} ${money(CONFIG.freeShipFrom)}.`
].filter(Boolean);
const newsHtml = () => { const l = news(); newsAt %= l.length; return `<div class="tet-s">${l.map((t, i) => `<p class="${i === newsAt ? 'on' : ''}" ${i === newsAt ? '' : 'inert'}>${gigiPic(['happy', 'wink', 'look'][i % 3], 'nw-g')}<span>${t}</span></p>`).join('')}<i class="nw-b"></i></div>`; };
setInterval(() => {
  const b = document.querySelector('.tet-s'); if (!b || document.hidden || b.matches(':hover,:focus-within')) return;
  const l = [...b.querySelectorAll('p')]; newsAt = (newsAt + 1) % l.length; l.forEach((p, i) => { p.className = i === newsAt ? 'on' : ''; p.inert = i !== newsAt; }); const i = b.lastElementChild; i.replaceWith(i.cloneNode());
}, 5000);

/* Pháo giấy và cánh đào bung ra từ một điểm */
function burst(x, y, n = 26, far = 170) {
  if (still.matches) return;
  const box = document.createElement('div'); box.className = 'bst'; box.setAttribute('aria-hidden', 'true'); (document.querySelector('dialog[open]') || document.body).append(box);
  for (let i = 0; i < n; i++) {
    const e = document.createElement('i'), a = i / n * 6.283 + Math.random() * .4, d = far * (.45 + Math.random() * .55); e.className = 'k' + i % 4; e.style.left = x + 'px'; e.style.top = y + 'px'; box.append(e);
    e.animate([{ transform: 'translate(-50%,-50%) scale(.2)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px) rotate(${i * 47}deg)`, opacity: 1, offset: .45, easing: 'ease-in' }, { transform: `translate(${Math.cos(a) * d * 1.1}px,${Math.sin(a) * d + 150}px) rotate(${i * 90}deg)`, opacity: 0 }], { duration: 1300 + Math.random() * 500, easing: 'cubic-bezier(.1,.8,.3,1)', fill: 'forwards' });
  }
  setTimeout(() => box.remove(), 1900);
}
const midOf = e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

function takeCode(b) {
  const [x, y] = midOf(b), dlg = $('#dlg'); S.coupon = CODE; save(); if (dlg.open) dlg.close();
  render(); burst(x, y); const li = document.createElement('div'); li.innerHTML = seal(10); fly({ node: li, r: { left: x - 26, top: y - 26, width: 52, height: 52 } }); document.documentElement.classList.add('got'); setTimeout(() => document.documentElement.classList.remove('got'), 900);
  toast(L(`Đã gài mã ${CODE}. Vào giỏ hàng là tự trừ.`, `${CODE} is on. It comes off in your cart.`)); say(L('Con lì xì cô chú nè!', 'A little something for you!'), 'happy');
}
/* Bóc lì xì: bao rung, nắp mở, thiệp trồi lên */
function openLixi() {
  openDlg(`<div class="lx"><h2>${L('Con lì xì cô chú', 'A red envelope from GiGi')}</h2><div class="lx-e" aria-hidden="true"><div class="lx-c"><b>-10%</b><span>${CODE}</span></div><i class="lx-f"></i><i class="lx-b">${logoMark('transparent')}</i>${gigiPic('happy', 'lx-g')}</div>
  <p>${codeText()}.</p>${hasCode() ? `<p class="ok">${L('Con gài sẵn mã vào giỏ hàng của cô chú rồi.', 'The code is already on your cart.')}</p><button class="btn" data-act="close">${L('Mua sắm tiếp', 'Keep shopping')}</button>` : `<button class="btn" data-act="takecode">${L('Dùng mã này', 'Use this code')}</button>`}</div>`, 'lx-d');
  setTimeout(() => { const e = $('.lx-e'); if (e) burst(...midOf(e), 34, 230); }, 900);
}

/* Giá chạy từ giá gốc xuống giá sau mã, mỗi con số chạy một lần khi hiện ra */
function counts(root) {
  if (still.matches) return;
  root.querySelectorAll('.ct').forEach(e => {
    const a = +e.dataset.a, b = +e.dataset.b, t0 = performance.now(); if (e.dataset.run || a === b) return; e.dataset.run = 1; e.style.minWidth = e.offsetWidth + 'px';
    const go = t => { const k = Math.min(1, Math.max(0, (t - t0 - 250) / 750)); e.textContent = money(k < 1 ? cent(a + (b - a) * (1 - (1 - k) ** 3)) : b); if (k < 1) requestAnimationFrame(go); else { e.style.minWidth = ''; e.parentNode.classList.add('hit'); } }; requestAnimationFrame(go);
  });
}

/* Linh vật GiGi: chạy trên vạch đỏ ở đáy màn hình, đi được bao nhiêu trang thì vạch dài bấy nhiêu */
const RIDE_KEY = 'gigishang.linhvat2'; // cho nghỉ chỉ tính trong lần ghé này, lần sau GiGi lại ra
let rideOffX = 0, rideTo = 0; // bước né sang bên khi đứng đúng chỗ có nút
const rideLo = () => innerWidth > 860 ? Math.max(0, Math.round(document.querySelector('.filters')?.getBoundingClientRect().right || 0)) : 0; // trang danh sách: GiGi đi bên phải cột lọc, không đè ô lọc
const rideHi = () => { const b = document.querySelector('#chat-b'); return b && b.offsetWidth ? b.getBoundingClientRect().left - 6 : innerWidth; }; // chừa chỗ cho nút Hỏi GiGi
let ride = null, rideAt = 0, rideV = 0, rideRaf = 0, rideIdle = 0, sayT = 0, rideOff = false; const told = new Set();
try { rideOff = sessionStorage.getItem(RIDE_KEY) === '0'; } catch { /* chế độ riêng tư */ }
function say(t, mood = 'look', ms = 3400) {
  if (!ride || ride.hidden || !ride.classList.contains('up')) return;
  const q = ride.querySelector('.rd-q'); q.firstChild.textContent = t; ride.classList.add('talk'); setMood(ride.querySelector('.bot'), mood);
  clearTimeout(sayT); sayT = setTimeout(() => { ride.classList.remove('talk'); ride.querySelector('.bot').dataset.mood = 'look'; }, ms);
}
const rideMax = () => Math.max(1, document.documentElement.scrollHeight - innerHeight);
/* Kích thước chỉ đo lại vài lần mỗi giây, không đo ở từng khung hình */
let rg = null; const rideGeo = () => { rg = { w: innerWidth, hi: rideHi(), lo: rideLo(), me: ride.offsetWidth, max: rideMax() }; };
function rideDraw() {
  if (!rg) rideGeo(); const { w, hi, lo, me } = rg, x = Math.max(lo, Math.min(hi - me, lo + rideAt * (hi - me - lo) + rideOffX)), b = ride.querySelector('.rd-m');
  ride.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`; ride.classList.toggle('flip', rideAt > .5);
  ride.previousElementSibling.style.transform = `scaleX(${((x + me / 2) / w).toFixed(4)})`;
  b.style.setProperty('--roll', (x * 7.5).toFixed(0) + 'deg'); b.style.setProperty('--lean', Math.max(-13, Math.min(13, rideV * 900)).toFixed(1) + 'deg');
}
function rideStep() {
  rideRaf = 0; const to = Math.min(1, Math.max(0, scrollY / (rg ||= (rideGeo(), rg)).max)), d = to - rideAt, was = rideAt;
  rideAt = Math.abs(d) < .0004 || still.matches ? to : rideAt + d * .13; rideV = still.matches ? 0 : (rideAt - was) * .5 + rideV * .5; if (Math.abs(rideV) < .00005) rideV = 0;
  const o = rideTo - rideOffX; rideOffX = Math.abs(o) < .5 || still.matches ? rideTo : rideOffX + o * .1;
  rideDraw(); if (rideAt !== to || rideV || rideOffX !== rideTo) rideRaf = requestAnimationFrame(rideStep);
}
function rideCheck() {
  if (!ride) return; const { name } = route(), home = !name;
  const off = rideOff || ['thanh-toan', 'gio-hang'].includes(name), up = !off && scrollY > (home ? innerHeight * .5 : 120);
  ride.hidden = ride.previousElementSibling.hidden = off; ride.classList.toggle('up', up); ride.inert = !up; ride.previousElementSibling.classList.toggle('up', up);
  if (off) return; const b = ride.querySelector('.bot'); if (b.dataset.mood === 'sleep') b.dataset.mood = 'look';
  ride.classList.remove('duck'); rideTo = 0; clearTimeout(rideDuck); rideDuck = setTimeout(rideHide, 1100);
  clearTimeout(rideIdle); rideIdle = setTimeout(() => { if (!ride.classList.contains('talk')) b.dataset.mood = 'sleep'; }, 9000);
  rideGeo(); rideRaf ||= requestAnimationFrame(rideStep); if (!up) return;
  for (const e of document.querySelectorAll('[data-say]')) { const r = e.getBoundingClientRect(), k = route().name + e.dataset.say; if (r.top < innerHeight * .55 && r.bottom > innerHeight * .45 && !told.has(k)) { told.add(k); say(e.dataset.say, e.dataset.mo || 'look'); break; } }
}
/* Dừng tay mà GiGi đang che nút hay chữ bấm được thì nó đi sang chỗ trống gần nhất. Hết chỗ trống mới thụp xuống một chút */
let rideDuck = 0;
function rideHide() {
  if (ride.hidden || !ride.classList.contains('up')) return; if (ride.classList.contains('talk')) { rideDuck = setTimeout(rideHide, 900); return; }
  const W = ride.offsetWidth, H = ride.offsetHeight || W, top = Math.min(innerHeight, ride.getBoundingClientRect().bottom) - H, lo = rideLo(), hi = rideHi(), base = lo + rideAt * (hi - W - lo);
  const busy = x => [[.2, .3], [.5, .3], [.8, .3], [.5, .55], [.15, .75], [.85, .75]].some(([a, b]) => document.elementsFromPoint(x + W * a, Math.min(innerHeight - 2, top + H * b)).some(e => !ride.contains(e) && e.closest('a,button,input,select,summary,label')));
  let go = busy(base) ? null : 0;
  for (let d = 24; go === null && d < innerWidth; d += 24) for (const x of [base + d, base - d]) if (go === null && x >= lo && x <= hi - W && !busy(x)) go = x - base;
  ride.classList.toggle('duck', go === null); rideTo = go || 0; rideRaf ||= requestAnimationFrame(rideStep);
}
document.addEventListener('toggle', e => { const g = e.target.closest?.('.ask')?.querySelector('.ask-g'); if (g) g.dataset.mood = document.querySelector('.ask details[open]') ? 'happy' : 'look'; }, true);
function rideInit() {
  const line = document.createElement('i'); line.id = 'rdl'; line.setAttribute('aria-hidden', 'true');
  ride = document.createElement('div'); ride.id = 'ride'; ride.innerHTML = `<p class="rd-q" role="status"><span></span></p><button class="rd-x" data-act="rideoff" aria-label="${L('Cho GiGi nghỉ', 'Hide the robot')}">${icon('close')}</button><div class="rd-m">${gigi({ act: 'ridepoke', label: L('GiGi, chạm để trò chuyện', 'GiGi the robot, tap to chat') })}</div>`;
  document.body.append(line, ride); rideCheck();
}
let rideWait = 0;
addEventListener('scroll', () => { if (!ride) return; if (!ride.hidden) rideRaf ||= requestAnimationFrame(rideStep); rideWait ||= setTimeout(() => { rideWait = 0; rideCheck(); }, 160); }, { passive: true }); addEventListener('resize', rideCheck);
const rideToggle = on => { rideOff = !on; try { sessionStorage.setItem(RIDE_KEY, on ? '1' : '0'); } catch { /* chế độ riêng tư */ } rideCheck(); footer(); };

Object.assign(BOTACT, {
  takecode: takeCode, lixi: openLixi, rideoff: () => { rideToggle(false); toast(L('GiGi đi nghỉ rồi. Muốn gọi lại thì bấm ở cuối trang.', 'GiGi is taking a break. Call it back at the bottom of the page.')); }, rideon: () => { rideToggle(true); say(L('Con quay lại rồi đây ạ.', 'I am back.'), 'happy'); },
  ridepoke: () => openChat()
});
