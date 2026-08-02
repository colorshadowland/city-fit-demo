import { Link } from 'react-router-dom'

export function AppHeader() {
  return (
    <header className="border-b bg-background">
      <div className="mx-auto flex w-full max-w-3xl items-center justify-between px-6 py-4">
        <Link
          className="text-lg font-semibold tracking-tight text-foreground"
          to="/jobs"
        >
          City Fit
        </Link>
        <span className="rounded-full border px-2.5 py-1 text-xs font-medium text-muted-foreground">
          Demo mode
        </span>
      </div>
    </header>
  )
}
