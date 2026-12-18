/**
 * 生成独立静态工具页与文章页（每语言一套），输出到 dist/<lang>/tools/ 与 dist/<lang>/blog/。
 * 页面不依赖 React：自带内联 CSS（品牌深蓝+金）与原生 JS 计算器，
 * 搜索引擎可直接抓取完整内容；同时更新 sitemap.xml 纳入所有新页面。
 */
import fs from 'node:fs'
import path from 'node:path'
import { brand } from './seo-brand.mjs'
import { ui, countries, lanes, rateLinks } from './tools-content.mjs'
import { articles } from './articles-content.mjs'

const dist = path.resolve('dist')
const codes = Object.keys(ui)
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const D = brand.domain

// 语言前缀路由：英文用根路径，其余 /<lang>/
const lp = (code) => (code === 'en' ? '' : `/${code}`)
const pageUrl = (code, sub) => `${D}${lp(code)}/${sub}`

const LOCALE = { en: 'en_US', zh: 'zh_CN', ru: 'ru_RU', ar: 'ar_SA', fr: 'fr_FR', es: 'es_ES', pt: 'pt_BR', it: 'it_IT', de: 'de_DE' }
const DIR = (code) => (code === 'ar' ? 'rtl' : 'ltr')

function hreflang(sub) {
  const lines = codes.map((c) => {
    const u = codeUrl(c, sub)
    return `    <link rel="alternate" hreflang="${c}" href="${esc(u)}" />`
  })
  lines.push(`    <link rel="alternate" hreflang="x-default" href="${esc(`${D}/${sub}`)}" />`)
  return lines.join('\n')
}
function codeUrl(code, sub) { return `${D}${lp(code)}/${sub.replace(/\/$/, '')}/` }

const css = `
:root{--navy:#162f3e;--navy2:#0f222d;--gold:#c8a24a;--gold2:#e0c075;--ink:#1c2b36;--mut:#5b6b78;--line:#dbe3e8;--bg:#f6f8f9;--card:#fff}
*{box-sizing:border-box}body{margin:0;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Noto Sans",Arial,sans-serif;color:var(--ink);background:var(--bg);line-height:1.7}
a{color:var(--navy);text-decoration:none}a:hover{color:var(--gold)}
.container{max-width:920px;margin:0 auto;padding:0 20px}
.topbar{background:var(--navy);color:#fff;padding:14px 0}.topbar .container{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}
.brand{font-weight:800;font-size:16px;letter-spacing:.4px}.brand span{color:var(--gold2)}
.crumb{font-size:12px;color:#c9d6de}.crumb a{color:#c9d6de;text-decoration:underline;margin:0 6px}
header.hero{background:linear-gradient(135deg,var(--navy),var(--navy2));color:#fff;padding:54px 0 46px}
header.hero h1{font-size:30px;line-height:1.3;margin:0 0 12px}header.hero p{color:#c9d6de;margin:0;font-size:15px;max-width:720px}
main{padding:36px 0 60px}.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:26px;margin-bottom:24px;box-shadow:0 4px 18px rgba(22,47,62,.05)}
h2{font-size:20px;margin:0 0 16px;color:var(--navy);border-left:4px solid var(--gold);padding-left:12px}
label{display:block;font-size:13px;font-weight:600;color:var(--mut);margin:14px 0 6px}
input,select{width:100%;padding:11px 12px;border:1px solid var(--line);border-radius:8px;font-size:15px;background:#fff;color:var(--ink)}
input:focus,select:focus{outline:2px solid var(--gold2);border-color:var(--gold)}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.btn{display:inline-block;margin-top:18px;background:var(--gold);color:#1c2b36;font-weight:700;padding:12px 26px;border:none;border-radius:8px;cursor:pointer;font-size:15px}
.btn:hover{background:var(--gold2);color:#1c2b36}.btn-outline{background:transparent;border:1px solid var(--gold);color:var(--navy)}
.result{margin-top:22px;background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:18px;display:none}
.row{display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px dashed var(--line);font-size:14px}.row:last-child{border:none}
.row b{color:var(--navy)}.row.total{font-size:18px;font-weight:800;color:var(--navy);border-top:2px solid var(--gold);margin-top:8px;padding-top:14px}
.note{font-size:12px;color:var(--mut);margin-top:12px}.pill{display:inline-block;background:#eef3f5;color:var(--navy);font-size:12px;padding:4px 10px;border-radius:20px;margin:2px 4px 2px 0}
.links a{display:inline-block;margin:6px 8px 0 0;padding:8px 14px;border:1px solid var(--line);border-radius:8px;font-size:13px;font-weight:600}
.tools-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px}.tool{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:24px;transition:.2s}
.tool:hover{border-color:var(--gold);transform:translateY(-2px)}.tool h3{margin:0 0 8px;color:var(--navy);font-size:18px}.tool p{color:var(--mut);font-size:14px;margin:0 0 14px}
.list-item{display:block;padding:20px 0;border-bottom:1px solid var(--line)}.list-item h3{margin:0 0 6px;color:var(--navy);font-size:18px}.list-item p{margin:0;color:var(--mut);font-size:14px}
.article h2{margin-top:28px;border:none;padding:0;font-size:19px}.article p{font-size:15px;color:#33434f}
.disclaimer{background:#fff8e8;border:1px solid var(--gold2);border-radius:10px;padding:14px 16px;font-size:12px;color:#6b5720}
footer{background:var(--navy2);color:#9fb2bd;padding:26px 0;font-size:12px;text-align:center}
@media(max-width:640px){.grid,.tools-grid{grid-template-columns:1fr}header.hero h1{font-size:24px}}
`

