import { validateAdminConfigs, validateBlockAdminConfigs } from '@byline/core'
import { describe, expect, it } from 'vitest'

import { adminConfigs, blockAdminConfigs, collectionGroups } from './admin-registry'
import { collections } from './collections'

// The admin validates these at startup and shows an error page when one fails,
// for example when a form layout still names a field that was removed.
describe('admin configs', () => {
  it('match the collection schemas', () => {
    expect(() =>
      validateAdminConfigs(adminConfigs as any, collections as any, collectionGroups)
    ).not.toThrow()
  })

  it('match the block schemas', () => {
    expect(() =>
      validateBlockAdminConfigs(blockAdminConfigs as any, collections as any)
    ).not.toThrow()
  })
})
