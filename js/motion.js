/* Chuyển động trang chủ theo chuột và tay cuộn.
   Cách chạy: mỗi hiệu ứng có một đích (goal) và một giá trị hiện tại; mỗi khung hình giá trị đuổi theo đích một đoạn,
   nên lúc nào cũng êm. Đứng yên thì dừng hẳn, không tốn máy. Không chiếm quyền cuộn của trình duyệt. */
const clamp1 = v => Math.min(1, Math.max(0, v)), mix = (a, b, t) => a + (b - a) * t;
const ease = (a, b, p) => { const t = clamp1((p - a) / (b - a)); return t * t * (3 - 2 * t); };
const fanOn = () => matchMedia('(min-width: 861px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)').matches;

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

/* Phần tử đang ở đâu trong màn hình: -1 vừa ló ở đáy, 0 ở giữa, 1 vừa khuất phía trên. Ở ngoài màn hình thì bỏ qua */
const place = el => () => { const b = el.getBoundingClientRect(), v = innerHeight; if (b.bottom < -200 || b.top > v + 200) return null; return Math.max(-1, Math.min(1, (v / 2 - b.top - b.height / 2) / ((v + b.height) / 2))); };

let cmpAt = null; // vị trí khung so sánh khách để lại, giữ nguyên khi trang vẽ lại

function motion() {
  moves = []; cancelAnimationFrame(moveRaf); moveRaf = 0; $('#cur')?.classList.remove('on');
  if (!$('.bh')) return;
  const calm = still.matches;

  bots(); // mắt chậu robot nhìn theo con trỏ, câu chuyện đổi mặt theo tay cuộn

  /* Tết và ô nhu cầu: ảnh trôi chậm hơn khung, ảnh nhỏ trôi nhanh hơn, tạo chiều sâu */
  if (!calm) {
    document.querySelectorAll('.tet-p').forEach(e => follow(place(e), v => { e.style.setProperty('--q', v.toFixed(4)); }, 8));
    document.querySelectorAll('.need-i').forEach(e => follow(place(e), v => { e.style.setProperty('--q', v.toFixed(4)); }, 8));
  }

  /* Hàng cao cấp: xấp thẻ úp xòe ra rồi lần lượt lật mặt */
  const pre = $('.pre'), cells = [...document.querySelectorAll('.pre-i')];
  if (fanOn()) {
    const line = $('.pre-l path');
    follow(() => { const b = pre.getBoundingClientRect(); return clamp1((90 - b.top) / (b.height - innerHeight)); }, p => {
      const step = cells[1].offsetLeft - cells[0].offsetLeft, s = ease(.04, .46, p);
      cells.forEach((c, i) => {
        const o = i - 1.5, f = ease(.32 + i * .09, .56 + i * .09, p);
        c.firstChild.style.transform = p > .995 ? '' : `translate3d(${(-o * step * (1 - s) + o * 24 * (1 - s)).toFixed(1)}px,${((1 - s) * Math.abs(o) * 12 - Math.sin(Math.PI * f) * 10).toFixed(1)}px,0) rotate(${(o * mix(6, 1.6 * (1 - f), s)).toFixed(2)}deg) perspective(1500px) rotateY(${(-180 * (1 - f)).toFixed(1)}deg)`;
        c.classList.toggle('act', f > .5); c.classList.toggle('live', f > .97);
      });
      line.style.strokeDashoffset = (1 - ease(0, .9, p)).toFixed(4);
    }, 8);
    pre.addEventListener('focusin', () => { const b = pre.getBoundingClientRect(), end = b.top + scrollY + b.height - innerHeight; if (document.activeElement.matches(':focus-visible') && Math.abs(scrollY - end) > 40) scrollTo({ top: end, behavior: 'smooth' }); });
  } else cells.forEach(c => { c.firstChild.style.transform = ''; c.classList.add('live'); });

  /* Chữ sáng dần từng từ */
  document.querySelectorAll('.say').forEach(h => {
    const w = [...h.children]; if (calm) return;
    follow(() => { const b = h.getBoundingClientRect(), v = innerHeight; return clamp1((v * .92 - b.top) / (v * .42)); }, p => w.forEach((e, i) => { e.style.opacity = (.2 + .8 * ease(i / w.length * .75, i / w.length * .75 + .25, p)).toFixed(3); }), 10);
  });

  /* So tắt đèn, bật đèn: cuộn tới thì đèn tự bật dần, sau đó theo tay khách */
  const cmp = $('.cmp'), range = cmp.querySelector('input');
  const auto = () => { if (calm) return .3; const b = cmp.getBoundingClientRect(), v = innerHeight; return mix(.92, .3, ease(.1, .75, (v - b.top) / (v * .5 + b.height))); };
  const bar = follow(() => cmpAt ?? auto(), v => { cmp.style.setProperty('--c', v.toFixed(4)); }, 9);
  range.value = Math.round(bar.v * 100);
  range.oninput = () => { cmpAt = range.value / 100; if (calm) bar.draw(bar.v = cmpAt); wake(); };
  cmp.onpointermove = e => { if (e.pointerType !== 'mouse') return; const b = cmp.getBoundingClientRect(); cmpAt = Math.min(.97, Math.max(.03, (e.clientX - b.left) / b.width)); range.value = Math.round(cmpAt * 100); if (calm) bar.draw(bar.v = cmpAt); wake(); };
  wake();
}

