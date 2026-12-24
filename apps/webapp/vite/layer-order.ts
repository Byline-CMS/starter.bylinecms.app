import type { Plugin } from 'postcss'

import { LAYER_ORDER } from '../src/ui/styles/layer-order.ts'

const PARAMS = LAYER_ORDER.replace(/^@layer\s+/, '').replace(/;$/, '')

/**
 * Prepends the document's cascade layer order to every stylesheet.
 *
 * The inline <style> in `__root.tsx` covers dev, where Vite injects CSS after
 * it. In a production build React hoists every route stylesheet <link> above
 * it, and the first of those is an @byline/ui component sheet whose own
 * partial statement then fixes the order — `overrides` lands above Tailwind
 * `utilities`, and prose rules beat utilities like `no-underline` and `p-0`.
 * With the statement at the head of every sheet, whichever loads first sets
 * the intended order. Later repeats are no-ops, and an @layer statement may
 * precede @import.
 *
 * A PostCSS plugin rather than a bundle hook so it runs before Vite hashes
 * the file: the statement is part of each sheet's content hash, and its file
 * name changes with it. Edited after hashing, the sheets kept their old
 * names and the CDN went on serving the immutable cached copies.
 */
export function layerOrder(): Plugin {
  return {
    postcssPlugin: 'infonomic-layer-order',
    Once(root, { AtRule }) {
      root.prepend(new AtRule({ name: 'layer', params: PARAMS }))
    },
  }
}
