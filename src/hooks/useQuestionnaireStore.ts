import { create } from 'zustand'
import type {
  CityFitElement,
  QuestionId,
  QuestionnaireAnswer,
  QuestionOption,
  RiskTreatment,
} from '@/types/questionnaire'

type QuestionnaireState = {
  answers: Partial<Record<QuestionId, QuestionnaireAnswer>>
  currentQuestionIndex: number
  riskElement: CityFitElement | null
  riskTreatment: RiskTreatment | null
  answerQuestion: (questionId: QuestionId, option: QuestionOption) => void
  setCurrentQuestionIndex: (index: number) => void
  setRiskTreatment: (treatment: RiskTreatment) => void
  resetQuestionnaire: () => void
}

const firstQuestionIndex = 0
const lastQuestionIndex = 5

export const useQuestionnaireStore = create<QuestionnaireState>((set) => ({
  answers: {},
  currentQuestionIndex: firstQuestionIndex,
  riskElement: null,
  riskTreatment: null,
  answerQuestion: (questionId, option) =>
    set((state) => {
      const previousAnswer = state.answers[questionId]
      const changedRiskAnswer =
        questionId === 'q4' && previousAnswer?.optionId !== option.id

      return {
        answers: {
          ...state.answers,
          [questionId]: {
            questionId,
            optionId: option.id,
            element: option.element,
            score: option.score,
          },
        },
        riskElement:
          questionId === 'q4' ? option.element : state.riskElement,
        riskTreatment: changedRiskAnswer ? null : state.riskTreatment,
      }
    }),
  setCurrentQuestionIndex: (index) =>
    set({
      currentQuestionIndex: Math.min(
        Math.max(index, firstQuestionIndex),
        lastQuestionIndex,
      ),
    }),
  setRiskTreatment: (riskTreatment) => set({ riskTreatment }),
  resetQuestionnaire: () =>
    set({
      answers: {},
      currentQuestionIndex: firstQuestionIndex,
      riskElement: null,
      riskTreatment: null,
    }),
}))
