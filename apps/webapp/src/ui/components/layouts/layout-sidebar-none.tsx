import { Container, Section } from '@byline/ui/react'

import { RenderBlocks } from '@/ui/byline/render-blocks'
import { formatDate } from '@/utils/utils.general'
import { Contributors } from '../contributors'
import { LayoutAvailableLanguages } from './layout-available-languages'
import { LayoutBreadcrumbs } from './layout-breadcrumb'
import { LayoutFeatureImage } from './layout-feature-image'
import { LayoutSocialShare } from './layout-social-share'
import type { Locale } from '@/i18n/i18n-config'
import type { News, Page, Story } from '@/modules/content/types'
import type { Breadcrumb } from '@/ui/components/breadcrumbs'

function isWithArea(object: any): object is Page {
  return object?.area != null
}

export function LayoutSidebarNone({
  doc,
  path,
  label,
  lng,
}: {
  doc: Page | Story | News
  path?: string
  label?: string
  lng: Locale
}): React.JSX.Element {
  const breadcrumbs: Breadcrumb[] = []
  if (path != null && label != null) {
    breadcrumbs.push({ label, href: path })
  }
  if (isWithArea(doc)) {
    breadcrumbs.push({ label: doc.title, href: `/${lng}/${doc.area}/${doc.slug}` })
  } else {
    breadcrumbs.push({ label: doc.title, href: `/${doc.slug}` })
  }

  return (
    <article className="section-layout content prose w-full max-w-full">
      <Section className="flex flex-col bg-white dark:bg-canvas-900">
        <Container className="w-full bg-white dark:bg-canvas-900 pt-[12px]">
          <div className="max-w-[920px] mx-auto">
            <LayoutBreadcrumbs doc={doc} container={false} breadcrumbs={breadcrumbs} lng={lng} />
            <h1 className="title mb-1 mt-2">{doc.title}</h1>
            {isWithArea(doc) === false && doc.publishedOn != null && (
              <div className="published mb-4">{formatDate(doc.publishedOn)}</div>
            )}
            <LayoutAvailableLanguages doc={doc} lng={lng} />
            <LayoutSocialShare doc={doc} />
            <Contributors doc={doc} lng={lng} />
            <LayoutFeatureImage doc={doc} lng={lng} />
          </div>
        </Container>
      </Section>
      {doc?.content != null && (
        <RenderBlocks lng={lng} blocks={doc.content} constrainedLayout={false} />
      )}
    </article>
  )
}
