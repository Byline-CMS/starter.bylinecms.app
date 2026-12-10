'use client'

import type React from 'react'
import { createContext, useContext, useMemo } from 'react'

import type { News, Story } from '@/modules/content/types'

interface ContextType {
  recentNews: News[] | null
  recentStories: Story[] | null
}
const Context = createContext<ContextType | undefined>(undefined)

interface SharedContentProviderProps {
  recentNews: News[] | null
  recentStories: Story[] | null
  children: React.ReactNode
}

export function SharedContentProvider({
  children,
  recentNews,
  recentStories,
}: SharedContentProviderProps): React.JSX.Element {
  const contextValue = useMemo(() => {
    return { recentNews, recentStories }
  }, [recentNews, recentStories])

  return <Context value={contextValue}>{children}</Context>
}

// Hook helper
export function useSharedContentContext(): ContextType {
  const context = useContext(Context)
  if (context === undefined) {
    throw new Error('useSharedContentContext must be used within a SharedContentProvider')
  }
  return context
}
