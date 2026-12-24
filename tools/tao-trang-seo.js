/* Tạo trang riêng cho từng sản phẩm thật, để Google đọc được. Chạy: node tools/tao-trang-seo.js */
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const files = ['config', 'data', 'data-that', 'art', 'store', 'pages'];
const ctx = vm.createContext({ localStorage: { getItem: () => null, setItem() {} }, innerWidth: 1200, URLSearchParams });
vm.runInContext(files.map(f => read('js/' + f + '.js')).join('\n') + '\nthis.X = { CONFIG, CATS, PRODUCTS, PAGES, esc };', ctx);
const { CONFIG, CATS, PRODUCTS, PAGES, esc } = ctx.X, site = CONFIG.site.replace(/\/$/, ''), base = read('index.html').replace(/<link rel="canonical"[^>]*>\n/, '');
const out = path.join(root, 'san-pham'); fs.mkdirSync(out, { recursive: true });
const real = PRODUCTS.filter(p => p.real);
for (const p of real) {
  const url = site + '/san-pham/' + p.id, [title, desc] = p.seo, img = site ? p.imgs.map(i => site + '/' + i) : p.imgs.map(i => '../' + i);
  const ld = [{ '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: desc, image: img, sku: 'GS-' + p.id.toUpperCase(), category: CATS[p.cat].name,
    additionalProperty: Object.entries(p.specs).map(([name, value]) => ({ '@type': 'PropertyValue', name, value })),
    offers: { '@type': 'Offer', price: p.price, priceCurrency: 'VND', availability: 'https://schema.org/' + (p.stock > 0 ? 'InStock' : 'OutOfStock'), ...(site && { url }) } }];
  if (site) ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Trang chủ', site + '/'], [p.name, url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) });
  const head = '<base href="../index.html">\n<title>' + esc(title) + ' | GIGI SHANG</title>\n<meta name="description" content="' + esc(desc) + '">\n' + (site ? '<link rel="canonical" href="' + url + '">\n' : '')
    + '<meta property="og:type" content="product">\n<meta property="og:title" content="' + esc(title) + '">\n<meta property="og:description" content="' + esc(desc) + '">\n<meta property="og:image" content="' + img[0] + '">\n<script type="application/ld+json">' + JSON.stringify(ld).replace(/</g, '\\u003c') + '</script>';
  const html = base.replace(/<meta property="og:[^>]*>\n/g, '').replace(/<meta name="description"[^>]*>\n/, '').replace(/<title>.*?<\/title>/, () => head)
    .replace('<main id="main" tabindex="-1"></main>', () => '<main id="main" tabindex="-1">' + PAGES.sp([p.id]) + '</main>')
    .replace('<script src="js/config.js">', () => "<script>window.START = '#/sp/" + p.id + "';</script>\n<script src=\"js/config.js\">");
  fs.writeFileSync(path.join(out, p.id + '.html'), html);
}
if (site) {
  fs.writeFileSync(path.join(root, '404.html'), base.replace(/<meta property="og:[^>]*>\n/g, '').replace(/<title>.*?<\/title>/, '<base href="/">\n<title>Không tìm thấy trang | GIGI SHANG</title>\n<meta name="robots" content="noindex">').replace('<script src="js/config.js">', "<script>window.START = '#/404';</script>\n<script src=\"js/config.js\">"));
  fs.writeFileSync(path.join(root, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ['/', ...real.map(p => '/san-pham/' + p.id)].map(u => '<url><loc>' + site + u + '</loc></url>').join('\n') + '\n</urlset>\n');
  fs.writeFileSync(path.join(root, 'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: ' + site + '/sitemap.xml\n');
}
console.log('Đã tạo ' + real.length + ' trang sản phẩm' + (site ? ', sitemap.xml và robots.txt.' : '. Chưa có tên miền nên chưa tạo sitemap.'));
