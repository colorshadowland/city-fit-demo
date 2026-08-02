import type { UserConstraints } from '@/types/constraints'
import type { EmploymentType, Job } from '@/types/job'
import type { ElementScores } from '@/types/priority'
import type {
  CityFitElement,
  RiskTreatment,
} from '@/types/questionnaire'

export type DestinationCityId = 'fukuoka' | 'hiroshima' | 'nagasaki'
export type TransportationDependence = 'low' | 'medium' | 'high'
export type SocialSafetyRisk = 'low' | 'medium' | 'high'
export type MatchingStatus = 'idle' | 'matching' | 'complete'
export type CardSide = 'front' | 'back'
export type HiddenRiskSeverity = 'low' | 'medium' | 'high'
export type HiddenRiskReasonType =
  | 'question4_risk'
  | 'constraint'
  | 'priority'
  | 'trade_off'
export type HiddenRiskTreatmentLabel =
  | 'Priority warning'
  | 'Outside your preferred limit'
  | 'Trade-off'
  | 'Within limit'
export type ProviderType =
  | 'Recruitment platform'
  | 'Housing and transit data'
  | 'Local government data'
  | 'City Fit demo model'

export type DestinationCity = {
  id: DestinationCityId
  name: string
  description: string
  demoData: true
  livingScenarios: LivingScenario[]
}

export type LivingScenario = {
  id: string
  cityId: DestinationCityId
  areaName: string
  monthlyRent: number
  commuteMinutes: number
  transportationDependence: TransportationDependence
  socialSafetyRisk: SocialSafetyRisk
  baseElementScores: ElementScores
  description: string
  updatedAt: string
  providerType: 'fictional_demo_dataset'
  demoData: true
}

export type MatchJobContext = {
  jobId: Job['id']
  companyName: Job['companyName']
  roleTitle: Job['roleTitle']
  originalJobLocation: Job['currentCity']
  annualSalary: Job['annualSalary']
  employmentType: EmploymentType
  workStyleDescription: Job['workStyleDescription']
}

export type MatchContribution = {
  element: CityFitElement
  userWeight: number
  scenarioScore: number
  weightedContribution: number
  isPriority: boolean
}

export type ScenarioWarningCode =
  | 'rent_limit'
  | 'commute_limit'
  | 'transportation_dependence'
  | 'social_fit_risk'

export type ScenarioWarning = {
  code: ScenarioWarningCode
  message: string
  severity: 'warning' | 'violation'
  source: 'practical_constraint' | 'risk_treatment' | 'transportation'
  element?: CityFitElement
}

export type EvaluatedScenario = {
  evaluationId: string
  destinationCityId: DestinationCityId
  destinationCityName: string
  jobContext: MatchJobContext
  livingScenario: LivingScenario
  estimatedMonthlyTakeHome: number
  rentBurdenPercent: number
  scenarioElementScores: ElementScores
  contributions: MatchContribution[]
  weightedTotal: number
  totalUserWeight: number
  matchScore: number
  warnings: ScenarioWarning[]
  constraintViolations: ScenarioWarning[]
  isEligible: boolean
  exclusionReason: ScenarioWarning | null
}

export type CityMatchResult = {
  rank: number
  destinationCityId: DestinationCityId
  destinationCityName: string
  matchScore: number
  bestScenario: EvaluatedScenario
}

export type CompletedUserConstraints = {
  maxRentBurdenPercent: number
  maxCommuteMinutes: number
  travelPreference: NonNullable<UserConstraints['travelPreference']>
}

export type MatchingInput = {
  selectedJobs: Job[]
  destinationCities: readonly DestinationCity[]
  finalElementScores: ElementScores
  selectedPriorities: CityFitElement[]
  constraints: CompletedUserConstraints
  riskElement: CityFitElement
  riskTreatment: RiskTreatment
}

export type MatchingCalculationResult = {
  evaluatedScenarios: EvaluatedScenario[]
  cityMatchResults: CityMatchResult[]
}

export type FormattedFitReason = {
  element: CityFitElement
  label: string
  explanation: string
  scenarioScore: number
  weightedContribution: number
}

export type HiddenRisk = {
  id: string
  element: CityFitElement
  title: string
  description: string
  severity: HiddenRiskSeverity
  reasonType: HiddenRiskReasonType
  treatmentLabel: HiddenRiskTreatmentLabel
  value?: string
  preferredLimit?: string
}

export type HiddenRiskUserState = CompletedUserConstraints & {
  riskElement: CityFitElement
  riskTreatment: RiskTreatment
  selectedPriorities: CityFitElement[]
}

export type EvidenceSource = {
  id: string
  factor: string
  providerType: ProviderType
  valueUsed: string
  updatedAt: string
  demoData: true
}
