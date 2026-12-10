/**
 * Build Lexical rich text for seed content from short strings. A string that
 * starts with `## ` becomes an h2 heading; `### ` an h3; anything else a paragraph.
 */
const textNode = (text: string) => ({
  detail: 0,
  format: 0,
  mode: 'normal',
  style: '',
  text,
  type: 'text',
  version: 1,
})

const blockNode = (line: string) => {
  const heading = /^(#{2,3}) (.*)$/.exec(line)
  const base = {
    children: [textNode(heading ? heading[2] : line)],
    direction: 'ltr',
    format: '',
    indent: 0,
    version: 1,
  }
  return heading
    ? { ...base, type: 'heading', tag: heading[1] === '##' ? 'h2' : 'h3' }
    : { ...base, type: 'paragraph', textFormat: 0, textStyle: '' }
}

export const lexical = (...lines: string[]) => ({
  root: {
    children: lines.map(blockNode),
    direction: 'ltr',
    format: '',
    indent: 0,
    type: 'root',
    version: 1,
  },
})

/**
 * A rich-text block with English and Thai text. `constrainedWidth` centres the text in a
 * reading column; pass false where the page sets the width (the home page's About slot).
 */
export const richTextBlock = (en: string[], th: string[], constrainedWidth = true) => ({
  _type: 'richTextBlock',
  richText: { en: lexical(...en), th: lexical(...th) },
  constrainedWidth,
})

/** A quote block with English and Thai text. */
export const quoteBlock = (
  quote: { en: string; th: string },
  source: string,
  highlight?: { en: string; th: string }
) => ({
  _type: 'quoteBlock',
  ...(highlight ? { highlightQuote: highlight } : {}),
  quoteText: { en: lexical(quote.en), th: lexical(quote.th) },
  source,
})

/** A gallery block showing one gallery document as a slider. */
export const galleryBlock = (galleryId: string, galleryCollectionId: string) => ({
  _type: 'galleryBlock',
  format: 'slider',
  showDescription: false,
  gallery: { targetDocumentId: galleryId, targetCollectionId: galleryCollectionId },
})

/**
 * A banner block with English and Thai text. Link URLs are site paths without a locale prefix:
 * the site adds the reader's locale.
 */
export const bannerBlock = (
  tagline: { en: string; th: string },
  text: { en: string; th: string },
  links: { label: { en: string; th: string }; url: string }[],
  position: 'default' | 'wide' | 'full_width' = 'wide'
) => ({
  _type: 'bannerBlock',
  tagline,
  bannerText: { en: lexical(text.en), th: lexical(text.th) },
  position,
  links: links.map(({ label, url }) => ({
    label,
    url: { en: url, th: url },
    newTab: false,
    appearance: 'default',
  })),
})

/** An FAQ block with English and Thai questions and answers. */
export const faqBlock = (
  items: { q: { en: string; th: string }; a: { en: string; th: string } }[]
) => ({
  _type: 'faqBlock',
  faq: items.map(({ q, a }) => ({
    question: q,
    answer: { en: lexical(a.en), th: lexical(a.th) },
  })),
})
