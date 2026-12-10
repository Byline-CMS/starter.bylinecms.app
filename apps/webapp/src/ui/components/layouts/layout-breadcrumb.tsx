import { Container } from '@byline/ui/react'

import { type Breadcrumb, Breadcrumbs } from '@/ui/components/breadcrumbs'
import type { Locale } from '@/i18n/i18n-config'
import type { News, Page, Story } from '@/modules/content/types'

function isWithOptions(object: any): object is Page | Story {
  return object?.options != null
}

export function LayoutBreadcrumbs({
  doc,
  breadcrumbs,
  container = true,
  lng,
}: {
  doc: Page | Story | News
  breadcrumbs: Breadcrumb[]
  container?: boolean
  lng: Locale
}) {
  if (isWithOptions(doc) && doc?.options?.showBreadcrumbs === false) {
    return null
  }
  if (container === true) {
    return (
      <Container className="w-full bg-white dark:bg-canvas-900 pt-[18px]">
        <Breadcrumbs lng={lng} breadcrumbs={breadcrumbs} className="not-prose p-0 mb-2" />
      </Container>
    )
  }
  return <Breadcrumbs lng={lng} breadcrumbs={breadcrumbs} className="not-prose p-0 mb-2 mt-3" />
}
