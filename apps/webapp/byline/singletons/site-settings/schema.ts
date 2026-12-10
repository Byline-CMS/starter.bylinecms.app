import { defineSingleton, SINGLE_STATUS_WORKFLOW } from '@byline/core'
export const SiteSettings = defineSingleton({
  path: 'site-settings',
  label: 'Site settings',
  workflow: SINGLE_STATUS_WORKFLOW,
  fields: [
    {
      name: 'site',
      label: 'Site',
      type: 'group',
      fields: [
        { name: 'name', label: 'Name', type: 'text' },
        {
          name: 'heroHeadline',
          label: 'Hero headline',
          type: 'text',
          localized: true,
          optional: true,
          helpText:
            'The large line on the home page hero. The site name is used when this is empty.',
        },
        { name: 'summary', label: 'Summary', type: 'textArea', localized: true, optional: true },
        {
          name: 'heroImage',
          label: 'Hero image',
          type: 'relation',
          targetCollection: 'media',
          optional: true,
        },
      ],
    },
    {
      name: 'socialMedia',
      label: 'Social media',
      type: 'group',
      fields: [
        { name: 'linkedin', label: 'LinkedIn', type: 'text', optional: true },
        { name: 'youtube', label: 'YouTube', type: 'text', optional: true },
        { name: 'facebook', label: 'Facebook', type: 'text', optional: true },
        { name: 'instagram', label: 'Instagram', type: 'text', optional: true },
        { name: 'x', label: 'X', type: 'text', optional: true },
        { name: 'bluesky', label: 'Bluesky', type: 'text', optional: true },
      ],
    },
    {
      name: 'announcements',
      label: 'Announcements',
      type: 'group',
      fields: [
        {
          name: 'announcement',
          label: 'Announcement',
          type: 'richText',
          localized: true,
          optional: true,
        },
        { name: 'enableAnnouncement', label: 'Enabled', type: 'checkbox', optional: true },
      ],
    },
  ],
})