/* Thẻ cao cấp nghiêng theo chuột, vệt sáng chạy theo; nút chính hút nhẹ về phía con trỏ; nhãn tròn đi theo trên ảnh lớn */
let tagEl = null, curX = 0, curY = 0, curTo = [0, 0], curRaf = 0, leaned = null;
function stepCur() { curX = mix(curX, curTo[0], .2); curY = mix(curY, curTo[1], .2); tagEl.style.translate = `${curX.toFixed(1)}px ${curY.toFixed(1)}px`; curRaf = Math.abs(curX - curTo[0]) + Math.abs(curY - curTo[1]) > .3 ? requestAnimationFrame(stepCur) : 0; }
function letGo() { if (!leaned) return; leaned.style.cssText = leaned.style.cssText.replace(/--(rx|ry|gx|gy|tx|ty):[^;]*;?/g, ''); leaned = null; }
document.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse' || !mouse.matches || still.matches) return;
  const t = e.target.closest('.pre-i.live,.btn.go'); if (t !== leaned) letGo();
  if (t) {
    leaned = t; const b = (t.classList.contains('btn') ? t : t.querySelector('.pre-c')).getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5, set = (n, v) => t.style.setProperty(n, v);
    if (t.classList.contains('btn')) { set('--tx', (x * 8).toFixed(1) + 'px'); set('--ty', (y * 6).toFixed(1) + 'px'); }
    else { set('--ry', (x * 13).toFixed(2) + 'deg'); set('--rx', (-y * 11).toFixed(2) + 'deg'); set('--gx', ((x + .5) * 100).toFixed(1) + '%'); set('--gy', ((y + .5) * 100).toFixed(1) + '%'); }
  }
  const c = e.target.closest('[data-cur]');
  if (c) {
    if (!tagEl) { tagEl = document.createElement('div'); tagEl.id = 'cur'; tagEl.setAttribute('aria-hidden', 'true'); document.body.append(tagEl); }
    if (!tagEl.classList.contains('on')) { curX = e.clientX; curY = e.clientY; tagEl.innerHTML = `<b>${c.dataset.cur}</b>`; tagEl.classList.add('on'); }
    curTo = [e.clientX, e.clientY]; curRaf ||= requestAnimationFrame(stepCur);
  } else tagEl?.classList.remove('on');
});
document.documentElement.addEventListener('pointerleave', () => { letGo(); tagEl?.classList.remove('on'); });
addEventListener('scroll', () => tagEl?.classList.remove('on'), { passive: true });
