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
    <fieldset className="rounded-2xl border border-border/75 bg-card p-6 shadow-[var(--shadow-1)] sm:p-9">
      <legend className="max-w-3xl px-1 text-2xl font-semibold leading-[1.18] tracking-[-0.035em] sm:text-4xl">
        {question.prompt}
      </legend>
      <div className="mt-8 space-y-3.5">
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
