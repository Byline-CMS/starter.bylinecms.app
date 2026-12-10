// TODO: create real tests
import { describe, expect, test } from 'vitest'

import { createQueryString, validateSlug } from './utils.framework.ts'

describe('framework utils tests', () => {
  test('test createQueryString', () => {
    const queryString = createQueryString({ foo: 'bar', baz: 'qux' })
    console.log(queryString)
    expect(queryString).toBeDefined()
    expect(queryString).toBe('foo=bar&baz=qux')
  })

  test('validateSlug should fail if the decoded slug is too long', () => {
    const result = validateSlug('a'.repeat(257))
    expect(result).toBe(false)
  })

  // The length limit applies to the decoded slug, not the encoded one - this
  // fixture is 288 characters encoded but only 32 once decoded.
  test('validateSlug should pass if a long encoded slug decodes within the limit', () => {
    const result = validateSlug(
      '%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%95%E0%B8%B4%E0%B8%94%E0%B8%95%E0%B8%B2%E0%B8%A1%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B9%80%E0%B8%88%E0%B8%A3%E0%B8%B4%E0%B8%8D%E0%B9%80%E0%B8%95%E0%B8%B4%E0%B8%9A%E0%B9%82%E0%B8%95%E0%B8%82%E0%B8%AD%E0%B8%87%E0%B8%95%E0%B9%89%E0%B8%99%E0%B9%84%E0%B8%A1%E0%B9%89'
    )
    expect(result).toBe('การติดตามการเจริญเติบโตของต้นไม้')
  })

  test('validateSlug should fail if slug is malformed and cannot be decoded', () => {
    const result = validateSlug('a%*()')
    expect(result).toBe(false)
  })

  test('validateSlug should fail if slug has invalid characters', () => {
    const result = validateSlug('invalid!@#')
    expect(result).toBe(false)
  })

  test('validateSlug should pass if unicode encoded characters are used', () => {
    const result = validateSlug(
      '%E0%B9%81%E0%B8%81%E0%B8%94%E0%B8%81%E0%B8%94%E0%B9%80%E0%B8%81%E0%B8%81%E0%B9%80'
    )
    expect(result).toBe('แกดกดเกกเ')
  })

  test('validateSlug should pass if Thai language is used with simple characters', () => {
    const result = validateSlug('แกดกดเ')
    expect(result).toBe('แกดกดเ')
  })

  test('validateSlug should pass if Thai language is used with complex characters', () => {
    const result = validateSlug('แกดกดเกกื')
    expect(result).toBe('แกดกดเกกื')
  })

  test('validateSlug should pass if CJK language is used', () => {
    const result = validateSlug('こんにちは-世界')
    expect(result).toBe('こんにちは-世界')
  })
})
