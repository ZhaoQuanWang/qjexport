/**
 * 生成独立静态商品页（每语言一套）：
 *   dist/<lang>/catalog/                 商品目录（全部分类）
 *   dist/<lang>/catalog/<category>/      分类页
 *   dist/<lang>/product/<id>/            商品详情页（参数、报价、联系我们弹窗）
 * 页面不依赖 React：内联 CSS + 原生 JS 弹窗，搜索引擎可直接抓取；更新 sitemap。
 * 商品数据唯一来源：src/data/products.ts（Node 直接 import），品牌来自 seo-brand.mjs。
 */
import fs from 'node:fs'
import path from 'node:path'
import { brand } from './seo-brand.mjs'
import { pui } from './product-ui.mjs'
import fs0 from 'node:fs'
const attribution = fs0.existsSync('scripts/image-attribution.json')
  ? JSON.parse(fs0.readFileSync('scripts/image-attribution.json', 'utf8')) : {}

// 使用由 export-products.mjs 擦除类型后生成的纯 JS 副本，兼容 Actions 的 Node 20
const { products, categoryMeta } = await import('./products-data.mjs')

const dist = path.resolve('dist')
const codes = Object.keys(pui)
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const D = brand.domain
const lp = (code) => (code === 'en' ? '' : `/${code}`)
const DIR = (code) => (code === 'ar' ? 'rtl' : 'ltr')
const LOCALE = { en: 'en_US', zh: 'zh_CN', ru: 'ru_RU', ar: 'ar_SA', fr: 'fr_FR', es: 'es_ES', pt: 'pt_BR', it: 'it_IT', de: 'de_DE' }
const codeUrl = (code, sub) => `${D}${lp(code)}/${sub.replace(/\/$/, '')}/`
const isZh = (c) => c === 'zh'

function hreflang(sub) {
  const lines = codes.map((c) => `    <link rel="alternate" hreflang="${c}" href="${esc(codeUrl(c, sub))}" />`)
  lines.push(`    <link rel="alternate" hreflang="x-default" href="${esc(D)}/${sub.replace(/\/$/, '')}/" />`)
  return lines.join('\n')
}

