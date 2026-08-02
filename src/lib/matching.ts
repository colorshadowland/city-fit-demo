import { cityFitElementOrder } from '@/data/elements'
import type { TravelPreference } from '@/types/constraints'
import type { Job } from '@/types/job'
import type {
  CityMatchResult,
  CompletedUserConstraints,
  DestinationCity,
  DestinationCityId,
  EvaluatedScenario,
  LivingScenario,
  MatchContribution,
  MatchingCalculationResult,
  MatchingInput,
  ScenarioWarning,
  TransportationDependence,
} from '@/types/matching'
import type { ElementScores } from '@/types/priority'
import type {
  CityFitElement,
  RiskTreatment,
} from '@/types/questionnaire'

export const demoTakeHomeRate = 0.78

const destinationCityTieOrder: DestinationCityId[] = [
  'fukuoka',
  'hiroshima',
  'nagasaki',
]

export function estimateMonthlyTakeHome(annualSalary: number) {
  // 0.78 is a simplified demo assumption, not tax or financial advice.
  return (annualSalary * demoTakeHomeRate) / 12
}

export function calculateRentBurden(
  monthlyRent: number,
  estimatedMonthlyTakeHome: number,
) {
  if (estimatedMonthlyTakeHome <= 0) return 100

  return (monthlyRent / estimatedMonthlyTakeHome) * 100
}

export function calculateHousingScore(rentBurdenPercent: number) {
  if (rentBurdenPercent <= 25) return 100
  if (rentBurdenPercent <= 30) return 90
  if (rentBurdenPercent <= 35) return 75
  if (rentBurdenPercent <= 40) return 60

  return 40
}

export function calculateWeightedMatch(
  userWeights: ElementScores,
  scenarioScores: ElementScores,
  selectedPriorities: CityFitElement[],
) {
  const contributions: MatchContribution[] = cityFitElementOrder.map(
    (element) => ({
      element,
      userWeight: userWeights[element],
      scenarioScore: scenarioScores[element],
      weightedContribution: userWeights[element] * scenarioScores[element],
      isPriority: selectedPriorities.includes(element),
    }),
  )
  const weightedTotal = contributions.reduce(
    (total, contribution) => total + contribution.weightedContribution,
    0,
  )
  const totalUserWeight = cityFitElementOrder.reduce(
    (total, element) => total + userWeights[element],
    0,
  )
  const unboundedScore =
    totalUserWeight > 0 ? weightedTotal / totalUserWeight : 0
  const matchScore = Math.min(100, Math.max(0, Math.round(unboundedScore)))

  return { contributions, weightedTotal, totalUserWeight, matchScore }
}

function createWarning(
  warning: Omit<ScenarioWarning, 'severity'> & {
    severity?: ScenarioWarning['severity']
  },
): ScenarioWarning {
  return { severity: 'warning', ...warning }
}

function getTransportationIssue(
  preference: TravelPreference,
  dependence: TransportationDependence,
): ScenarioWarning | null {
  if (preference === 'public_transport_preferred') {
    if (dependence === 'medium') {
      return createWarning({
        code: 'transportation_dependence',
        message: 'This scenario may require occasional car use.',
        source: 'transportation',
        element: 'mobility',
      })
    }

    if (dependence === 'high') {
      return createWarning({
        code: 'transportation_dependence',
        message: 'This scenario depends heavily on regular car use.',
        severity: 'violation',
        source: 'transportation',
        element: 'mobility',
      })
    }
  }

  if (preference === 'car_optional' && dependence === 'high') {
    return createWarning({
      code: 'transportation_dependence',
      message: 'This scenario may require more car use than preferred.',
      source: 'transportation',
      element: 'mobility',
    })
  }

  return null
}

function getRiskCondition(
  riskElement: CityFitElement,
  rentLimitExceeded: boolean,
  commuteLimitExceeded: boolean,
  scenario: LivingScenario,
) {
  if (riskElement === 'housing') return rentLimitExceeded
  if (riskElement === 'mobility') return commuteLimitExceeded
  if (riskElement === 'socialFit') return scenario.socialSafetyRisk === 'high'

  return false
}

function getRiskWarning(
  riskElement: CityFitElement,
  riskTreatment: RiskTreatment,
): ScenarioWarning {
  const warningByElement: Partial<
    Record<CityFitElement, Omit<ScenarioWarning, 'severity' | 'source'>>
  > = {
    housing: {
      code: 'rent_limit',
      message: 'Rent burden exceeds your preferred limit.',
      element: 'housing',
    },
    mobility: {
      code: 'commute_limit',
      message: 'Commute exceeds your preferred limit.',
      element: 'mobility',
    },
    socialFit: {
      code: 'social_fit_risk',
      message: 'This scenario has a higher social-fit or safety concern.',
      element: 'socialFit',
    },
  }
  const warning = warningByElement[riskElement] ?? {
    code: 'social_fit_risk' as const,
    message: 'This scenario conflicts with your selected risk preference.',
    element: riskElement,
  }

  return createWarning({
    ...warning,
    severity: riskTreatment === 'exclude' ? 'violation' : 'warning',
    source: 'risk_treatment',
  })
}

function roundToOneDecimal(value: number) {
  return Math.round(value * 10) / 10
}

