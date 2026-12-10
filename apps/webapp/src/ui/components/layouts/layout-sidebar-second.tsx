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

function isWithSidebar(object: any): object is News {
  return object?.sidebar != null
}

function isWithSidebarSecond(object: any): object is Story | Page {
  return object?.sidebarSecond != null
}

function SideBar({ doc, lng }: { doc: Page | Story | News; lng: Locale }) {
  if (isWithSidebar(doc) && doc.sidebar != null) {
    return <RenderBlocks lng={lng} blocks={doc.sidebar} constrainedLayout={true} />
  }

  if (isWithSidebarSecond(doc) && doc.sidebarSecond != null) {
    return <RenderBlocks lng={lng} blocks={doc.sidebarSecond} constrainedLayout={true} />
  }
}

export function LayoutSidebarSecond({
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
    <Section className="flex flex-1 flex-col bg-white dark:bg-canvas-900">
      <LayoutBreadcrumbs doc={doc} breadcrumbs={breadcrumbs} lng={lng} />
      <Container className="page-layout--two-columns--right-sticky relative bg-white dark:bg-canvas-900 sm:px-[32px]">
        <article className="content prose mx-auto max-w-[840px]">
          <h1 className="title mb-1 mt-2">{doc.title}</h1>
          {isWithArea(doc) === false && doc.publishedOn != null && (
            <div className="published mb-4">{formatDate(doc.publishedOn)}</div>
          )}
          <LayoutAvailableLanguages doc={doc} lng={lng} />
          <LayoutSocialShare doc={doc} />
          <Contributors doc={doc} lng={lng} />
          <LayoutFeatureImage doc={doc} lng={lng} />
          {doc?.content != null && (
            <RenderBlocks lng={lng} blocks={doc.content} constrainedLayout={true} />
          )}
        </article>
        <aside className="sidebar-second prose mt-0">
          <SideBar doc={doc} lng={lng} />
        </aside>
      </Container>
    </Section>
  )
}
