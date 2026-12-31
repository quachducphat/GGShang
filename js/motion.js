/* Chuyển động trang chủ theo chuột và tay cuộn.
   Cách chạy: mỗi hiệu ứng có một đích (goal) và một giá trị hiện tại; mỗi khung hình giá trị đuổi theo đích một đoạn,
   nên lúc nào cũng êm. Đứng yên thì dừng hẳn, không tốn máy. Không chiếm quyền cuộn của trình duyệt. */
const clamp1 = v => Math.min(1, Math.max(0, v)), mix = (a, b, t) => a + (b - a) * t;

let moves = [], moveRaf = 0, moveLast = 0;
function frame(now) {
  const k = Math.min(.05, (now - moveLast) / 1000); moveLast = now; moveRaf = 0;
  const goals = moves.map(m => m.goal()); let busy = false; // đọc hết vị trí trước rồi mới vẽ, tránh giật
  moves.forEach((m, i) => {
    const g = goals[i]; if (g === null || g === m.v) return;
    m.v = Math.abs(g - m.v) < m.eps ? g : mix(m.v, g, 1 - Math.exp(-k * m.speed)); m.draw(m.v); if (m.v !== g) busy = true;
  });
  if (busy) moveRaf = requestAnimationFrame(frame);
}
const wake = () => { if (!moveRaf && moves.length) { moveLast = performance.now(); moveRaf = requestAnimationFrame(frame); } };
function follow(goal, draw, speed = 9, eps = .0006) { const m = { goal, draw, speed, eps, v: goal() ?? 0 }; draw(m.v); moves.push(m); return m; }
addEventListener('scroll', wake, { passive: true }); addEventListener('resize', wake);

function motion() {
  moves = []; cancelAnimationFrame(moveRaf); moveRaf = 0;

  bots(); // mắt Gigi và chậu robot nhìn theo con trỏ

  wake();
}

/* Đèn Tết có quầng sáng chạy theo chuột */
let leaned = null;
function letGo() { if (!leaned) return; leaned.style.cssText = leaned.style.cssText.replace(/--(gx|gy):[^;]*;?/g, ''); leaned = null; }
document.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse' || !mouse.matches || still.matches) return;
  const t = e.target.closest('.t5-i.on'); if (t !== leaned) letGo();
  if (t) {
    leaned = t; const b = t.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5, set = (n, v) => t.style.setProperty(n, v);
    set('--gx', ((x + .5) * 100).toFixed(1) + '%'); set('--gy', ((y + .5) * 100).toFixed(1) + '%');
  }
});
document.documentElement.addEventListener('pointerleave', letGo);
