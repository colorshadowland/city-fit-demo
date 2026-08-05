import { CheckCircle2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { CityFitElement } from '@/types/questionnaire'
import type { TrialItineraryItem } from '@/types/trial'
import { getPriorityLabel } from '@/lib/trialDay'
import { useTranslation } from '@/i18n/useTranslation'

type TrialTimelineProps = {
  confirmedPriorities: CityFitElement[]
  items: TrialItineraryItem[]
  topElements: CityFitElement[]
}

export function TrialTimeline({
  confirmedPriorities,
  items,
  topElements,
}: TrialTimelineProps) {
  const { t } = useTranslation()

  return (
    <ol aria-label={t('trial.timelineAria')} className="relative space-y-5">
      {items.map((item, index) => (
        <li className="relative grid gap-3 pl-10 sm:grid-cols-[5rem_1fr] sm:pl-0" key={item.id}>
          {index < items.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute left-3.5 top-8 h-[calc(100%+1.25rem)] w-px bg-primary/20 sm:left-[6.5rem]"
            />
          )}
          <span
            aria-hidden="true"
            className="absolute left-1.5 top-1.5 flex size-4 items-center justify-center rounded-full border border-primary/30 bg-background shadow-[0_0_0_5px_color-mix(in_oklab,var(--primary),transparent_92%)] sm:left-[6.03125rem]"
          >
            <span className="size-1.5 rounded-full bg-primary" />
          </span>
          <time
            className="text-sm font-semibold tabular-nums text-muted-foreground"
            dateTime={item.time}
          >
            {item.time}
          </time>
          <article className="rounded-xl border border-border/80 bg-card p-5 shadow-[var(--shadow-1)] sm:p-6">
            <h3 className="text-lg font-semibold tracking-[-0.02em]">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {item.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2" aria-label={t('trial.relevantPriorities')}>
              {item.priorityTags.map((priority) => {
                const isConfirmed = confirmedPriorities.includes(priority)
                const isTopElement = topElements.includes(priority)

                return (
                  <span
                    className={cn(
                      'inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs',
                      isConfirmed
                        ? 'border-primary/30 bg-primary/[0.055] font-medium text-primary'
                        : 'text-muted-foreground',
                    )}
                    key={priority}
                  >
                    {isConfirmed && (
                      <CheckCircle2 aria-hidden="true" className="size-3" />
                    )}
                    {getPriorityLabel(priority, t)}
                    {isTopElement && (
                      <span className="text-muted-foreground">
                        {t('trial.strongestInline')}
                      </span>
                    )}
                  </span>
                )
              })}
            </div>
          </article>
        </li>
      ))}
    </ol>
  )
}
