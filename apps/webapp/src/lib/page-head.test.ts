import { expect, test } from 'vitest'

import { pageHead } from './page-head'

const metadata = {
  metadataBase: 'https://example.org',
  title: 'Contact - Northing',
  manifest: '/site.webmanifest?v10',
  alternates: { canonical: '/contact' },
}

const canonicals = (head: ReturnType<typeof pageHead>) =>
  (head.links ?? []).filter((link) => link.rel === 'canonical')

test('a page head carries its canonical', () => {
  expect(canonicals(pageHead(metadata))).toEqual([
    { rel: 'canonical', href: 'https://example.org/contact' },
  ])
})

test('a layout head leaves the canonical to the page', () => {
  const head = pageHead(metadata, { canonical: false })
  expect(canonicals(head)).toEqual([])
  expect(head.links ?? []).toContainEqual({
    rel: 'manifest',
    href: '/site.webmanifest?v10',
  })
})
