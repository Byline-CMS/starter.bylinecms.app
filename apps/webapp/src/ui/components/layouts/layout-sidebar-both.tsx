import { Container, Section } from '@byline/ui/react'

import { RenderBlocks } from '@/ui/byline/render-blocks'
import { formatDate } from '@/utils/utils.general'
import { Contributors } from '../contributors'
import { LayoutAvailableLanguages } from './layout-available-languages'
import { LayoutBreadcrumbs } from './layout-breadcrumb'
import { LayoutFeatureImage } from './layout-feature-image'
import { LayoutSocialShare } from './layout-social-share'
import type { Locale } from '@/i18n/i18n-config'
import type { Page, Story } from '@/modules/content/types'
import type { Breadcrumb } from '@/ui/components/breadcrumbs'

function isWithArea(object: any): object is Page {
  return object?.area != null
}

export function LayoutSidebarBoth({
  doc,
  path,
  label,
  lng,
}: {
  doc: Page | Story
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
    <Section className="flex flex-1 flex-col bg-white dark:bg-canvas-900">
      <LayoutBreadcrumbs doc={doc} breadcrumbs={breadcrumbs} lng={lng} />
      <Container className="prose  sm:px-[32px]">
        <h1 className="title mb-1 mt-2">{doc.title}</h1>
        {isWithArea(doc) === false && doc.publishedOn != null && (
          <div className="published mb-4">{formatDate(doc.publishedOn)}</div>
        )}
      </Container>
      <Container className="page-layout--two-columns--both-sticky relative bg-white dark:bg-canvas-900 pt-[16px]">
        <article className="content prose mx-auto max-w-[840px]">
          <LayoutAvailableLanguages doc={doc} lng={lng} />
          <LayoutSocialShare doc={doc} />
          <Contributors doc={doc} lng={lng} />
          <LayoutFeatureImage doc={doc} lng={lng} />
          {doc?.content != null && (
            <RenderBlocks lng={lng} blocks={doc.content} constrainedLayout={true} />
          )}
        </article>
        <aside className="sidebar-second prose mt-3 sm:mt-0">
          {doc?.sidebarSecond != null && (
            <RenderBlocks lng={lng} blocks={doc.sidebarSecond} constrainedLayout={true} />
          )}
        </aside>
        <aside className="sidebar-first prose mt-3 sm:mt-0">
          {doc?.sidebarFirst != null && (
            <RenderBlocks lng={lng} blocks={doc.sidebarFirst} constrainedLayout={true} />
          )}
        </aside>
      </Container>
    </Section>
  )
}
