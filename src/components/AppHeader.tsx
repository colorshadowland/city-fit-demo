import { Link } from 'react-router-dom'
import { LanguageSelector } from '@/components/LanguageSelector'
import { useAppStore } from '@/hooks/useAppStore'
import { useTranslation } from '@/i18n/useTranslation'

export function AppHeader() {
  const userType = useAppStore((state) => state.userType)
  const { t } = useTranslation()

  return (
    <header className="border-b bg-background">
      <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
        <Link
          aria-label={t('header.homeLabel')}
          className="shrink-0 text-lg font-semibold tracking-tight text-foreground"
          to={userType ? '/jobs' : '/user-type'}
        >
          City Fit
        </Link>
        <div className="flex min-w-0 items-center justify-end gap-2">
          <span className="hidden rounded-full border px-2.5 py-1 text-xs font-medium text-muted-foreground sm:inline-flex">
            {t('common.demoMode')}
          </span>
          <LanguageSelector />
        </div>
      </div>
    </header>
  )
}
