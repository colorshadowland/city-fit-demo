import { AnswerOption } from '@/components/AnswerOption'
import type { AnswerId, Question, QuestionOption } from '@/types/questionnaire'

type QuestionCardProps = {
  question: Question
  selectedOptionId?: AnswerId
  onSelect: (option: QuestionOption) => void
}

export function QuestionCard({
  question,
  selectedOptionId,
  onSelect,
}: QuestionCardProps) {
  return (
    <fieldset>
      <legend className="max-w-2xl text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
        {question.prompt}
      </legend>
      <div className="mt-7 space-y-3">
        {question.options.map((option) => (
          <AnswerOption
            isSelected={selectedOptionId === option.id}
            key={option.id}
            name={question.id}
            onSelect={onSelect}
            option={option}
          />
        ))}
      </div>
    </fieldset>
  )
}
