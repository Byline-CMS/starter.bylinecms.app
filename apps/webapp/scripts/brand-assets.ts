/**
 * Generate the favicons, app icons, social images and web manifest from the
 * brand mark and the site name.
 *
 *   pnpm brand:assets
 *
 * Source: `src/images/brand/mark.svg` (a square mark) and VITE_SITE_NAME /
 * VITE_SITE_DESCRIPTION from `.env`. Replace the mark with your own, run this
 * again, and every generated file in `public/` follows.
 */
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

import sharp from 'sharp'

const root = path.resolve(import.meta.dirname, '..')
const publicDir = path.join(root, 'public')

/** Brand colours, kept in step with the theme in `src/ui/styles/overrides.css`. */
const GRAPHITE = '#313336'
const WHITE = '#ffffff'

const env = Object.fromEntries(
  (await readFile(path.join(root, '.env'), 'utf8'))
    .split('\n')
    .map((line) => /^\s*(VITE_SITE_\w+)\s*=\s*['"]?(.*?)['"]?\s*$/.exec(line))
    .filter((match): match is RegExpExecArray => match != null)
    .map((match) => [match[1], match[2]])
)
const siteName = env.VITE_SITE_NAME ?? 'Byline Starter'
const siteDescription = env.VITE_SITE_DESCRIPTION ?? ''

const markSvg = await readFile(path.join(root, 'src/images/brand/mark.svg'))
const out = (file: string) => path.join(publicDir, file)
const escapeXml = (text: string) =>
  text.replace(
    /[<>&'"]/g,
    (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[c] ?? c
  )

const mark = (size: number) => sharp(markSvg, { density: 600 }).resize(size, size).png().toBuffer()

/** The mark centred on a square of `background`, at `scale` of the square (maskable icons). */
async function padded(size: number, scale: number, background: string) {
  const inner = Math.round(size * scale)
  return sharp({ create: { width: size, height: size, channels: 4, background } })
    .composite([{ input: await mark(inner), gravity: 'centre' }])
    .png()
    .toBuffer()
}

/** An ICO holding PNG images, which every current browser reads. */
function ico(images: { size: number; png: Buffer }[]): Buffer {
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(images.length, 4)
  let offset = 6 + 16 * images.length
  const entries = images.map(({ size, png }) => {
    const entry = Buffer.alloc(16)
    entry.writeUInt8(size >= 256 ? 0 : size, 0)
    entry.writeUInt8(size >= 256 ? 0 : size, 1)
    entry.writeUInt16LE(1, 4)
    entry.writeUInt16LE(32, 6)
    entry.writeUInt32LE(png.length, 8)
    entry.writeUInt32LE(offset, 12)
    offset += png.length
    return entry
  })
  return Buffer.concat([header, ...entries, ...images.map((image) => image.png)])
}

/** A 1200×630 card: the mark, the site name and the description on graphite. */
async function socialCard() {
  const width = 1200
  const height = 630
  const text = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <style>
        .name { font: 600 72px Inter, 'Helvetica Neue', Arial, sans-serif; fill: ${WHITE}; }
        .description { font: 400 32px Inter, 'Helvetica Neue', Arial, sans-serif; fill: #c9ccd1; }
      </style>
      <text x="96" y="350" class="name">${escapeXml(siteName)}</text>
      <text x="96" y="410" class="description">${escapeXml(siteDescription)}</text>
    </svg>`
  return sharp({ create: { width, height, channels: 3, background: GRAPHITE } })
    .composite([
      { input: await mark(128), left: 96, top: 140 },
      { input: Buffer.from(text), left: 0, top: 0 },
    ])
    .jpeg({ quality: 88 })
    .toBuffer()
}

await writeFile(out('favicon.svg'), markSvg)
await sharp(await mark(96)).toFile(out('favicon-96x96.png'))
await sharp(await padded(180, 1, WHITE)).toFile(out('apple-touch-icon.png'))
// Maskable icons keep the mark inside the 80% safe zone.
await sharp(await padded(192, 0.7, GRAPHITE)).toFile(out('web-app-manifest-192x192.png'))
await sharp(await padded(512, 0.7, GRAPHITE)).toFile(out('web-app-manifest-512x512.png'))
await writeFile(
  out('favicon.ico'),
  ico(await Promise.all([16, 32, 48].map(async (size) => ({ size, png: await mark(size) }))))
)
const card = await socialCard()
await writeFile(out('opengraph-image.jpg'), card)
await writeFile(out('twitter-image.jpg'), card)
await writeFile(
  out('site.webmanifest'),
  `${JSON.stringify(
    {
      name: siteName,
      short_name: siteName.split(' ')[0],
      icons: [192, 512].map((size) => ({
        src: `/web-app-manifest-${size}x${size}.png`,
        sizes: `${size}x${size}`,
        type: 'image/png',
        purpose: 'maskable',
      })),
      theme_color: GRAPHITE,
      background_color: WHITE,
      display: 'standalone',
    },
    null,
    2
  )}\n`
)
console.log('Brand assets written to public/.')
