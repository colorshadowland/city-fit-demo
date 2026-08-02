type QuestionnaireProgressProps = {
  currentQuestion: number
  totalQuestions: number
}

export function QuestionnaireProgress({
  currentQuestion,
  totalQuestions,
}: QuestionnaireProgressProps) {
  const progress = (currentQuestion / totalQuestions) * 100

  return (
    <div className="mb-10">
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-medium">
          Question {currentQuestion} of {totalQuestions}
        </span>
        <span className="text-muted-foreground">City Fit Questionnaire</span>
      </div>
      <div
        aria-label={`Question ${currentQuestion} of ${totalQuestions}`}
        aria-valuemax={totalQuestions}
        aria-valuemin={1}
        aria-valuenow={currentQuestion}
        className="h-2 overflow-hidden rounded-full bg-border"
        role="progressbar"
      >
        <div
          className="h-full rounded-full bg-primary"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}
