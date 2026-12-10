import { describe, expect, it } from 'vitest'

import { getCSPHeaderStrict, mediaHost } from './csp-policy'

const directive = (header: string, name: string) =>
  header
    .split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name} `) || part === name)

describe('content security policy', () => {
  it('lists the hosts GA4 and GTM load scripts from', () => {
    const scripts = directive(getCSPHeaderStrict('nonce', ''), 'script-src-elem')
    expect(scripts).toContain('https://www.googletagmanager.com')
    expect(scripts).toContain("'nonce-nonce'")
  })

  it('posts forms only to this site', () => {
    expect(directive(getCSPHeaderStrict('nonce', ''), 'form-action')).toBe("form-action 'self'")
  })

  it('serves media from the configured storage host', () => {
    const header = getCSPHeaderStrict('nonce', 'cdn.example.org')
    expect(directive(header, 'img-src')).toContain('cdn.example.org')
    expect(directive(header, 'media-src')).toContain('cdn.example.org')
  })

  it('adds no media host for local storage', () => {
    expect(mediaHost('')).toBe('')
    expect(mediaHost('not a url')).toBe('')
    expect(mediaHost('https://cdn.example.org/media')).toBe('cdn.example.org')
    expect(directive(getCSPHeaderStrict('nonce', ''), 'media-src')).toBe(
      "media-src 'self' blob: data:"
    )
  })
})
