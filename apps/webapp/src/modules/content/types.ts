import type { StoredFileValue } from '@byline/core'
import type {
  AttachmentsFields,
  BiosFields,
  MediaFields,
  NewsFields,
  PagesFields,
  PartsFields,
  PhotosFields,
  StoriesFields,
} from '@byline/generated-types'

import type { AnyBlock } from '@/ui/byline/render-blocks'
import type { AttachmentItem } from '@/ui/widgets/attachments/attachments-component'

/** Presentation fields shared by the existing site; blocks retain their native Byline shape. */
interface DocumentMeta {
  id: string
  slug: string
  createdAt: string
  updatedAt: string
  availableLocales: string[]
  availableTranslations: Record<string, boolean>
  _status: string
}
export interface Category extends DocumentMeta {
  name: string
}
export type StoryCategory = Category
export type BioCategory = Category
export type Media = MediaFields &
  DocumentMeta & {
    alt: string
    /** Legacy Payload sizes: removed when CP3 moves the cards to Byline's variants. */
    // biome-ignore lint/suspicious/noExplicitAny: temporary legacy shape.
    sizes?: any
    url?: string
    filename?: string
    mimeType?: string
    width?: number
    height?: number
    filesize?: number
  }
export type Biopic = Media
export type Attachment = AttachmentsFields & DocumentMeta
export type Bio = Omit<BiosFields, 'photo' | 'category' | 'content' | 'summary'> &
  DocumentMeta & {
    content?: Record<string, any>
    summary?: Record<string, any>
    photo?: Media | null
    category?: Category | null
  }
type Content<F> = Omit<
  F,
  'featureImage' | 'content' | 'category' | 'contributors' | 'attachments' | 'publishedOn'
> &
  DocumentMeta & {
    publishedOn?: string
    featureImage?: Media | null
    content?: AnyBlock[]
    contributors?: Array<{ relation?: Bio | null }>
    attachments?: AttachmentItem[]
  }
type WithSidebars<F> = Omit<Content<F>, 'sidebar' | 'sidebarFirst' | 'sidebarSecond'> & {
  sidebar?: AnyBlock[]
  sidebarFirst?: AnyBlock[]
  sidebarSecond?: AnyBlock[]
}
export type News = WithSidebars<NewsFields>
export type Story = Omit<WithSidebars<StoriesFields>, 'heroImage'> & {
  category?: Category | null
  heroImage?: Media | null
}
export type Photo = PhotosFields &
  DocumentMeta & {
    alt: string
    url?: string
    filename?: string
    mimeType?: string
    width?: number
    height?: number
    filesize?: number
  }
export type Page = WithSidebars<PagesFields>
/** Editable content placed by a page with a fixed layout; `slug` is the part's path. */
export type Part = Omit<PartsFields, 'content'> & DocumentMeta & { content?: AnyBlock[] }
export interface ContentTypes {
  news: News
  stories: Story
  pages: Page
  bios: Bio
  parts: Part
}
export type ContentCollection = keyof ContentTypes
export interface ContentList<T> {
  docs: T[]
  totalDocs: number
  limit: number
  totalPages: number
  page: number
  pagingCounter: number
  hasPrevPage: boolean
  hasNextPage: boolean
  prevPage: number | null
  nextPage: number | null
}
