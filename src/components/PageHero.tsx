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
    <header className="max-w-4xl">
      <p className="cf-eyebrow">{eyebrow}</p>
      <h1
        className="cf-page-title"
        id={titleId}
      >
        {title}
      </h1>
      <p className="cf-lead">
        {description}
      </p>
    </header>
  )
}
