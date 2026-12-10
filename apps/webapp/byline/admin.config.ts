import { createAiAssistant } from '@byline/ai/assistant'
import { defineAdminConfig } from '@byline/core'
import { aiAssistTransport } from '@byline/host-tanstack-start/integrations/byline-ai-assistant'

import { adminConfigs, blockAdminConfigs, collectionGroups } from './admin-registry'
import { collections } from './collections'
import { LexicalRichTextSite } from './fields/richtext/lexical-richtext-site'
import { i18n } from './i18n'
import { routes } from './routes'

defineAdminConfig({
  collections,
  i18n,
  routes,
  collectionGroups,
  admin: adminConfigs,
  blockAdmin: blockAdminConfigs,
  // The AI assistant panel beside every document form. The server shows it only to
  // administrators holding `ai.use` (see `registerAiAbilities` in `server.config.ts`)
  // when a provider API key is set. Imported here only, so it stays off public bundles.
  assistant: createAiAssistant({ transport: aiAssistTransport }),
  fields: { richText: { editor: LexicalRichTextSite } },
})
