import { defineCollection } from '@byline/core'

import { publishedOnField } from '../../../fields/published-on-field'
import {
  CONTENT_BLOCKS,
  commonFields,
  optionsField,
  SIDEBAR_BLOCKS,
  STANDARD_WORKFLOW,
} from '../../shared/content'

export const Pages = defineCollection({
  path: 'pages',
  labels: { singular: 'Page', plural: 'Pages' },
  workflow: STANDARD_WORKFLOW,
  search: {
    body: [{ field: 'title', boost: 2 }, 'sub', 'summary', 'content'],
    zones: ['site'],
  },
  useAsTitle: 'title',
  useAsPath: 'title',
  advertiseLocales: true,
  linksInEditor: true,
  showStats: true,
  buildDocumentPath: (doc) =>
    doc.path
      ? `${doc.fields?.area && doc.fields.area !== 'root' ? `/${doc.fields.area}` : ''}/${doc.path}`
      : null,
  fields: [
    ...commonFields,
    optionsField,
    {
      name: 'area',
      label: 'Area',
      type: 'select',
      defaultValue: 'root',
      helpText:
        "The site section this page belongs to. It sets the start of the page's URL, as in /about/about-us; Root adds nothing. Changing it changes the URL.",
      options: [
        { value: 'root', label: 'Root' },
        { value: 'about', label: 'About' },
        { value: 'legal', label: 'Legal' },
      ],
    },
    {
      name: 'sidebarFirst',
      label: 'First sidebar',
      type: 'blocks',
      optional: true,
      blocks: [...SIDEBAR_BLOCKS],
    },
    {
      name: 'sidebarSecond',
      label: 'Second sidebar',
      type: 'blocks',
      optional: true,
      blocks: [...SIDEBAR_BLOCKS],
    },
    {
      name: 'content',
      label: 'Content',
      type: 'blocks',
      optional: true,
      blocks: [...CONTENT_BLOCKS],
    },
    publishedOnField,
  ],
})
