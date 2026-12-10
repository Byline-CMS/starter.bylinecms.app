import type { ComponentProps } from 'react'
/** React 19 hoists and deduplicates external async scripts. */
export default function Script(props: ComponentProps<'script'>) {
  return <script async {...props} />
}
