import { mkdtemp, readdir, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { afterEach, describe, expect, it } from 'vitest'

import { staticImage } from './static-image'

const asset = (path: string) => fileURLToPath(new URL(`../src/images/${path}`, import.meta.url))
const publicAsset = (path: string) => fileURLToPath(new URL(`../public/${path}`, import.meta.url))

// The hook only needs these two members of Rollup's plugin context.
const context = {
  addWatchFile: () => {},
  error: (message: string) => {
    throw new Error(message)
  },
}

let cacheDir: string | undefined

afterEach(async () => {
  if (cacheDir) await rm(cacheDir, { recursive: true, force: true })
  cacheDir = undefined
})

async function load(file: string) {
  cacheDir = await mkdtemp(join(tmpdir(), 'static-image-'))
  const plugin = staticImage({ cacheDir })
  const hook = plugin.load as (this: typeof context, id: string) => Promise<string | null>
  return { code: (await hook.call(context, `${file}?image`)) ?? '', cacheDir }
}

describe('static-image plugin', () => {
  it('gives an SVG its intrinsic size and no raster sources', async () => {
    const { code } = await load(asset('brand/mark.svg'))
    expect(code).toContain('width: 512, height: 512')
    expect(code).toContain('sources: []')
  })

  it('pre-renders AVIF at the next/image widths, never upscaling', async () => {
    // 512px wide: every larger width would be an upscale, so only 512w is made.
    const { code, cacheDir: dir } = await load(publicAsset('web-app-manifest-512x512.png'))
    expect(code).toContain('width: 512, height: 512')
    expect(code).toContain("type: 'image/avif'")
    expect(code).toContain(' 512w')
    expect(code).not.toContain(' 640w')
    const variants = (await readdir(dir)).filter((name) => name.endsWith('.avif'))
    expect(variants).toHaveLength(1)
  })

  it('ignores imports without the ?image suffix', async () => {
    const plugin = staticImage({ cacheDir: tmpdir() })
    const hook = plugin.load as (this: typeof context, id: string) => Promise<string | null>
    expect(await hook.call(context, asset('brand/mark.svg'))).toBeNull()
  })
})
