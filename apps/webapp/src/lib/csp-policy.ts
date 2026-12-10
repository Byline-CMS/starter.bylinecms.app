import { randomBytes } from 'node:crypto'

export const generateNonce = () => randomBytes(16).toString('base64')

/**
 * The host serving uploaded media, when it is not this site: the public URL of
 * the S3 bucket or the CDN in front of it. Local storage serves `/uploads` from
 * 'self', so it adds nothing.
 */
export function mediaHost(publicUrl = process.env.BYLINE_STORAGE_S3_PUBLIC_URL): string {
  if (!publicUrl) return ''
  try {
    return new URL(publicUrl).host
  } catch {
    return ''
  }
}

/**
 * A strict Content-Security-Policy for server-rendered pages: a per-request
 * nonce and 'strict-dynamic'.
 *
 * `script-src-elem` overrides `script-src` for <script> tags and carries no
 * 'strict-dynamic', so every external script tag needs its host here. GA4 and
 * GTM load only after the visitor accepts performance cookies.
 */
export function getCSPHeaderStrict(nonce: string | null, media = mediaHost()) {
  const cspHeader = `
    default-src 'self';
    connect-src 'self' *.google-analytics.com *.analytics.google.com *.googletagmanager.com;
    script-src 'self' 'nonce-${nonce}' 'strict-dynamic';
    script-src-elem 'self' 'nonce-${nonce}' https://www.googletagmanager.com;
    style-src 'self' 'unsafe-inline';
    frame-src 'self' www.youtube.com www.youtube-nocookie.com *.vimeo.com;
    img-src 'self' blob: data: *.google-analytics.com *.googletagmanager.com ${media};
    media-src 'self' blob: data: ${media};
    font-src 'self' data:;
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'none';
    upgrade-insecure-requests;
  `
  return cspHeader
    .replace(/\s+;/g, ';')
    .replace(/\s{2,}/g, ' ')
    .trim()
}

export const cspHeaderFor = (_pathname: string, nonce: string) => getCSPHeaderStrict(nonce)
