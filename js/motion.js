/* Mắt GiGi và chậu robot nhìn theo con trỏ.
   Cứ 90ms mới tính một lần, phần đưa mắt tới nơi để CSS lo (transition ở .g-p và .pu), nên rê chuột không bắt máy vẽ lại từng khung hình.
   Đang lướt trang thì mắt nghỉ, con nào ở ngoài màn hình thì bỏ qua. */
let eyes = [], ptr = null, eyeT = 0;
function gaze() {
  eyeT = 0; const at = eyes.map(e => e.getBoundingClientRect()); // đọc hết vị trí trước rồi mới vẽ
  at.forEach((r, i) => {
    if (r.bottom < 0 || r.top > innerHeight || !r.width) return;
    let x = -.5, y = .15; if (ptr) { x = ptr[0] - r.left - r.width / 2; y = ptr[1] - r.top - r.height * .65; const far = Math.max(260, Math.hypot(x, y)); x /= far; y /= far; }
    const s = eyes[i].querySelector('.face,.gigi-s').style; s.setProperty('--ex', (x * 5.6).toFixed(2) + 'px'); s.setProperty('--ey', (y * 5).toFixed(2) + 'px');
  });
}
['pointermove', 'pointerdown'].forEach(n => document.addEventListener(n, e => { ptr = [e.clientX, e.clientY]; eyeT ||= setTimeout(gaze, 90); }, { passive: true }));
['scroll', 'resize'].forEach(n => addEventListener(n, () => { clearTimeout(eyeT); eyeT = setTimeout(gaze, 150); }, { passive: true }));

/* Gọi sau mỗi lần vẽ lại trang */
function motion() { bots(); eyes = still.matches ? [] : [...document.querySelectorAll('.bot,.gigi:not(.nw-g)')]; gaze(); }
