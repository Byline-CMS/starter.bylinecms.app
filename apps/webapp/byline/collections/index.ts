import { SiteSettings } from '../singletons/site-settings/schema'
import { BioCategories } from './categories/bio-categories/schema'
import { StoryCategories } from './categories/story-categories/schema'
import { Bios } from './content-types/bios/schema'
import { Galleries } from './content-types/galleries/schema'
import { News } from './content-types/news/schema'
import { Pages } from './content-types/pages/schema'
import { Parts } from './content-types/parts/schema'
import { Stories } from './content-types/stories/schema'
import { Languages } from './misc/languages/schema'
import { PartNamespace } from './misc/part-namespace/schema'
import { Attachments } from './uploads/attachments/schema'
import { Media } from './uploads/media/schema'
import { Photos } from './uploads/photos/schema'
import { Videos } from './uploads/videos/schema'

export const collections = [
  Pages,
  News,
  Stories,
  Parts,
  Bios,
  BioCategories,
  StoryCategories,
  PartNamespace,
  Languages,
  Galleries,
  Media,
  Photos,
  Videos,
  Attachments,
  SiteSettings,
]
