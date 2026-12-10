/** Every collection, singleton and block admin config, shared by `admin.config.ts` and its test. */
import { FAQBlockAdmin } from './blocks/faq-block.admin'
import { PhotoBlockAdmin } from './blocks/photo-block.admin'
import { QuoteBlockAdmin } from './blocks/quote-block.admin'
import { TimelineBlockAdmin } from './blocks/timeline-block.admin'
import { VideoBlockAdmin } from './blocks/video-block.admin'
import { VideoEmbedBlockAdmin } from './blocks/video-embed-block.admin'
import { BioCategoriesAdmin } from './collections/categories/bio-categories/admin'
import { StoryCategoriesAdmin } from './collections/categories/story-categories/admin'
import { BiosAdmin } from './collections/content-types/bios/admin'
import { GalleriesAdmin } from './collections/content-types/galleries/admin'
import { NewsAdmin } from './collections/content-types/news/admin'
import { PagesAdmin } from './collections/content-types/pages/admin'
import { PartsAdmin } from './collections/content-types/parts/admin'
import { StoriesAdmin } from './collections/content-types/stories/admin'
import { LanguagesAdmin } from './collections/misc/languages/admin'
import { PartNamespaceAdmin } from './collections/misc/part-namespace/admin'
import { AttachmentsAdmin } from './collections/uploads/attachments/admin'
import { MediaAdmin } from './collections/uploads/media/admin'
import { PhotosAdmin } from './collections/uploads/photos/admin'
import { VideosAdmin } from './collections/uploads/videos/admin'
import { SiteSettingsAdmin } from './singletons/site-settings/admin'

export const collectionGroups = ['content', 'uploads', 'categories', 'settings'].map((name) => ({
  name,
  label: name,
}))

export const adminConfigs = [
  BioCategoriesAdmin,
  StoryCategoriesAdmin,
  BiosAdmin,
  GalleriesAdmin,
  NewsAdmin,
  PagesAdmin,
  PartsAdmin,
  StoriesAdmin,
  LanguagesAdmin,
  PartNamespaceAdmin,
  AttachmentsAdmin,
  MediaAdmin,
  PhotosAdmin,
  VideosAdmin,
  SiteSettingsAdmin,
]

export const blockAdminConfigs = [
  FAQBlockAdmin,
  PhotoBlockAdmin,
  QuoteBlockAdmin,
  TimelineBlockAdmin,
  VideoBlockAdmin,
  VideoEmbedBlockAdmin,
]
