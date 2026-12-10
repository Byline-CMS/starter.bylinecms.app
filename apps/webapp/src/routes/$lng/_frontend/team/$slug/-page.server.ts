import { loadBioPage } from '@/modules/team/load.server'
import type { PageInput } from '@/lib/page-input'

export const loadPage = (input: PageInput) => loadBioPage(input, '/team')
