import { z } from 'zod'

export const aboutZ = z.object({
  title: z.string().nullable(),
  slug: z.string().nullable(),
})

export type AboutDocument = z.infer<typeof aboutZ>
