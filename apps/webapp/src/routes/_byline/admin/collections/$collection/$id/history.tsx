import { createCollectionHistoryRoute } from '@byline/host-tanstack-start/routes'

export const Route = createCollectionHistoryRoute(
  '/_byline/admin/collections/$collection/$id/history'
)
