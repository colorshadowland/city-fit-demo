import { formatAnnualSalary, formatMonthlyRent } from '@/lib/formatters'
import type { CityMatchResult, EvidenceSource } from '@/types/matching'

export function buildEvidenceSources(
  result: CityMatchResult,
): EvidenceSource[] {
  const scenario = result.bestScenario
  const updatedAt = scenario.livingScenario.updatedAt

  return [
    {
      id: 'selected-opportunity',
      factor: 'Selected opportunity',
      providerType: 'Recruitment platform',
      valueUsed: `${scenario.jobContext.roleTitle} · ${scenario.jobContext.originalJobLocation} · ${formatAnnualSalary(scenario.jobContext.annualSalary)} · ${scenario.jobContext.employmentType}`,
      updatedAt,
      demoData: true,
    },
    {
      id: 'housing-and-commute',
      factor: 'Housing and commute',
      providerType: 'Housing and transit data',
      valueUsed: `${scenario.livingScenario.areaName} · ${formatMonthlyRent(scenario.livingScenario.monthlyRent)} monthly rent · ${scenario.livingScenario.commuteMinutes}-minute commute`,
      updatedAt,
      demoData: true,
    },
    {
      id: 'community-and-resilience',
      factor: 'Community and resilience',
      providerType: 'Local government data',
      valueUsed: `Social Fit ${scenario.scenarioElementScores.socialFit}/100 · Resilience ${scenario.scenarioElementScores.resilience}/100`,
      updatedAt,
      demoData: true,
    },
    {
      id: 'weighted-match',
      factor: 'Weighted match calculation',
      providerType: 'City Fit demo model',
      valueUsed: `${result.matchScore}% match · ${scenario.rentBurdenPercent}% estimated rent burden`,
      updatedAt,
      demoData: true,
    },
  ]
}