function shell({ code, title, desc, keywords, canonical, body, dir }) {
  return `<!doctype html>
<html lang="${code}" dir="${dir || DIR(code)}">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">
<meta name="yandex-verification" content="${brand.yandexCode}">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="keywords" content="${esc(keywords)}">
<link rel="canonical" href="${esc(canonical)}">
${hreflang(currentSub)}
<meta property="og:type" content="website"><meta property="og:site_name" content="${esc(brand.nameEn)}">
<meta property="og:url" content="${esc(canonical)}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}">
<link rel="icon" href="/images/brand/logo-mark.webp">
<style>${css}</style>
</head>
<body>
<div class="topbar"><div class="container">
<a class="brand" href="${D}${lp(code)}/">${esc(brand.shortEn)} <span>· ${esc(ui[code].tools)}</span></a>
<div class="crumb"><a href="${D}${lp(code)}/">${esc(ui[code].back)}</a>${esc(ui[code].tools)}</div>
</div></div>
${body}
<footer><div class="container">© 2026 ${esc(brand.nameEn)} · ${esc(brand.cityEn)}, China · ${esc(brand.phone)}</div></footer>
</body>
</html>`
}

let currentSub = ''
function writePage(relPath, html) {
  const full = path.join(dist, relPath)
  fs.mkdirSync(path.dirname(full), { recursive: true })
  fs.writeFileSync(full, html, 'utf8')
}