const css = `
:root{--navy:#162f3e;--navy2:#0f222d;--gold:#c8a24a;--gold2:#e0c075;--ink:#1c2b36;--mut:#5b6b78;--line:#dbe3e8;--bg:#f6f8f9;--card:#fff}
*{box-sizing:border-box}body{margin:0;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Noto Sans",Arial,sans-serif;color:var(--ink);background:var(--bg);line-height:1.7}
a{color:var(--navy);text-decoration:none}a:hover{color:var(--gold)}
.container{max-width:1100px;margin:0 auto;padding:0 20px}
.topbar{background:var(--navy);color:#fff;padding:14px 0}.topbar .container{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}
.brand{font-weight:800;font-size:16px;letter-spacing:.4px}.brand span{color:var(--gold2)}
.crumb{font-size:12px;color:#c9d6de}.crumb a{color:#c9d6de;text-decoration:underline;margin:0 6px}
header.hero{background:linear-gradient(135deg,var(--navy),var(--navy2));color:#fff;padding:48px 0 40px}
header.hero h1{font-size:30px;line-height:1.3;margin:0 0 10px}header.hero p{color:#c9d6de;margin:0;font-size:15px;max-width:720px}
main{padding:32px 0 60px}
.tabs{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:24px}
.tabs a{padding:8px 18px;border:1px solid var(--line);border-radius:24px;font-size:14px;font-weight:600;background:#fff}
.tabs a.on{background:var(--navy);color:#fff;border-color:var(--navy)}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.item{background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:hidden;transition:.2s;display:block}
.item:hover{border-color:var(--gold);transform:translateY(-3px);box-shadow:0 8px 24px rgba(22,47,62,.1)}
.item img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block;background:#e9eef0}
.item .body{padding:16px}
.item h3{margin:0 0 6px;color:var(--navy);font-size:16px;line-height:1.35}
.item .tag{font-size:12px;color:var(--mut);margin:0 0 10px;min-height:32px}
.item .price{font-weight:800;color:var(--navy);font-size:18px}
.item .price small{font-weight:500;font-size:12px;color:var(--mut)}
.hot{display:inline-block;background:var(--gold);color:#1c2b36;font-size:11px;font-weight:700;padding:3px 9px;border-radius:20px;margin-bottom:8px}
.detail{display:grid;grid-template-columns:1.1fr .9fr;gap:30px}
.detail img{width:100%;border-radius:14px;border:1px solid var(--line);background:#e9eef0;aspect-ratio:4/3;object-fit:cover}
.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:24px;margin-bottom:20px}
h2{font-size:19px;margin:0 0 14px;color:var(--navy);border-left:4px solid var(--gold);padding-left:11px}
.priceBox{background:linear-gradient(135deg,var(--navy),var(--navy2));color:#fff;border-radius:14px;padding:24px;margin-bottom:20px}
.priceBox .lbl{font-size:13px;color:#c9d6de}.priceBox .val{font-size:34px;font-weight:800;color:var(--gold2);margin:4px 0}
.priceBox .loc{font-size:13px;color:#c9d6de}
.btn{display:inline-block;background:var(--gold);color:#1c2b36;font-weight:700;padding:12px 24px;border:none;border-radius:8px;cursor:pointer;font-size:15px;margin-top:6px}
.btn:hover{background:var(--gold2)}
.btn2{background:var(--navy);color:#fff}.btn2:hover{background:var(--navy2);color:#fff}
.spec{display:flex;justify-content:space-between;gap:14px;padding:10px 0;border-bottom:1px dashed var(--line);font-size:14px}
.spec:last-child{border:none}.spec b{color:var(--navy);text-align:right}
.desc{font-size:14px;color:#33434f}
.disclaimer{background:#fff8e8;border:1px solid var(--gold2);border-radius:10px;padding:13px 15px;font-size:12px;color:#6b5720;margin-top:14px}
.back{display:inline-block;margin-bottom:18px;font-size:13px;color:var(--mut);text-decoration:underline}
/* 联系弹窗 */
.overlay{display:none;position:fixed;inset:0;z-index:99;background:rgba(15,34,45,.75);align-items:center;justify-content:center;padding:18px;backdrop-filter:blur(3px)}
.overlay.show{display:flex}
.modal{background:#fff;border-radius:18px;max-width:640px;width:100%;max-height:92vh;overflow-y:auto;padding:28px;position:relative}
.modal .x{position:absolute;right:16px;top:14px;background:none;border:none;font-size:26px;color:#94a3b8;cursor:pointer;line-height:1}
.modal h2{border:none;padding:0;text-align:center;font-size:23px;margin-bottom:6px}
.modal .sub{text-align:center;color:var(--mut);font-size:13px;margin-bottom:20px}
.qrs{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:18px}
.qrs a{text-align:center;border:1px solid var(--line);border-radius:12px;padding:12px 8px;background:#fafcfc}
.qrs img{width:100%;max-width:130px;height:auto;aspect-ratio:1;object-fit:contain;margin:0 auto;display:block}
.qrs span{display:block;font-size:12px;font-weight:700;color:var(--navy);margin-top:6px}
.contacts{background:var(--bg);border-radius:10px;padding:14px 16px;font-size:14px}
.contacts div{padding:6px 0}.contacts b{color:var(--navy)}
.contacts a{color:var(--navy);text-decoration:underline}
footer{background:var(--navy2);color:#9fb2bd;padding:26px 0;font-size:12px;text-align:center}
footer a{color:#c9d6de;text-decoration:underline}
@media(max-width:820px){.grid{grid-template-columns:repeat(2,1fr)}.detail{grid-template-columns:1fr}}
@media(max-width:560px){.grid{grid-template-columns:1fr}.qrs{grid-template-columns:repeat(2,1fr)}header.hero h1{font-size:24px}.priceBox .val{font-size:28px}}
`

