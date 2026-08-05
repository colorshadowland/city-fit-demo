import { formatAnnualSalary, formatMonthlyRent } from '@/lib/formatters'
import type { CityMatchResult, EvidenceSource } from '@/types/matching'
import { getEmploymentTypeLabel, getJobCopy, getScenarioCopy } from '@/i18n/domain'
import type { Translator } from '@/i18n/translations'
import type { Language } from '@/types/app'

export function buildEvidenceSources(
  result: CityMatchResult,
  t: Translator,
  language: Language,
): EvidenceSource[] {
  const scenario = result.bestScenario
  const updatedAt = scenario.livingScenario.updatedAt
  const jobCopy = getJobCopy(scenario.jobContext, t)
  const livingCopy = getScenarioCopy(scenario.livingScenario, t)

  return [
    {
      id: 'selected-opportunity',
      factor: t('source.factor.opportunity'),
      providerType: t('source.provider.recruitment'),
      valueUsed: t('source.value.opportunity', {
        role: jobCopy.roleTitle,
        location: jobCopy.currentCity,
        salary: formatAnnualSalary(scenario.jobContext.annualSalary, language),
        employment: getEmploymentTypeLabel(
          scenario.jobContext.employmentType,
          t,
        ),
      }),
      updatedAt,
      demoData: true,
    },
    {
      id: 'housing-and-commute',
      factor: t('source.factor.housing'),
      providerType: t('source.provider.housing'),
      valueUsed: t('source.value.housing', {
        area: livingCopy.areaName,
        rent: formatMonthlyRent(scenario.livingScenario.monthlyRent, language),
        minutes: scenario.livingScenario.commuteMinutes,
      }),
      updatedAt,
      demoData: true,
    },
    {
      id: 'community-and-resilience',
      factor: t('source.factor.community'),
      providerType: t('source.provider.government'),
      valueUsed: t('source.value.community', {
        social: scenario.scenarioElementScores.socialFit,
        resilience: scenario.scenarioElementScores.resilience,
      }),
      updatedAt,
      demoData: true,
    },
    {
      id: 'weighted-match',
      factor: t('source.factor.match'),
      providerType: t('source.provider.model'),
      valueUsed: t('source.value.match', {
        match: result.matchScore,
        burden: scenario.rentBurdenPercent,
      }),
      updatedAt,
      demoData: true,
    },
  ]
}
