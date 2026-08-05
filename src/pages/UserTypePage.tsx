import { useState } from 'react'
import { ArrowRight, BriefcaseBusiness, Check, Users } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { PageHero } from '@/components/PageHero'
import { useAppStore } from '@/hooks/useAppStore'
import { useTranslation } from '@/i18n/useTranslation'
import { resetDemoJourney } from '@/lib/resetDemo'
import { cn } from '@/lib/utils'
import type { UserType } from '@/types/app'

const options: Array<{
  value: UserType
  icon: typeof Users
}> = [
  { value: 'internal', icon: Users },
  { value: 'external', icon: BriefcaseBusiness },
]

export function UserTypePage() {
  const navigate = useNavigate()
  const currentUserType = useAppStore((state) => state.userType)
  const setUserType = useAppStore((state) => state.setUserType)
  const [selectedType, setSelectedType] = useState<UserType | null>(
    currentUserType,
  )
  const { t } = useTranslation()

  function continueJourney() {
    if (!selectedType) return

    if (currentUserType !== selectedType) resetDemoJourney()
    setUserType(selectedType)
    navigate('/jobs')
  }

  return (
    <section aria-labelledby="user-type-title">
      <PageHero
        description={t('userType.description')}
        eyebrow="City Fit"
        title={t('userType.heading')}
        titleId="user-type-title"
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {options.map((option) => {
          const Icon = option.icon
          const selected = selectedType === option.value
          const title = t(`userType.${option.value}.title`)

          return (
            <button
              aria-pressed={selected}
              className={cn(
                'cf-surface group flex min-h-64 w-full flex-col p-6 text-left transition-[border-color,box-shadow,transform,background-color] duration-200 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-[var(--shadow-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:p-7',
                selected &&
                  'border-primary/70 bg-primary/[0.045] shadow-[var(--shadow-2)] ring-1 ring-primary/50',
              )}
              key={option.value}
              onClick={() => setSelectedType(option.value)}
              type="button"
            >
              <div className="flex w-full items-start justify-between gap-4">
                <span className="grid size-11 place-items-center rounded-full border border-border/80 bg-background shadow-[var(--shadow-1)]">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <span
                  className={cn(
                    'grid size-7 place-items-center rounded-full border',
                    selected &&
                      'border-primary bg-primary text-primary-foreground',
                  )}
                >
                  {selected && <Check aria-hidden="true" className="size-4" />}
                </span>
              </div>
              <span className="mt-6 text-xl font-semibold tracking-[-0.025em]">
                {title}
              </span>
              <span className="mt-1 text-sm font-medium text-muted-foreground">
                {t(`userType.${option.value}.subtitle`)}
              </span>
              <span className="mt-4 text-sm leading-6 text-muted-foreground">
                {t(`userType.${option.value}.description`)}
              </span>
              {selected && (
                <span className="sr-only">
                  {t('userType.selectionStatus', { label: title })}
                </span>
              )}
            </button>
          )
        })}
      </div>

      <div className="mt-8 flex justify-end border-t pt-6">
        <button
          className="cf-primary-action"
          disabled={!selectedType}
          onClick={continueJourney}
          type="button"
        >
          {t('common.continue')}
          <ArrowRight aria-hidden="true" className="size-4" />
        </button>
      </div>
    </section>
  )
}
