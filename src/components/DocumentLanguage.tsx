import { useEffect } from 'react'
import { useAppStore } from '@/hooks/useAppStore'

export function DocumentLanguage() {
  const language = useAppStore((state) => state.language)

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  return null
}
