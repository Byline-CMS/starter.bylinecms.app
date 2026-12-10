import type { PlainTextBlockData } from '@byline/generated-types'

import type { Locale } from '@/i18n/i18n-config'

interface Props {
  id: string
  block: PlainTextBlockData
  lng: Locale
  constrainedLayout?: boolean
  className?: string
}

export function PlainTextBlock({ block }: Props): React.JSX.Element {
  return <span>{block.plainText}</span>
}
