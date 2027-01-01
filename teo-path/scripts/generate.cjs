const fs = require('node:fs')
const assert = require('node:assert/strict')
const { render } = require('../dist/render.cjs')
const generateMedia = require('./media.cjs')
const domain = fs.readFileSync(require('node:path').join(__dirname, '../../CNAME'), 'utf8').trim()
assert.equal(domain, 'teopath.com')
fs.writeFileSync('dist/CNAME', domain + '\n')
const origin = 'https://' + domain
const paths = require('../src/paths.json')
const pages = Object.entries(paths).map(([lang, path]) => ({
  ...require('../src/locales/' + lang + '.json'),
  lang, path, image: '/media/share-' + lang + '.jpg'
}))
const alternatives = [...pages, { lang: 'x-default', path: paths.en }]

function schema(page) {
  const url = origin + page.path
  const person = { '@type':'Person', '@id':origin + '/#erika', name:page.name,
    url, image:origin + '/media/erika-768.webp', knowsLanguage:['hu','en','ro'] }
  const service = { '@type':'Service', '@id':url + '#service', url,
    name:page.title, serviceType:page.seo.heading, description:page.seo.description,
    provider:{ '@id':person['@id'] },
    areaServed:['United Kingdom','Hungary','Romania'].map(name => ({ '@type':'Country',name })) }
  return JSON.stringify({ '@context':'https://schema.org', '@graph':[person,service] }).replace(/</g,'\\u003c')
}

const escape = text => text.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
function metadata(page) {
  const { lang, path, seo, image } = page
  const url = origin + path
  const title = escape(seo.title)
  const description = escape(seo.description)
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<link rel="canonical" href="${url}">`,
    ...alternatives.map(p => `<link rel="alternate" hreflang="${p.lang}" href="${origin + p.path}">`),
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="TeoPath">',
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${origin + image}">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    `<meta property="og:image:alt" content="${title}">`,
    '<meta name="twitter:card" content="summary_large_image">',
      `<meta property="og:locale" content="${{hu:'hu_HU',en:'en_GB',ro:'ro_RO'}[lang]}">`,
      `<script type="application/ld+json">${schema(page)}</script>`
  ].join('\n')
}

async function generate() {
  // Include all styles from the Vue renderer, including scoped component CSS.
  const styles = fs.readdirSync('dist/css').filter(name => /^render[.].*[.]css$/.test(name))
  assert.equal(styles.length, 1)
  const css = fs.readFileSync('dist/css/' + styles[0], 'utf8')
  const template = fs.readFileSync('dist/index.html','utf8')
    .replace('</head>', () => '<style>' + css + '</style></head>')
  assert(!template.includes('render.cjs'))
  await generateMedia(pages, domain)
  for (const page of pages) {
    const locale = page.lang
    const notice = fs.readFileSync('dist' + page.path + 'privacy/index.html', 'utf8')
    assert(notice.includes('<html lang="' + locale + '">') && notice.includes('mailto:era@teopath.com'))
    for (const target of pages) assert(notice.includes('href="' + target.path + 'privacy/"'))
    const body = await render(locale)
    const html = template.replace('<html lang="en">','<html lang="' + locale + '">')
      .replace('<title>TeoPath</title>', () => metadata(page))
      .replace('<div id="app"></div>', () => '<div id="app">' + body + '</div>')
    fs.mkdirSync('dist' + page.path,{recursive:true})
    fs.writeFileSync('dist' + page.path + 'index.html', html)
  }
  // Static hosting cannot set HTTP redirects. Preserve old bookmarks and anchors.
  fs.mkdirSync('dist/en', { recursive:true })
  fs.writeFileSync('dist/en/index.html', [
    '<!doctype html><html lang="en"><head><meta charset="utf-8">',
    '<title>TeoPath</title><link rel="canonical" href="' + origin + '/">',
    '<script>location.replace("/" + location.search + location.hash)</script>',
    '<noscript><meta http-equiv="refresh" content="0;url=/"></noscript>',
    '</head><body><a href="/">TeoPath</a></body></html>'
  ].join(''))
  fs.writeFileSync('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n')
  fs.writeFileSync('dist/sitemap.xml', [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...pages.map(p => '  <url><loc>' + origin + p.path + '</loc></url>'), '</urlset>'
  ].join('\n'))
  fs.unlinkSync('dist/render.cjs')
  for (const page of pages) {
    const html = fs.readFileSync('dist' + page.path + 'index.html','utf8')
    assert(html.includes('rel="canonical" href="' + origin + page.path + '"'))
    for (const alt of alternatives) {
      assert(html.includes('hreflang="' + alt.lang + '" href="' + origin + alt.path + '"'))
    }
    if (page.topics) {
      assert(html.includes('<h1>' + page.title + '</h1>') && html.includes('mailto:') && html.includes('https://wa.me/'))
      for (const item of page.topics) assert(html.includes(item.title))
      assert(html.includes('application/ld+json') && html.includes(page.aboutTitle))
    }
    assert(fs.existsSync('dist' + page.image))
    for (const [,value] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
      if (value.startsWith('#')) assert(html.includes('id="' + value.slice(1) + '"'), value)
      if (value.startsWith('/')) assert(fs.existsSync('dist' + value), value)
    }
    console.log('Verified', page.path)
  }
}
generate().catch(error => { console.error(error); process.exitCode = 1 })
