import { ArrowRight } from 'lucide-react'
import { Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { PageHero } from '@/components/PageHero'
import { useAppStore } from '@/hooks/useAppStore'
import { useTranslation } from '@/i18n/useTranslation'

export function RequireUserType() {
  const location = useLocation()
  const navigate = useNavigate()
  const userType = useAppStore((state) => state.userType)
  const { t } = useTranslation()

  if (userType) return <Outlet />

  if (location.pathname === '/') return <Navigate replace to="/user-type" />

  return (
    <section aria-labelledby="user-type-access-title">
      <PageHero
        description={t('guard.description')}
        eyebrow={t('guard.eyebrow')}
        title={t('guard.title')}
        titleId="user-type-access-title"
      />
      <button
        className="mt-8 inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        onClick={() => navigate('/user-type', { replace: true })}
        type="button"
      >
        {t('guard.action')}
        <ArrowRight aria-hidden="true" className="size-4" />
      </button>
    </section>
  )
}
