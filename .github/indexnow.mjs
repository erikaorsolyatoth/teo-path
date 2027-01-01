import { readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { setTimeout as sleep } from 'node:timers/promises'

const host = 'teopath.com'
const base = 'https://' + host + '/'
const key = 'd59d544db4ef45f88452514cc28bb538'
const file = key + '.txt'
const read = path => readFileSync('teo-path/dist/' + path, 'utf8')
if (read(file).trim() !== key) throw Error('Invalid IndexNow file')

// Compare with the snapshot taken before the Pages push.
const previous = path => {
  try {
    return execFileSync('git', ['show', 'before-pages:' + path],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
  } catch { return null }
}
const first = !previous(file)
const checks = new Map([[file, read(file)], ['sitemap.xml', read('sitemap.xml')]])
const urlList = []
for (const [, url] of read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)) {
  if (!/^https:\/\/teopath\.com\/(?:[a-z-]+\/)*$/.test(url)) throw Error(url)
  const path = url.slice(base.length)
  const html = read(path + 'index.html')
  if (first || html !== previous(path + 'index.html')) {
    checks.set(path, html)
    urlList.push(url)
  }
}
console.log({ urlList })
if (!urlList.length || process.argv.includes('--dry-run')) process.exit(0)

// Pages publishes asynchronously after the gh-pages push.
for (let i = 0; i < 36 && checks.size; i++) {
  await sleep(15000)
  await Promise.all([...checks].map(async ([path, expected]) => {
    try {
      const response = await fetch(base + path + '?release=' + process.env.GITHUB_SHA,
        { redirect: 'error', signal: AbortSignal.timeout(8000) })
      if (response.ok && await response.text() === expected) checks.delete(path)
    } catch (error) { console.warn(error.message) }
  }))
}
if (checks.size) throw Error('Not live: ' + [...checks.keys()])
const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST', headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ host, key, keyLocation: base + file, urlList }),
  signal: AbortSignal.timeout(30000)
})
console.log('IndexNow', response.status, await response.text())
if (![200, 202].includes(response.status)) process.exitCode = 1
