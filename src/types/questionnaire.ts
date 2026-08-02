export type CityFitElement =
  | 'housing'
  | 'mobility'
  | 'career'
  | 'dailyLife'
  | 'socialFit'
  | 'resilience'

export type QuestionId = 'q1' | 'q2' | 'q3' | 'q4' | 'q5' | 'q6'
export type AnswerId = `${QuestionId}-${'a' | 'b' | 'c'}`
export type AnswerLabel = 'A' | 'B' | 'C'
export type RiskTreatment = 'exclude' | 'warn'

export type QuestionOption = {
  id: AnswerId
  label: AnswerLabel
  text: string
  element: CityFitElement
  score: 3
}

export type Question = {
  id: QuestionId
  prompt: string
  options: QuestionOption[]
  definesRiskElement?: boolean
}

export type QuestionnaireAnswer = {
  questionId: QuestionId
  optionId: AnswerId
  element: CityFitElement
  score: 3
}

export type RiskTreatmentOption = {
  value: RiskTreatment
  label: 'EXCLUDE' | 'WARN'
  description: string
}
