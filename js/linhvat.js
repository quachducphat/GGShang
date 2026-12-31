/* Linh vật GiGi: đúng mặt quả táo đỏ ở màn mở đầu (ô đỏ, hai lá trắng, hai mắt), thêm ăng-ten ở cuống, tai, tay và chân máy.
   mood: look, happy, wink, sleep. hold: tay trái cầm, 1 là bao lì xì, 2 là thùng hàng. Bảng tên GiGi nằm trên ngực. */
const G_LEAF = ['M32 4C30-9 21-17 8-17 9-5 18 3 32 4Z', 'M32 4C33-13 43-22 57-23 57-9 47 2 32 4Z'];
let gidN = 0;
const gigiSvg = hold => {
  const id = 'gg' + ++gidN, eye = x => `<g class="g-e"><rect class="g-w" x="${x - 9}" y="17" width="18" height="30" rx="9"/><g class="g-p"><rect x="${x - 4}" y="23" width="8" height="14" rx="4"/><circle cx="${x + 1.6}" cy="26.500" r="1.700"/></g></g>`, arc = (x, d) => `<path class="g-l" d="M${x - 8} ${d > 0 ? 36 : 29}q8 ${-d * 12} 16 0"/>`;
  return `<svg class="gigi-s" viewBox="0 0 116 122" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ee2431"/><stop offset="1" stop-color="#c90f1b"/></linearGradient></defs><g transform="translate(26 36)">
<ellipse class="g-sh" cx="32" cy="82" rx="27" ry="3"/>
<g class="g-f f1"><path d="M22 62v10"/><rect x="11" y="71" width="18" height="10" rx="5"/></g><g class="g-f f2"><path d="M42 62v10"/><rect x="35" y="71" width="18" height="10" rx="5"/></g>
<g class="g-t"><g class="g-a a1"><path d="${hold ? 'M1 42Q-12 42-12 27' : 'M1 42Q-11 45-12 55'}"/>${hold ? `${hold === 2 ? '<g class="g-bx"><rect x="-27" y="-1" width="28" height="25" rx="2.500"/><path d="M-27 7H1M-16 -1v10h6v-10"/></g>' : '<g class="g-v"><rect x="-23" y="-4" width="22" height="31" rx="3"/><path d="M-23 0q11 12 22 0"/><circle cx="-12" cy="9" r="3.400"/></g>'}<circle class="g-h" cx="-12" cy="27" r="5"/>` : '<circle class="g-h" cx="-12" cy="56" r="5"/>'}</g><g class="g-a a2"><path d="M63 42Q76 40 77 28"/><circle class="g-h" cx="77" cy="27" r="5"/></g>
<rect class="g-k" x="-4" y="24" width="8" height="16" rx="4"/><rect class="g-k" x="60" y="24" width="8" height="16" rx="4"/>
<g class="g-n"><path d="M32 4V-20"/><circle cx="32" cy="-23" r="4"/><circle class="g-y" cx="32" cy="-23" r="4"/></g>${G_LEAF.map((d, i) => `<g class="g-lf l${i}"><path d="${d}"/></g>`).join('')}
<rect class="g-b" width="64" height="64" rx="16" fill="url(#${id})"/><path class="g-hi" d="M8 17q1-9 10-10h13"/><g class="g-d"><circle cx="8.500" cy="56" r="1.500"/><circle cx="55.500" cy="56" r="1.500"/></g><g class="g-id"><rect x="14.500" y="47.500" width="35" height="13" rx="4"/><text x="32" y="57.400" text-anchor="middle">GiGi</text></g>
<g class="g-m gm-look">${eye(21)}${eye(43)}</g><g class="g-m gm-happy">${arc(21, 1)}${arc(43, 1)}</g><g class="g-m gm-wink">${eye(21)}${arc(43, 1)}</g><g class="g-m gm-sleep">${arc(21, -.7)}${arc(43, -.7)}<path class="g-z" d="M66-8h7l-7 8h7M76-20h5l-5 6h5"/></g></g></g></svg>`;
};
const gigi = ({ mood = 'look', act = 'poke', label = '', hold = 0, cls = '' } = {}) => `<button class="bot gigi ${cls}" data-act="${act}" data-mood="${mood}" aria-label="${label || L('GiGi, chạm để đổi nét mặt', 'GiGi, tap to change its face')}"><span class="bot-i">${gigiSvg(hold)}</span></button>`;
/* Hình trang trí, không bấm được */
const gigiPic = (mood, cls = '', hold = 0) => `<span class="gigi ${cls}" data-mood="${mood}" aria-hidden="true"><span class="bot-i">${gigiSvg(hold)}</span></span>`;