// ---------- 关税/报废税计算器 ----------
function calcBody(code) {
  const u = ui[code]
  const countryOpts = countries.map((c) => `<option value="${c.code}">${esc(c.code.toUpperCase())} — ${esc(c.ports[0].split(' ')[1] || c.code)}</option>`).join('')
  return `<header class="hero"><div class="container">
<h1>${esc(u.cH1)}</h1><p>${esc(u.cIntro)}</p></div></header>
<main><div class="container">
<div class="card">
<h2>${esc(u.cTitle)}</h2>
<div class="grid">
<div><label>${esc(u.country)}</label><select id="country">${countryOpts}</select></div>
<div><label>${esc(u.carValue)}</label><input id="value" type="number" value="15000" min="0"></div>
<div><label>${esc(u.age)}</label><select id="age"><option value="new">${esc(u.newCar)}</option><option value="old">${esc(u.oldCar)}</option></select></div>
<div><label>${esc(u.engine)}</label><input id="engine" type="number" value="2000" min="0"></div>
<div><label>${esc(u.power)}</label><input id="power" type="number" value="150" min="0"></div>
<div><label>${esc(u.purpose)}</label><select id="purpose"><option value="personal">${esc(u.personal)}</option><option value="commercial">${esc(u.commercial)}</option></select></div>
</div>
<button class="btn" onclick="calc()">${esc(u.calc)}</button>
<div class="result" id="result">
<div class="row"><span>${esc(u.duty)}</span><b id="rDuty"></b></div>
<div class="row"><span>${esc(u.vat)}</span><b id="rVat"></b></div>
<div class="row"><span>${esc(u.excise)}</span><b id="rExcise"></b></div>
<div class="row"><span>${esc(u.recycling)}</span><b id="rRec"></b></div>
<div class="row subtotal"><span>${esc(u.subtotal)}</span><b id="rSub"></b></div>
<div class="row total"><span>${esc(u.total)}</span><b id="rTotal"></b></div>
<p class="note">${esc(u.totalNote)}</p>
</div>
</div>
<div class="note" id="recycNote">${esc(u.recycNote)}</div>
<div class="disclaimer" style="margin-top:18px"><b>${esc(u.cH1)}</b><br>${esc(u.disclaimer)}</div>
</div></main>
<script>
const C = ${JSON.stringify(countries)};
const L = ${JSON.stringify(u)};
const fmt = (n)=>'$'+Math.round(n).toLocaleString('en-US');
function calc(){
  const c = C.find(x=>x.code===document.getElementById('country').value);
  const val = Math.max(0,+document.getElementById('value').value||0);
  const age = document.getElementById('age').value;
  const cc = Math.max(0,+document.getElementById('engine').value||0);
  const hp = Math.max(0,+document.getElementById('power').value||0);
  const purpose = document.getElementById('purpose').value;
  const personal = purpose==='personal' && hp<=160;
  let duty, vat, excise=0, rec=0;
  if(c.code==='ru' && personal){
    // 个人自用≤160马力：ЕТС 统一税率按排量/车龄粗估(欧元/立方厘米)
    const perCc = age==='new' ? 1.5 : (cc>2000?3.6:3.0);
    duty = cc*perCc*1.05; // EUR→USD 近似
    vat = 0; // ЕТС 已并入增值税
    rec = age==='new'? 3400/c.usd : 5200/c.usd;
    document.getElementById('rRec').textContent = fmt(rec)+' ('+(age==='new'?'3,400':'5,200')+' ₽)';
  } else {
    duty = val*c.duty;
    excise = cc>3000 ? val*c.exciseRate : 0;
    vat = (val+duty+excise)*c.vat;
    if(c.code==='ru'){
      rec = hp>160 ? Math.min(3400000/c.usd, (cc*95* (hp>200?2.83:1.5))/c.usd) : (age==='new'?3400/c.usd:5200/c.usd);
    }
    document.getElementById('rRec').textContent = fmt(rec)+(c.code==='ru'?' (утильсбор)':'');
  }
  const sub = duty+vat+excise+rec;
  const total = val+sub;
  document.getElementById('rDuty').textContent = fmt(duty);
  document.getElementById('rVat').textContent = fmt(vat);
  document.getElementById('rExcise').textContent = fmt(excise);
  document.getElementById('rSub').textContent = fmt(sub);
  document.getElementById('rTotal').textContent = fmt(total);
  document.getElementById('result').style.display='block';
  document.getElementById('recycNote').textContent = (c.recycling.note||'')+' '+L.recycNote;
}
</script>`
}

