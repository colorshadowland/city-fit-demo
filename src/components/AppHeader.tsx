import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import { LanguageSelector } from '@/components/LanguageSelector'
import { useAppStore } from '@/hooks/useAppStore'
import { useTranslation } from '@/i18n/useTranslation'

export function AppHeader() {
  const userType = useAppStore((state) => state.userType)
  const { t } = useTranslation()

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/88 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-[90rem] items-center justify-between gap-3 px-5 sm:px-8">
        <Link
          aria-label={t('header.homeLabel')}
          className="group inline-flex items-center gap-2.5 rounded-full text-base font-semibold tracking-[-0.025em] text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/35 focus-visible:ring-offset-4"
          to={userType ? '/jobs' : '/user-type'}
        >
          <span className="grid size-8 place-items-center rounded-[0.7rem] bg-primary text-primary-foreground shadow-[0_5px_16px_color-mix(in_oklab,var(--primary),transparent_72%)] transition-transform duration-200 ease-out group-hover:-translate-y-0.5">
            <Compass aria-hidden="true" className="size-4" strokeWidth={2.2} />
          </span>
          <span>City Fit</span>
        </Link>
        <div className="flex min-w-0 items-center justify-end gap-2">
          <span className="cf-meta-badge hidden sm:inline-flex">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-success"
            />
            {t('common.demoMode')}
          </span>
          <LanguageSelector />
        </div>
      </div>
    </header>
  )
}