export function evaluateScenario(
  job: Job,
  city: DestinationCity,
  scenario: LivingScenario,
  finalElementScores: ElementScores,
  selectedPriorities: CityFitElement[],
  constraints: CompletedUserConstraints,
  riskElement: CityFitElement,
  riskTreatment: RiskTreatment,
): EvaluatedScenario {
  const exactMonthlyTakeHome = estimateMonthlyTakeHome(job.annualSalary)
  const exactRentBurden = calculateRentBurden(
    scenario.monthlyRent,
    exactMonthlyTakeHome,
  )
  const rentLimitExceeded =
    exactRentBurden > constraints.maxRentBurdenPercent
  const commuteLimitExceeded =
    scenario.commuteMinutes > constraints.maxCommuteMinutes
  const scenarioElementScores: ElementScores = {
    ...scenario.baseElementScores,
    housing: calculateHousingScore(exactRentBurden),
  }
  const weightedMatch = calculateWeightedMatch(
    finalElementScores,
    scenarioElementScores,
    selectedPriorities,
  )
  const warnings: ScenarioWarning[] = []
  const constraintViolations: ScenarioWarning[] = []

  if (rentLimitExceeded) {
    constraintViolations.push(
      createWarning({
        code: 'rent_limit',
        message: 'Rent burden exceeds your preferred limit.',
        severity: 'violation',
        source: 'practical_constraint',
        element: 'housing',
      }),
    )
  }

  if (commuteLimitExceeded) {
    constraintViolations.push(
      createWarning({
        code: 'commute_limit',
        message: 'Commute exceeds your preferred limit.',
        severity: 'violation',
        source: 'practical_constraint',
        element: 'mobility',
      }),
    )
  }

  const transportationIssue = getTransportationIssue(
    constraints.travelPreference,
    scenario.transportationDependence,
  )

  if (transportationIssue?.severity === 'violation') {
    constraintViolations.push(transportationIssue)
  } else if (transportationIssue) {
    warnings.push(transportationIssue)
  }

  const hasSelectedRisk = getRiskCondition(
    riskElement,
    rentLimitExceeded,
    commuteLimitExceeded,
    scenario,
  )
  const riskWarning = hasSelectedRisk
    ? getRiskWarning(riskElement, riskTreatment)
    : null
  const exclusionReason =
    riskWarning && riskTreatment === 'exclude' ? riskWarning : null

  if (riskWarning && riskTreatment === 'warn') warnings.push(riskWarning)

  return {
    evaluationId: `${job.id}:${scenario.id}`,
    destinationCityId: city.id,
    destinationCityName: city.name,
    jobContext: {
      jobId: job.id,
      companyName: job.companyName,
      roleTitle: job.roleTitle,
      // Recruitment location is retained for display only and never scored.
      originalJobLocation: job.currentCity,
      annualSalary: job.annualSalary,
      employmentType: job.employmentType,
      workStyleDescription: job.workStyleDescription,
    },
    livingScenario: {
      ...scenario,
      baseElementScores: { ...scenario.baseElementScores },
    },
    estimatedMonthlyTakeHome: Math.round(exactMonthlyTakeHome),
    rentBurdenPercent: roundToOneDecimal(exactRentBurden),
    scenarioElementScores,
    ...weightedMatch,
    warnings,
    constraintViolations,
    isEligible: exclusionReason === null,
    exclusionReason,
  }
}

function chooseBestEligibleScenario(
  city: DestinationCity,
  evaluatedScenarios: EvaluatedScenario[],
) {
  const eligibleScenarios = evaluatedScenarios.filter(
    (scenario) =>
      scenario.destinationCityId === city.id && scenario.isEligible,
  )
  const bestScenario = eligibleScenarios.reduce<EvaluatedScenario | null>(
    (best, candidate) => {
      if (best === null || candidate.matchScore > best.matchScore) {
        return candidate
      }

      if (candidate.matchScore < best.matchScore) return best

      return candidate.evaluationId.localeCompare(best.evaluationId) < 0
        ? candidate
        : best
    },
    null,
  )

  if (!bestScenario) {
    throw new Error(`No eligible demo scenario remains for ${city.name}.`)
  }

  return bestScenario
}

export function rankDestinationCities(
  input: MatchingInput,
): MatchingCalculationResult {
  const evaluatedScenarios: EvaluatedScenario[] = []

  for (const city of input.destinationCities) {
    for (const job of input.selectedJobs) {
      for (const scenario of city.livingScenarios) {
        evaluatedScenarios.push(
          evaluateScenario(
            job,
            city,
            scenario,
            input.finalElementScores,
            input.selectedPriorities,
            input.constraints,
            input.riskElement,
            input.riskTreatment,
          ),
        )
      }
    }
  }

  const cityMatchResults = input.destinationCities
    .map((city) => {
      const bestScenario = chooseBestEligibleScenario(
        city,
        evaluatedScenarios,
      )

      return {
        rank: 0,
        destinationCityId: city.id,
        destinationCityName: city.name,
        matchScore: bestScenario.matchScore,
        bestScenario,
      }
    })
    .sort((first, second) => {
      const scoreDifference = second.matchScore - first.matchScore

      if (scoreDifference !== 0) return scoreDifference

      return (
        destinationCityTieOrder.indexOf(first.destinationCityId) -
        destinationCityTieOrder.indexOf(second.destinationCityId)
      )
    })
    .map<CityMatchResult>((result, index) => ({
      ...result,
      rank: index + 1,
    }))

  return { evaluatedScenarios, cityMatchResults }
}
