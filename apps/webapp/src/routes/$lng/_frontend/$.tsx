import { createFileRoute, notFound } from '@tanstack/react-router'

// Catch-all for URLs that match no public route, so they get the not-found
// page inside the public chrome with a 404 (see `ui/components/route-not-found.tsx`).
export const Route = createFileRoute('/$lng/_frontend/$')({
  loader: () => {
    throw notFound()
  },
})
