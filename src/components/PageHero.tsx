type PageHeroProps = {
  eyebrow: string
  title: string
  description: string
  titleId?: string
}

export function PageHero({
  eyebrow,
  title,
  description,
  titleId = 'page-title',
}: PageHeroProps) {
  return (
    <header>
      <p className="text-sm font-medium text-muted-foreground">{eyebrow}</p>
      <h1
        className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl"
        id={titleId}
      >
        {title}
      </h1>
      <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
        {description}
      </p>
    </header>
  )
}
