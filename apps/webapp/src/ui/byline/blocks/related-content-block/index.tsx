import type { PopulatedRelation } from '@byline/client'
import type { RelatedContentBlockData } from '@byline/generated-types'
import { Card, Container } from '@byline/ui/react'

import { LangLink } from '@/i18n/components/lang-link'
import type { Locale } from '@/i18n/i18n-config'

type Target = 'blog' | 'pages' | 'photo-galleries' | 'bios'
type Item = { _id: string; type: Target } & Partial<
  Record<
    Target,
    PopulatedRelation<{
      title?: string
      name?: string
      summary?: string
      position?: string
      area?: string
      section?: string
    }>
  >
>
export type PopulatedRelatedContentBlockData = Omit<RelatedContentBlockData, 'related'> & {
  related: Item[]
}

export function RelatedContentBlock({
  id,
  block,
  lng,
}: {
  id: string
  block: PopulatedRelatedContentBlockData
  lng: Locale
  constrainedLayout?: boolean
}) {
  return (
    <Container id={id} className="px-0">
      <div className="max-w-[920px] mx-auto">
        {block.related.map((item) => {
          const document = item[item.type]?.document
          if (!document) return null
          const { fields, path } = document
          const title = String(fields.title ?? fields.name ?? path)
          const summary = fields.summary ?? fields.position
          const href =
            item.type === 'pages'
              ? `${fields.area && fields.area !== 'root' ? `/${fields.area}` : ''}/${path}`
              : item.type === 'bios'
                ? `/team/${path}`
                : `/${item.type}/${path}`
          return (
            <Card key={item._id} className="mb-5 p-3">
              <h3>
                <LangLink to={href} lng={lng}>
                  {title}
                </LangLink>
              </h3>
              {typeof summary === 'string' && <p>{summary}</p>}
            </Card>
          )
        })}
      </div>
    </Container>
  )
}
