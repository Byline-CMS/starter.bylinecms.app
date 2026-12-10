import { defineSingletonAdmin } from '@byline/core'

import { SiteSettings } from './schema'

export const SiteSettingsAdmin = defineSingletonAdmin(SiteSettings, {
  group: 'settings',
  tabSets: [
    {
      name: 'settingsTabs',
      tabs: [
        { name: 'siteDetails', label: 'Site', fields: ['site'] },
        { name: 'social', label: 'Social Media', fields: ['socialMedia'] },
        { name: 'notice', label: 'Announcements', fields: ['announcements'] },
      ],
    },
  ],
  layout: { main: ['settingsTabs'] },
})
