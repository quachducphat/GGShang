/* Hai thị trường: vn (Việt Nam, đồng) và au (Úc, đô la Úc). Ngôn ngữ chọn riêng, nên người Việt ở Úc vẫn đọc tiếng Việt và trả bằng AUD.
   Thứ tự chọn: khách đã tự chọn > múi giờ và ngôn ngữ của máy > thị trường của trang đang mở (window.MKT). */
const [MK, LG] = (() => {
  const page = globalThis.MKT || 'vn', own = page === 'au' ? 'en' : 'vi';
  if (typeof navigator === 'undefined') return [page, globalThis.LGG || own]; // lúc tạo trang cho Google
  let saved = {}; try { saved = JSON.parse(localStorage.getItem('gigishang.khu')) || {}; } catch { /* chế độ riêng tư */ }
  const bot = /bot|crawl|spider|slurp|externalhit/i.test(navigator.userAgent), lang = (navigator.language || '').slice(0, 2);
  let tz = ''; /* Windows ở Việt Nam hay báo múi giờ là Asia/Bangkok */ try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch { /* trình duyệt cũ */ }
  const here = bot ? page : /^(Australia\/|Antarctica\/Macquarie)/.test(tz) ? 'au' : /(Ho_Chi_Minh|Saigon|Bangkok)$/.test(tz) || lang === 'vi' ? 'vn' : 'au';
  const mk = ['vn', 'au'].includes(saved.mk) ? saved.mk : here;
  return [mk, ['vi', 'en'].includes(saved.lg) ? saved.lg : bot ? own : mk === 'vn' || lang === 'vi' ? 'vi' : 'en']; // máy ở Việt Nam hay để tiếng Anh, nên cứ mở tiếng Việt trước
})();
const AU = MK === 'au', L = (vi, en) => LG === 'en' ? en : vi;
if (AU) Object.assign(CONFIG, CONFIG.au);
if (LG === 'en') for (const [k, t] of [['hotline', '[Phone number]'], ['email', '[Support email]']]) if (CONFIG[k][0] === '[') CONFIG[k] = t;
const money = n => AU ? 'A$' + n.toLocaleString('en-AU', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) : Math.round(n).toLocaleString('vi-VN') + 'đ';
const cent = n => AU ? Math.round(n * 100) / 100 : Math.round(n);
const num = n => n.toLocaleString(LG === 'en' ? 'en-AU' : 'vi-VN');