function jsonLd(name, desc, url, image) {
  return JSON.stringify({
    '@context': 'https://schema.org', '@type': 'Product', name, description: desc,
    image: image ? D + image : undefined,
    url, brand: { '@type': 'Brand', name: brand.shortEn },
    offers: { '@type': 'Offer', priceCurrency: 'USD', availability: 'https://schema.org/InStock', seller: { '@type': 'Organization', name: brand.nameEn } },
  })
}

function shell({ code, title, desc, keywords, canonical, sub, body, schema }) {
  return `<!doctype html>
<html lang="${code}" dir="${DIR(code)}">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">
<meta name="yandex-verification" content="${brand.yandexCode}">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="keywords" content="${esc(keywords)}">
<link rel="canonical" href="${esc(canonical)}">
${hreflang(sub)}
<meta property="og:type" content="product"><meta property="og:site_name" content="${esc(brand.nameEn)}">
<meta property="og:locale" content="${LOCALE[code]}">
<meta property="og:url" content="${esc(canonical)}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${esc(D)}/images/brand/logo-mark.webp">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}">
<link rel="icon" href="/images/brand/logo-mark.webp">
<script type="application/ld+json">${schema}</script>
<style>${css}</style>
</head>
<body>
<div class="topbar"><div class="container">
<a class="brand" href="${D}${lp(code)}/">${esc(brand.shortEn)} <span>· ${esc(pui[code].catalog)}</span></a>
<div class="crumb"><a href="${D}${lp(code)}/">${esc(brand.cityEn)}, China</a>${esc(pui[code].catalog)}</div>
</div></div>
${body}
<footer><div class="container">© 2026 ${esc(brand.nameEn)} · ${esc(brand.phone)} · <a href="mailto:${esc(brand.email)}">${esc(brand.email)}</a><br>
<a href="${D}/image-credits/" style="font-size:11px">Image credits / 图片来源</a></div></footer>
${contactModal(code)}
</body>
</html>`
}

/** 联系弹窗：复用站点全部二维码 + 电话/邮箱/微信 */
function contactModal(code) {
  const u = pui[code]
  const qrs = [
    ['WhatsApp', '/images/qr/WhatsApp.webp'], ['WeChat', '/images/qr/WeChat.webp'],
    ['Telegram', '/images/qr/telegram.webp'], ['YouTube', '/images/qr/YouTube.webp'],
    ['Instagram', '/images/qr/Instagram.webp'],
  ]
  const qrHtml = qrs.map(([label, src]) => `<a href="#" onclick="return false"><img src="${src}" alt="${label} QR" loading="lazy" decoding="async"><span>${label}</span></a>`).join('')
  return `<div class="overlay" id="contactOverlay" onclick="if(event.target===this)closeContact()">
<div class="modal" role="dialog" aria-modal="true">
<button class="x" onclick="closeContact()" aria-label="Close">&times;</button>
<h2>${esc(u.contactTitle)}</h2><p class="sub">${esc(u.contactDesc)}</p>
<div class="qrs">${qrHtml}</div>
<div class="contacts">
<div><b>${esc(u.phone)}:</b> <a href="tel:${esc(brand.phone.replace(/[^+\d]/g, ''))}">${esc(brand.phone)}</a></div>
<div><b>${esc(u.email)}:</b> <a href="mailto:${esc(brand.email)}">${esc(brand.email)}</a></div>
<div><b>${esc(u.wechat)}:</b> ${esc(brand.wechat)}</div>
<div style="color:var(--mut);font-size:12px">${esc(u.response)}</div>
</div>
</div></div>
<script>
function openContact(){document.getElementById('contactOverlay').classList.add('show')}
function closeContact(){document.getElementById('contactOverlay').classList.remove('show')}
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeContact()})
</script>`
}

function writePage(relPath, html) {
  const full = path.join(dist, relPath)
  fs.mkdirSync(path.dirname(full), { recursive: true })
  fs.writeFileSync(full, html, 'utf8')
}

const fmtPrice = (n) => '$' + n.toLocaleString('en-US')
const nameOf = (p, c) => (isZh(c) ? p.nameZh : p.name)
const tagOf = (p, c) => (isZh(c) ? p.taglineZh : p.taglineEn)
const descOf = (p, c) => (isZh(c) ? p.descZh : p.descEn)
const catName = (cat, c) => (isZh(c) ? categoryMeta[cat].zh : categoryMeta[cat].en)
const catDesc = (cat, c) => (isZh(c) ? categoryMeta[cat].descZh : categoryMeta[cat].descEn)

