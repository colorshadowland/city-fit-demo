import { Outlet, useLocation } from 'react-router-dom'
import { AppHeader } from '@/components/AppHeader'
import { ProgressIndicator } from '@/components/ProgressIndicator'
import { flowSteps } from '@/data/navigation'
import { cn } from '@/lib/utils'

export function AppLayout() {
  const { pathname } = useLocation()
  const currentIndex = Math.max(
    flowSteps.findIndex((step) => step.path === pathname),
    0,
  )
  const usesWideLayout = pathname === '/results'
  const showsProgress = pathname !== '/user-type'

  return (
    <div className="min-h-svh bg-background text-foreground">
      <AppHeader />
      {showsProgress && (
        <ProgressIndicator currentIndex={currentIndex} steps={flowSteps} />
      )}
      <main
        className={cn(
          'mx-auto w-full px-6 py-16',
          usesWideLayout ? 'max-w-6xl' : 'max-w-3xl',
        )}
      >
        <Outlet />
      </main>
    </div>
  )
}
