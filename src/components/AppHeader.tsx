import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'

export function AppHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/88 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-[90rem] items-center justify-between px-5 sm:px-8">
        <Link
          className="group inline-flex items-center gap-2.5 rounded-full text-base font-semibold tracking-[-0.025em] text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/35 focus-visible:ring-offset-4"
          to="/jobs"
        >
          <span className="grid size-8 place-items-center rounded-[0.7rem] bg-primary text-primary-foreground shadow-[0_5px_16px_color-mix(in_oklab,var(--primary),transparent_72%)] transition-transform duration-200 ease-out group-hover:-translate-y-0.5">
            <Compass aria-hidden="true" className="size-4" strokeWidth={2.2} />
          </span>
          <span>City Fit</span>
        </Link>
        <span className="cf-meta-badge">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-success" />
          Local demo
        </span>
      </div>
    </header>
  )
}