/** 商品卡片 */
function cardHtml(p, code) {
  const u = pui[code]
  const href = `${D}${lp(code)}/product/${p.id}/`
  return `<a class="item" href="${esc(href)}">
<img src="${esc(p.image)}" alt="${esc(nameOf(p, code))}" loading="lazy" decoding="async">
<div class="body">
${p.hot ? `<span class="hot">${esc(u.hot)}</span>` : ''}
<h3>${esc(nameOf(p, code))}</h3>
<p class="tag">${esc(tagOf(p, code))}</p>
<div class="price">${fmtPrice(p.price)} <small>${esc(p.priceLocal)}</small></div>
</div></a>`
}

function tabsHtml(code, active) {
  const u = pui[code]
  const cats = ['used', 'new', 'commercial', 'motorcycle', 'parts']
  const base = `${D}${lp(code)}/catalog`
  let s = `<div class="tabs"><a href="${base}/" class="${active === 'all' ? 'on' : ''}">${esc(u.allCategories)}</a>`
  for (const c of cats) s += `<a href="${base}/${c}/" class="${active === c ? 'on' : ''}">${esc(catName(c, code))}</a>`
  return s + '</div>'
}

/** 目录页 */
function catalogBody(code, activeCat) {
  const u = pui[code]
  const list = activeCat ? products.filter((p) => p.category === activeCat) : products
  const heading = activeCat ? `${catName(activeCat, code)} · ${u.catalog}` : u.catalog
  const intro = activeCat ? catDesc(activeCat, code) : u.catalogDesc
  return `<header class="hero"><div class="container"><h1>${esc(heading)}</h1><p>${esc(intro)}</p></div></header>
<main><div class="container">
${tabsHtml(code, activeCat || 'all')}
<div class="grid">${list.map((p) => cardHtml(p, code)).join('')}</div>
<p class="disclaimer">${esc(u.note)}</p>
</div></main>`
}

/** 详情页 */
function productBody(p, code) {
  const u = pui[code]
  const href = `${D}${lp(code)}/catalog/${p.category}/`
  const specs = p.specs.map(([k, ev, cv]) => `<div class="spec"><span>${esc(k)}</span><b>${esc(isZh(code) ? cv : ev)}</b></div>`).join('')
  return `<header class="hero"><div class="container"><h1>${esc(nameOf(p, code))}</h1><p>${esc(tagOf(p, code))} · ${esc(catName(p.category, code))}</p></div></header>
<main><div class="container">
<a class="back" href="${esc(href)}">&larr; ${esc(u.backCatalog)}</a>
<div class="detail">
<div>
<img src="${esc(p.image)}" alt="${esc(nameOf(p, code))}" decoding="async" fetchpriority="high">
<div class="card" style="margin-top:20px"><h2>${esc(u.description)}</h2><p class="desc">${esc(descOf(p, code))}</p></div>
</div>
<div>
<div class="priceBox"><div class="lbl">${esc(u.price)}</div><div class="val">${fmtPrice(p.price)}</div><div class="loc">${esc(p.priceLocal)}</div>
<button class="btn" onclick="openContact()">${esc(u.getQuote)} · ${esc(u.contactUs)}</button></div>
<div class="card"><h2>${esc(u.specs)}</h2>${specs}</div>
<div class="disclaimer">${esc(u.priceNote)}</div>
</div>
</div>
</div></main>`
}

