import { useTranslation } from '@/i18n/useTranslation'
import { cn } from '@/lib/utils'
import type { Language } from '@/types/app'

const languageOptions: Array<{ value: Language; compactLabel: string }> = [
  { value: 'en', compactLabel: 'EN' },
  { value: 'ja', compactLabel: '日本語' },
]

export function LanguageSelector() {
  const { language, setLanguage, t } = useTranslation()

  return (
    <div
      aria-label={t('language.label')}
      className="inline-flex shrink-0 rounded-full border border-border/80 bg-card/90 p-0.5 shadow-[var(--shadow-1)] backdrop-blur"
      role="group"
    >
      {languageOptions.map((option) => {
        const selected = language === option.value
        const languageName = t(
          option.value === 'en' ? 'language.english' : 'language.japanese',
        )

        return (
          <button
            aria-label={languageName}
            aria-pressed={selected}
            className={cn(
              'min-h-8 rounded-full px-2.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              selected
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground',
            )}
            key={option.value}
            lang={option.value}
            onClick={() => setLanguage(option.value)}
            type="button"
          >
            {option.compactLabel}
          </button>
        )
      })}
    </div>
  )
}
