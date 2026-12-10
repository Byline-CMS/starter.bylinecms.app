import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { mkdir, readFile } from 'node:fs/promises'
import { basename, extname, join } from 'node:path'

import type { Plugin } from 'vite'

const SUFFIX = '?image'
const RASTER = /\.(png|jpe?g|webp)$/i
// The widths and format next/image produced for this site (legacy next.config.ts:
// deviceSizes [640, 828, 1200, 1920], formats ['image/avif', 'image/webp']).
const WIDTHS = [640, 828, 1200, 1920]
const AVIF_QUALITY = 60

/**
 * `import art from './art.webp?image'` resolves to `{ src, width, height }`,
 * the shape `next/image` gave static imports. Without intrinsic dimensions a
 * plain <img> stretches to its container (`src/ui/components/image.tsx`
 * accepts this shape). Opt-in by suffix, so ordinary asset imports stay URLs.
 *
 * Raster images also get AVIF variants at the widths above (never upscaled),
 * generated once at build or dev time with sharp and returned as `sources`, so
 * `Image` renders a <picture> and the browser picks format and width, as
 * next/image did on request. Variants are cached by content hash under
 * node_modules/.cache and served by Vite like any imported asset.
 */
export function staticImage({ cacheDir }: { cacheDir: string }): Plugin {
  return {
    name: 'infonomic:static-image',
    enforce: 'pre',
    async resolveId(source, importer, options) {
      if (!source.endsWith(SUFFIX)) return null
      const resolved = await this.resolve(source.slice(0, -SUFFIX.length), importer, {
        ...options,
        skipSelf: true,
      })
      return resolved ? `${resolved.id}${SUFFIX}` : null
    },
    async load(id) {
      if (!id.endsWith(SUFFIX)) return null
      const file = id.slice(0, -SUFFIX.length)
      this.addWatchFile(file)
      const { default: sharp } = await import('sharp')
      const { width, height } = await sharp(file).metadata()
      if (!width || !height) this.error(`Cannot read intrinsic size of ${file}`)

      const lines = [`import src from ${JSON.stringify(file)}`]
      let sources = '[]'
      if (RASTER.test(file)) {
        const hash = createHash('sha256')
          .update(await readFile(file))
          .update(`q${AVIF_QUALITY}`)
          .digest('hex')
          .slice(0, 10)
        const stem = basename(file, extname(file))
        const widths = [...new Set([...WIDTHS.filter((w) => w < width), Math.min(width, 1920)])]
        await mkdir(cacheDir, { recursive: true })
        const entries: string[] = []
        for (const [index, w] of widths.entries()) {
          const out = join(cacheDir, `${stem}-${hash}-${w}.avif`)
          if (!existsSync(out)) {
            await sharp(file)
              .resize({ width: w, withoutEnlargement: true })
              .avif({ quality: AVIF_QUALITY })
              .toFile(out)
          }
          lines.push(`import avif${index} from ${JSON.stringify(out)}`)
          entries.push(`\`\${avif${index}} ${w}w\``)
        }
        sources = `[{ type: 'image/avif', srcSet: [${entries.join(', ')}].join(', ') }]`
      }
      lines.push(`export default { src, width: ${width}, height: ${height}, sources: ${sources} }`)
      return lines.join('\n')
    },
  }
}
