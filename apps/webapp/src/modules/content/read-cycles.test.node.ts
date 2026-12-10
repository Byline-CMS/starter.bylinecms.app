import { describe, expect, it, vi } from 'vitest'

vi.mock('@byline/client/server', () => ({}))

const { fillCycleReferences } = await import('./read.server')

describe('fillCycleReferences', () => {
  it('fills a repeated relation from the copy populated elsewhere, without sharing it', () => {
    // A gallery whose cover photo is also one of its items: Byline populates
    // the cover and marks the item as a cycle.
    const cover = { id: 'p1', fields: { title: 'Cover' } }
    const doc = {
      fields: {
        featureImage: { targetDocumentId: 'p1', document: cover },
        items: [
          { photo: { targetDocumentId: 'p1', _resolved: true, _cycle: true } },
          { photo: { targetDocumentId: 'p2', document: { id: 'p2', fields: {} } } },
        ],
      },
    }
    fillCycleReferences(doc)
    const filled = (doc.fields.items[0].photo as any).document
    expect(filled).toEqual(cover)
    expect(filled).not.toBe(cover)
    expect(() => JSON.stringify(doc)).not.toThrow()
  })

  it('leaves a cycle alone when nothing in the tree populated its target', () => {
    const doc = { a: { targetDocumentId: 'x', _cycle: true } }
    expect(fillCycleReferences(doc)).toEqual({ a: { targetDocumentId: 'x', _cycle: true } })
  })

  it('leaves a self-reference unexpanded', () => {
    // The reviewer's reproduction: an envelope whose document refers to itself.
    const doc = {
      relation: {
        targetDocumentId: 'a',
        document: {
          id: 'a',
          fields: { self: { targetDocumentId: 'a', _resolved: true, _cycle: true } },
        },
      },
    }
    expect(() => fillCycleReferences(doc)).not.toThrow()
    expect((doc.relation.document.fields.self as any).document).toBeUndefined()
    expect(() => JSON.stringify(doc)).not.toThrow()
  })

  it('stops an A → B → A cycle at the ancestor, including the root', () => {
    const b = {
      id: 'b',
      fields: { back: { targetDocumentId: 'a', _resolved: true, _cycle: true } },
    }
    const root = {
      id: 'a',
      fields: {
        toB: { targetDocumentId: 'b', document: b },
        again: { targetDocumentId: 'b', _resolved: true, _cycle: true },
      },
    }
    expect(() => fillCycleReferences(root)).not.toThrow()
    // The sibling repeat of B is filled; B's reference back to the root A is not.
    const again = (root.fields.again as any).document
    expect(again.id).toBe('b')
    expect(again.fields.back.document).toBeUndefined()
    expect(b.fields.back).not.toHaveProperty('document')
    expect(() => JSON.stringify(root)).not.toThrow()
  })
})
