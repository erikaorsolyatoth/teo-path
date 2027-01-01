const sharp = require('sharp')
const fs = require('node:fs')
const portrait = 'src/assets/profile-image-1.jpeg'

async function generateMedia(pages, domain) {
  fs.mkdirSync('dist/media', { recursive: true })
  for (const width of [360, 768, 1100]) {
    await sharp(portrait).resize(width).webp({ quality: 84 })
      .toFile('dist/media/erika-' + width + '.webp')
  }
  await sharp('src/assets/header-picture-logo.png').resize(476).webp({quality:90}).toFile('dist/media/logo.webp')
  await sharp('src/assets/seating.jpg').webp({quality:85}).toFile('dist/media/room.webp')
  const photo = await sharp(portrait).resize(470, 630).png().toBuffer()
  const logo = await sharp('src/assets/header-picture-logo.png').trim().resize(280).png().toBuffer()
  for (const page of pages) {
    const { heading, subtitle } = page.seo
    const svg = `<svg width="730" height="630" xmlns="http://www.w3.org/2000/svg">
      <path d="M56 202H660" stroke="#b2905c" stroke-width="2"/>
      <text x="54" y="313" font-family="Georgia,serif" font-size="68" fill="#233e39">${page.name}</text>
      <g font-family="Arial,sans-serif" fill="#233e39">
        <text x="56" y="401" font-size="43">${heading}</text>
        <text x="56" y="458" font-size="27">${subtitle}</text>
        <text x="56" y="560" font-size="26" fill="#80561f">${domain}</text>
      </g>
    </svg>`
    await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#f6f1e7' } })
      .composite([{input:photo,left:730,top:0},{input:logo,left:56,top:60},
        {input:Buffer.from(svg),left:0,top:0}])
      .jpeg({quality:88}).toFile('dist' + page.image)
  }
}
module.exports = generateMedia
