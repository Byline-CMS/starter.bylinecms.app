import { Fragment } from 'react'

/**
 * Render a search snippet whose matches are wrapped in `<mark>…</mark>`. The
 * snippet comes from stored document text, so it is split on the delimiters
 * and every part is rendered as text: it is never injected as HTML.
 */
export function Highlight({ text }: { text: string }) {
  const parts = text.split(/(<mark>[\s\S]*?<\/mark>)/g)
  return (
    <>
      {parts.map((part, index) => {
        const match = /^<mark>([\s\S]*)<\/mark>$/.exec(part)
        // biome-ignore lint/suspicious/noArrayIndexKey: parts are positional and never reorder.
        return match ? <mark key={index}>{match[1]}</mark> : <Fragment key={index}>{part}</Fragment>
      })}
    </>
  )
}
