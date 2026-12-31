/* Tạo trang riêng cho từng sản phẩm thật ở hai nước, để Google đọc được. Chạy: node tools/tao-trang-seo.js
   Việt Nam: san-pham/<mã>.html, tiếng Việt, giá đồng. Úc: au/<slug>.html, tiếng Anh, giá AUD. */
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const code = ['config', 'market', 'data', 'data-that', 'data-en', 'art', 'store', 'linhvat', 'pages'].map(f => read('js/' + f + '.js')).join('\n') + '\nthis.X = { CONFIG, CATS, PRODUCTS, PAGES, esc, tr, EN };';
const load = MKT => { const c = vm.createContext({ MKT, localStorage: { getItem: () => null, setItem() {} }, innerWidth: 1200, URLSearchParams }); vm.runInContext(code, c); return c.X; };
const strip = h => h.replace(/<meta property="og:[^>]*>\n/g, '').replace(/<meta name="description"[^>]*>\n/, '').replace(/<link rel="(canonical|alternate)"[^>]*>\n/g, '');
const base = strip(read('index.html')), start = (h, js) => h.replace('<script src="js/config.js">', () => '<script>' + js + '</script>\n<script src="js/config.js">');
const vn = load('vn'), au = load('au'), site = vn.CONFIG.site.replace(/\/$/, ''), { esc } = vn;
const alt = (v, a) => (v && a ? [['vi-VN', v], ['en-AU', a], ['x-default', v]] : []).map(([l, u]) => `<link rel="alternate" hreflang="${l}" href="${site + u}">\n`).join('');
const og = (title, desc, img, url, type) => `<meta property="og:type" content="${type}">\n<meta property="og:title" content="${esc(title)}">\n<meta property="og:description" content="${esc(desc)}">\n<meta property="og:image" content="${img}">\n<meta property="og:url" content="${url}">\n`;
const urls = ['/', '/au/'];
for (const [mk, X, dir] of [['vn', vn, 'san-pham'], ['au', au, 'au']]) {
  const isAu = mk === 'au', out = path.join(root, dir); fs.mkdirSync(out, { recursive: true });
  for (const p of X.PRODUCTS.filter(p => p.real)) {
    const file = isAu ? p.slug : p.id, u = `/${dir}/${file}`, url = site + u, [title, desc] = p.seo, img = p.imgs.map(i => site + '/' + i); urls.push(u);
    const ld = [{ '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: desc, image: img, sku: 'GS-' + p.id.toUpperCase(), category: X.tr(X.CATS[p.cat].name),
      additionalProperty: Object.entries(p.specs).map(([name, value]) => ({ '@type': 'PropertyValue', name, value })),
      offers: { '@type': 'Offer', price: p.price, priceCurrency: isAu ? 'AUD' : 'VND', availability: 'https://schema.org/' + (p.stock > 0 ? 'InStock' : 'OutOfStock'), url } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [[isAu ? 'Home' : 'Trang chủ', site + (isAu ? '/au/' : '/')], [p.name, url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) }];
    const head = `<base href="../index.html">\n<title>${esc(title)} | GIGI SHANG</title>\n<meta name="description" content="${esc(desc)}">\n<link rel="canonical" href="${url}">\n${alt(vn.PRODUCTS.some(x => x.id === p.id) && '/san-pham/' + p.id, au.PRODUCTS.some(x => x.id === p.id) && '/au/' + p.slug)}${og(title, desc, img[0], url, 'product')}<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`;
    let h = base.replace(/<title>.*?<\/title>/, () => head).replace('<main id="main" tabindex="-1"></main>', () => '<main id="main" tabindex="-1">' + X.PAGES.sp([p.id]) + '</main>');
    if (isAu) h = h.replace('<html lang="vi">', '<html lang="en-AU">').replace('Tới nội dung chính', 'Skip to main content');
    fs.writeFileSync(path.join(out, file + '.html'), start(h, `window.MKT = '${mk}'; window.START = '#/sp/${p.id}';`));
  }
}
/* Trang chủ Úc */
const [t, d] = ['GIGI SHANG Australia | Robot planters, moving sand lamps, home tech', 'Robot planters with real expressions, moving sand lamps, mood lighting and home tech. Prices in AUD, shipped to Australia.'];
fs.writeFileSync(path.join(root, 'au', 'index.html'), start(base.replace('<html lang="vi">', '<html lang="en-AU">').replace('Tới nội dung chính', 'Skip to main content').replace(/<title>.*?<\/title>/, () => `<base href="../index.html">\n<title>${t}</title>\n<meta name="description" content="${d}">\n<link rel="canonical" href="${site}/au/">\n${alt('/', '/au/')}${og(t, d, site + '/assets/share.png', site + '/au/', 'website')}`.trimEnd()), "window.MKT = 'au';"));
fs.writeFileSync(path.join(root, '404.html'), start(base.replace(/<title>.*?<\/title>/, '<base href="/">\n<title>Không tìm thấy trang | GIGI SHANG</title>\n<meta name="robots" content="noindex">'), "window.START = '#/404';"));
fs.writeFileSync(path.join(root, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.map(u => '<url><loc>' + site + u + '</loc></url>').join('\n') + '\n</urlset>\n');
fs.writeFileSync(path.join(root, 'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: ' + site + '/sitemap.xml\n');
console.log('Đã tạo ' + (urls.length - 2) + ' trang sản phẩm cho hai nước, trang chủ Úc, sitemap.xml và robots.txt.');