// ---------- 海运费估算 ----------
function shipBody(code) {
  const u = ui[code]
  const regionOpts = lanes.map((l, i) => `<option value="${i}">${esc(l.region.replace(/_/g, ' ').toUpperCase())}</option>`).join('')
  const liveLinks = rateLinks.map((r) => `<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.name)} ↗</a>`).join('')
  return `<header class="hero"><div class="container">
<h1>${esc(u.sH1)}</h1><p>${esc(u.sIntro)}</p></div></header>
<main><div class="container">
<div class="card">
<h2>${esc(u.sTitle)}</h2>
<div class="grid">
<div><label>${esc(u.region)}</label><select id="region">${regionOpts}</select></div>
<div><label>${esc(u.port)}</label><select id="port"></select></div>
<div><label>${esc(u.container)}</label><select id="container"><option value="40">${esc(u.c40)}</option><option value="20">${esc(u.c20)}</option></select></div>
</div>
<button class="btn" onclick="ship()">${esc(u.getFreight)}</button>
<div class="result" id="result">
<div class="row"><span>${esc(u.low)}</span><b id="rLow"></b></div>
<div class="row"><span>${esc(u.high)}</span><b id="rHigh"></b></div>
<div class="row"><span>${esc(u.transit)}</span><b id="rDays"></b></div>
<div class="row total"><span>${esc(u.perCar)}</span><b id="rPer"></b></div>
<p class="note">${esc(u.perCarNote)}</p>
</div>
</div>
<div class="card"><h2>${esc(u.liveTitle)}</h2><p style="color:var(--mut);font-size:14px">${esc(u.liveDesc)}</p><div class="links">${liveLinks}</div></div>
<div class="disclaimer">${esc(u.shipNote)}<br><br>${esc(u.disclaimer)}</div>
</div></main>
<script>
const LANES = ${JSON.stringify(lanes)};
function fillPort(){
  const l=LANES[+document.getElementById('region').value];
  document.getElementById('port').innerHTML=l.ports.map(p=>'<option>'+p.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</option>').join('');
}
function ship(){
  const l=LANES[+document.getElementById('region').value];
  const c=document.getElementById('container').value;
  const range=c==='40'?l.r40:l.r20;
  const slots=c==='40'?3:2;
  const f=n=>'$'+n.toLocaleString('en-US');
  document.getElementById('rLow').textContent=f(range[0]);
  document.getElementById('rHigh').textContent=f(range[1]);
  document.getElementById('rDays').textContent=l.days[0]+'–'+l.days[1]+' days';
  document.getElementById('rPer').textContent=f(Math.round(range[0]/slots))+' – '+f(Math.round(range[1]/slots));
  document.getElementById('result').style.display='block';
}
document.getElementById('region').addEventListener('change',fillPort); fillPort();
</script>`
}

// ---------- 文章列表 ----------
function blogIndexBody(code) {
  const u = ui[code]
  const list = articles[code].map((a) => `<a class="list-item" href="${D}${lp(code)}/blog/${a.slug}/"><h3>${esc(a.title)}</h3><p>${esc(a.summary)}</p><p class="note">${esc(a.date)}</p></a>`).join('')
  return `<header class="hero"><div class="container"><h1>${esc(u.tools)}</h1><p>${esc(u.cDesc)} ${esc(u.sDesc)}</p></div></header>
<main><div class="container">
<div class="card"><div class="tools-grid">
<a class="tool" href="${D}${lp(code)}/tools/duty-calculator/"><h3>${esc(u.cTitle)} →</h3><p>${esc(u.cDesc)}</p></a>
<a class="tool" href="${D}${lp(code)}/tools/shipping/"><h3>${esc(u.sTitle)} →</h3><p>${esc(u.sDesc)}</p></a>
</div></div>
<div class="card"><h2>${esc(u.tools)}</h2>${list}</div>
<div class="disclaimer">${esc(u.disclaimer)}</div>
</div></main>`
}

// ---------- 文章详情 ----------
function articleBody(code, a) {
  const u = ui[code]
  const paras = a.body.map((p) => `<p>${esc(p)}</p>`).join('')
  return `<header class="hero"><div class="container"><h1>${esc(a.title)}</h1><p>${esc(a.date)} · ${esc(brand.shortEn)}</p></div></header>
<main><div class="container">
<article class="card article"><p style="font-size:16px;color:#33434f">${esc(a.summary)}</p>${paras}
<h2>${esc(a.disclaimerTitle)}</h2><div class="disclaimer">${esc(a.notice)}</div>
<h2>${esc(a.ctaTitle)}</h2><p>${esc(a.cta)} <a href="${D}${lp(code)}/#contact">${esc(brand.phone)} / ${esc(brand.email)}</a></p>
<p style="margin-top:20px"><a href="${D}${lp(code)}/blog/">← ${esc(u.tools)}</a></p>
</article>
<div class="disclaimer">${esc(u.disclaimer)}</div>
</div></main>`
}

