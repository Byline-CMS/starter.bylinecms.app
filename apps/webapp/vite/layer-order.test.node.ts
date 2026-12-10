import postcss from 'postcss'
import { describe, expect, it } from 'vitest'

import { LAYER_ORDER } from '../src/ui/styles/layer-order'
import { layerOrder } from './layer-order'

const run = async (css: string) =>
  (await postcss([layerOrder()]).process(css, { from: undefined })).css

describe('layerOrder', () => {
  it('prepends the document layer order ahead of a kit sheet’s own statement', async () => {
    const css = await run('@layer base, components;\n@layer byline-components { .a {} }')
    expect(css.startsWith(LAYER_ORDER)).toBe(true)
    expect(css).toContain('@layer base, components;')
  })

  it('stays ahead of @import, which an @layer statement may precede', async () => {
    const css = await run('@import "./photo.css";\n.b {}')
    expect(css.indexOf(LAYER_ORDER)).toBe(0)
    expect(css.indexOf('@import')).toBeGreaterThan(0)
  })
})
