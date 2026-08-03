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
  const titleId = `question-${question.id}-title`

  return (
    <div
      aria-labelledby={titleId}
      className="min-w-0 rounded-2xl border border-border/75 bg-card px-5 py-6 shadow-[var(--shadow-1)] min-[360px]:px-6 min-[360px]:py-7 sm:p-9"
      role="radiogroup"
    >
      <h1
        className="w-full max-w-full break-words text-[clamp(2rem,8.5vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.035em] sm:max-w-3xl sm:text-4xl sm:leading-[1.18]"
        id={titleId}
      >
        {question.prompt}
      </h1>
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
    </div>
  )
}