function jsonLd(code, title, desc, url, opts = {}) {
  const { type = 'WebPage', datePublished, dateModified, keywords } = opts
  const page = {
    '@type': type,
    url, name: title, description: desc, inLanguage: code,
    isPartOf: { '@id': `${D}${lp(code)}/#website` },
    publisher: { '@id': `${D}${lp(code)}/#organization` },
  }
  if (datePublished) {
    page.datePublished = datePublished
    page.dateModified = dateModified || datePublished
    page.author = { '@id': `${D}${lp(code)}/#organization` }
    page.articleSection = 'Car export market guide'
  }
  if (keywords) page.keywords = keywords
  const crumb = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${D}${lp(code)}/` },
      { '@type': 'ListItem', position: 2, name: title, item: url },
    ],
  }
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', '@id': `${D}${lp(code)}/#organization`, name: brand.nameEn, alternateName: brand.nameZh, url: `${D}${lp(code)}/`, logo: brand.logo },
      page,
      crumb,
    ],
  }, null, 2)
}

function makeHtml({ code, sub, title, desc, keywords, body, schema }) {
  const canonical = codeUrl(code, sub)
  currentSub = sub
  let html = shell({ code, title, desc, keywords, canonical, body })
  html = html.replace('</head>', `<script type="application/ld+json">\n${schema}\n</script>\n</head>`)
  return html
}

// ============ 生成 ============
let count = 0
for (const code of codes) {
  const u = ui[code]
  const arts = articles[code]
  const dir = code === 'en' ? '' : `${code}/`

  // 关税计算器
  currentSub = 'tools/duty-calculator'
  writePage(`${dir}tools/duty-calculator/index.html`, makeHtml({
    code, sub: 'tools/duty-calculator', title: `${u.cTitle} | ${brand.shortEn}`, desc: u.cDesc,
    keywords: `car import duty calculator, vehicle tax calculator, ${u.cTitle}`, body: calcBody(code),
    schema: jsonLd(code, u.cTitle, u.cDesc, codeUrl(code, 'tools/duty-calculator')),
  })); count++

  // 运费查询
  currentSub = 'tools/shipping'
  writePage(`${dir}tools/shipping/index.html`, makeHtml({
    code, sub: 'tools/shipping', title: `${u.sTitle} | ${brand.shortEn}`, desc: u.sDesc,
    keywords: `sea freight calculator China, car shipping cost, ${u.sTitle}`, body: shipBody(code),
    schema: jsonLd(code, u.sTitle, u.sDesc, codeUrl(code, 'tools/shipping')),
  })); count++

  // 文章列表
  currentSub = 'blog'
  writePage(`${dir}blog/index.html`, makeHtml({
    code, sub: 'blog', title: `${u.tools} | ${brand.shortEn}`, desc: `${u.cDesc} ${u.sDesc}`,
    keywords: `car import guide, vehicle import policy, ${brand.shortEn} articles`, body: blogIndexBody(code),
    schema: jsonLd(code, u.tools, u.cDesc, codeUrl(code, 'blog')),
  })); count++

  // 文章详情
  for (const a of arts) {
    const sub = `blog/${a.slug}`
    currentSub = sub
    writePage(`${dir}${sub}/index.html`, makeHtml({
      code, sub, title: `${a.title} | ${brand.shortEn}`, desc: a.summary, keywords: a.keywords, body: articleBody(code, a),
      schema: jsonLd(code, a.title, a.summary, codeUrl(code, sub), {
        type: 'BlogPosting', datePublished: a.date, dateModified: '2026-12-18', keywords: a.keywords,
      }),
    })); count++
  }
}

// ============ 更新 sitemap：保留已有语言首页 URL，追加所有子页 ============
const smPath = path.join(dist, 'sitemap.xml')
let existing = ''
if (fs.existsSync(smPath)) existing = fs.readFileSync(smPath, 'utf8')
const homeUrls = [...existing.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => !/\/tools\/|\/blog\//.test(u))
const allUrls = [...new Set(homeUrls)]
for (const code of codes) {
  allUrls.push(codeUrl(code, 'tools/duty-calculator'), codeUrl(code, 'tools/shipping'), codeUrl(code, 'blog'))
  for (const a of articles[code]) allUrls.push(codeUrl(code, `blog/${a.slug}`))
}
const today = new Date().toISOString().slice(0, 10)
const urlEntries = allUrls.map((u) => `  <url>\n    <loc>${esc(u)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${/blog\//.test(u) ? '0.6' : '0.8'}</priority>\n  </url>`).join('\n')
fs.writeFileSync(smPath, `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>
`, 'utf8')

console.log(`Generated ${count} static tool/article pages across ${codes.length} languages; sitemap now has ${allUrls.length} URLs.`)
