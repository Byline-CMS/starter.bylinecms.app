import { expect, it } from 'vitest'

import { bannerLinkClass } from './link-class'

it("follows the editor's choice of appearance", () => {
  expect(bannerLinkClass('primary', 1)).toBe('site-button-blaze')
  expect(bannerLinkClass('secondary', 0)).toBe('site-button-outline-light')
})

it('makes the first link the call to action when no appearance is chosen', () => {
  expect(bannerLinkClass('default', 0)).toBe('site-button-blaze')
  expect(bannerLinkClass(undefined, 0)).toBe('site-button-blaze')
  expect(bannerLinkClass('default', 1)).toBe('site-button-outline-light')
  expect(bannerLinkClass(null, 2)).toBe('site-button-outline-light')
})