// ================= 生成页面 =================
let count = 0
for (const code of codes) {
  // 目录首页
  const catSub = 'catalog'
  writePage(`${lp(code).replace(/^\//, '')}${lp(code) ? '/' : ''}catalog/index.html`, shell({
    code, title: `${pui[code].catalog} | ${brand.shortEn}`, desc: pui[code].catalogDesc,
    keywords: `car export catalog, used cars, new cars, commercial vehicles, motorcycles, auto parts, ${brand.shortEn}`,
    canonical: codeUrl(code, catSub), sub: catSub, body: catalogBody(code, null),
    schema: JSON.stringify({ '@context': 'https://schema.org', '@type': 'CollectionPage', name: pui[code].catalog, url: codeUrl(code, catSub) }),
  })); count++

  // 分类页
  for (const cat of Object.keys(categoryMeta)) {
    const sub = `catalog/${cat}`
    writePage(`${lp(code).replace(/^\//, '')}${lp(code) ? '/' : ''}catalog/${cat}/index.html`, shell({
      code, title: `${catName(cat, code)} | ${brand.shortEn}`, desc: catDesc(cat, code),
      keywords: `${catName(cat, code)}, car export, ${brand.shortEn}`,
      canonical: codeUrl(code, sub), sub, body: catalogBody(code, cat),
      schema: JSON.stringify({ '@context': 'https://schema.org', '@type': 'CollectionPage', name: catName(cat, code), url: codeUrl(code, sub) }),
    })); count++
  }

  // 商品详情页
  for (const p of products) {
    const sub = `product/${p.id}`
    writePage(`${lp(code).replace(/^\//, '')}${lp(code) ? '/' : ''}product/${p.id}/index.html`, shell({
      code, title: `${nameOf(p, code)} — ${fmtPrice(p.price)} | ${brand.shortEn}`,
      desc: `${tagOf(p, code)}. ${descOf(p, code).slice(0, 150)}`,
      keywords: `${nameOf(p, code)}, ${catName(p.category, code)}, car export from China, ${brand.shortEn}`,
      canonical: codeUrl(code, sub), sub, body: productBody(p, code),
      schema: jsonLd(nameOf(p, code), descOf(p, code), codeUrl(code, sub), p.image),
    })); count++
  }
}

// ============ 图片署名页（CC 协议要求） ============
const creditRows = Object.entries(attribution).map(([key, v]) =>
  `<div class="spec"><span>${esc(key.replace('cars/', '').replace('parts/', 'Parts/'))}</span><b>${esc(v.artist || 'Wikimedia Commons')} · <a href="${esc(v.source)}" target="_blank" rel="noopener">${esc(v.license || 'CC')}</a></b></div>`
).join('')
writePage('image-credits/index.html', `<!doctype html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Image Credits | ${esc(brand.shortEn)}</title><meta name="robots" content="noindex, follow">
<link rel="icon" href="/images/brand/logo-mark.webp"><style>${css}</style></head><body>
<div class="topbar"><div class="container"><a class="brand" href="${D}/">${esc(brand.shortEn)}</a></div></div>
<header class="hero"><div class="container"><h1>Image Credits / 图片来源</h1>
<p>Some vehicle images are sourced from Wikimedia Commons under Creative Commons licenses. We thank the original photographers.</p></div></header>
<main><div class="container"><div class="card"><h2>Photo attributions</h2>${creditRows}</div></div></main>
<footer><div class="container">© 2026 ${esc(brand.nameEn)}</div></footer></body></html>`)

// ============ 更新 sitemap ============
const smPath = path.join(dist, 'sitemap.xml')
let existing = fs.existsSync(smPath) ? fs.readFileSync(smPath, 'utf8') : ''
const homeUrls = [...existing.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
  .filter((u) => !/\/catalog\/|\/product\//.test(u))
const allUrls = [...new Set(homeUrls)]
for (const code of codes) {
  allUrls.push(codeUrl(code, 'catalog'))
  for (const cat of Object.keys(categoryMeta)) allUrls.push(codeUrl(code, `catalog/${cat}`))
  for (const p of products) allUrls.push(codeUrl(code, `product/${p.id}`))
}
const today = new Date().toISOString().slice(0, 10)
const urlEntries = allUrls.map((u) => `  <url>\n    <loc>${esc(u)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${/product\//.test(u) ? '0.7' : '0.8'}</priority>\n  </url>`).join('\n')
fs.writeFileSync(smPath, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`, 'utf8')

console.log(`Generated ${count} static catalog/product pages across ${codes.length} languages; sitemap now has ${allUrls.length} URLs.`)
