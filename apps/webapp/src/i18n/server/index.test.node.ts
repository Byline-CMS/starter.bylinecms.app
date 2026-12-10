import { describe, expect, test, vi } from 'vitest'

import { getTranslations, useTranslations } from '.'

// Hoisted mock, without any returned mock functions.
// to test server-only modules.
vi.mock('server-only', () => {
  return {
    // mock server-only module
  }
})

describe('translations', () => {
  test('get translations for the common namespace with getTranslations', async () => {
    const translations = await getTranslations('en')
    expect(translations.common.Home).toEqual('Home')
  })
  test('get translations for the common namespace with useTranslations', async () => {
    const { t } = await useTranslations('th', 'common')
    expect(t('Home')).toEqual('หน้าหลัก')
  })
})
