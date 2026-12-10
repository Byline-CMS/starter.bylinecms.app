'use client'

import { useId, useState } from 'react'

import { Button, Input } from '@byline/ui/react'

import { useTranslations } from '@/i18n/client'
import { useLangNavigation } from '@/i18n/hooks/use-lang-navigation'
import { MAX_QUERY_LENGTH } from '../search'
import type { Locale } from '@/i18n/i18n-config'

export function SearchForm({ lng, query = '' }: { lng: Locale; query?: string }) {
  const { t } = useTranslations('common')
  const { navigate } = useLangNavigation(lng)
  const [value, setValue] = useState(query)
  const id = useId()

  return (
    <form
      role="search"
      className="not-prose flex items-end gap-2"
      onSubmit={(event) => {
        event.preventDefault()
        const q = value.trim()
        navigate({ href: q ? `/search?q=${encodeURIComponent(q)}` : '/search' })
      }}
    >
      <Input
        id={id}
        name="q"
        type="search"
        label={t('Search')}
        placeHolder={t('Search the site')}
        autoComplete="off"
        maxLength={MAX_QUERY_LENGTH}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        inputWrapperClassName="flex-1"
      />
      <Button type="submit" size="md">
        {t('Search')}
      </Button>
    </form>
  )
}
