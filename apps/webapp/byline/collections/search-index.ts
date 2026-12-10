/**
 * Best-effort search-index maintenance for collection lifecycle hooks.
 *
 * Lifecycle hooks run after the write has been committed, and core awaits each
 * handler without catching. An indexing call that throws would not roll the
 * save back; it would tell the editor a persisted save failed, and they would
 * save again. The index is rebuildable and the document is not, so indexing
 * failures are logged and swallowed here. The admin Reindex action, and
 * `client.collection(path).reindex()`, repair a stale index and do surface
 * their errors.
 *
 * `indexDocument` re-reads the published view per locale and upserts or
 * removes it, so publish, unpublish, draft-over-published and plain edits all
 * converge on the same idempotent call. `removeFromIndex` drops every locale.
 */
import { getSystemBylineClient } from '@byline/client/server'
import type { CollectionPath } from '@byline/generated-types'

export async function indexDocument(collectionPath: string, documentId: string): Promise<void> {
  try {
    await getSystemBylineClient()
      .collection(collectionPath as CollectionPath)
      .indexDocument(documentId)
  } catch (error) {
    console.error(`[search] indexing ${collectionPath}/${documentId} failed`, error)
  }
}

export async function removeFromIndex(collectionPath: string, documentId: string): Promise<void> {
  try {
    await getSystemBylineClient()
      .collection(collectionPath as CollectionPath)
      .removeFromIndex(documentId)
  } catch (error) {
    console.error(`[search] removing ${collectionPath}/${documentId} failed`, error)
  }
}
