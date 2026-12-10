/**
 * Cascade layer order for the whole document.
 *
 * Layer precedence is fixed where a name first appears in any stylesheet.
 * @byline/ui interleaves its layers with Tailwind's own names, and its
 * component CSS loads before global.css, so the app's `overrides` layer would
 * otherwise land above Tailwind `utilities`. Rendered as the first element in
 * <head> for dev, and prepended to every stylesheet by the PostCSS plugin in
 * `vite/layer-order.ts`, because React hoists production <link>s above the
 * inline <style>. Host overrides and kit utilities both stay below Tailwind
 * utilities, which have the final say for ordinary declarations.
 */
export const LAYER_ORDER =
  '@layer base, byline-base, theme, byline-theme, byline-functional, byline-typography, components, byline-components, overrides, byline-utilities, utilities;'
