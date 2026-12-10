import { describe, expect, it } from 'vitest'

import { extractCodeLines } from './utils'

describe('extractCodeLines', () => {
  it('reads highlighted, plain-text and tab children', () => {
    expect(
      extractCodeLines([
        { type: 'code-highlight', text: 'const a = 1' },
        { type: 'linebreak' },
        { type: 'tab' },
        { type: 'text', text: '</Trigger>' },
      ] as any)
    ).toBe('const a = 1\r\n\t</Trigger>')
  })
})
