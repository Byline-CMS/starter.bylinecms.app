import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { Highlight } from './highlight'

describe('Highlight', () => {
  it('wraps the delimited matches in mark elements', () => {
    expect(
      renderToStaticMarkup(<Highlight text="a <mark>river</mark> and <mark>trees</mark>" />)
    ).toBe('a <mark>river</mark> and <mark>trees</mark>')
  })

  it('renders any other markup as escaped text', () => {
    const html = renderToStaticMarkup(
      <Highlight text={'<img src=x onerror="alert(1)"> <mark>ok</mark>'} />
    )
    expect(html).not.toContain('<img')
    expect(html).toContain('&lt;img src=x')
    expect(html).toContain('<mark>ok</mark>')
  })
})
