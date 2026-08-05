import { useCallback } from 'react'
import { useAppStore } from '@/hooks/useAppStore'
import {
  translate,
  type TranslationKey,
  type TranslationValues,
} from '@/i18n/translations'

export function useTranslation() {
  const language = useAppStore((state) => state.language)
  const setLanguage = useAppStore((state) => state.setLanguage)
  const t = useCallback(
    (
      key: TranslationKey | string,
      values?: TranslationValues,
      fallback?: string,
    ) => translate(language, key, values, fallback),
    [language],
  )

  return { language, setLanguage, t }
}
