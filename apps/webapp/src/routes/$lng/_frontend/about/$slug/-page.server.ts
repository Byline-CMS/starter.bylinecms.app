import { loadAreaPage } from '@/modules/pages/load.server'
import type { PageInput } from '@/lib/page-input'

export const loadPage = (input: PageInput) => loadAreaPage(input, 'about')
