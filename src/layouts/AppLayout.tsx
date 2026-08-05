import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { AppHeader } from '@/components/AppHeader'
import { ProgressIndicator } from '@/components/ProgressIndicator'
import { flowSteps } from '@/data/navigation'
import { useAppStore } from '@/hooks/useAppStore'
import { cn } from '@/lib/utils'

export function AppLayout() {
  const { pathname } = useLocation()
  const reduceMotion = useReducedMotion()
  const userType = useAppStore((state) => state.userType)
  const currentIndex = Math.max(
    flowSteps.findIndex((step) => step.path === pathname),
    0,
  )
  const usesWideLayout = pathname === '/jobs' || pathname === '/results'
  const usesMediumLayout = [
    '/priorities',
    '/city-type',
    '/trial',
    '/registration',
    '/confirmation',
  ].includes(pathname)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  const showsProgress = pathname !== '/user-type' && userType !== null

  return (
    <div className="min-h-svh bg-background text-foreground">
      <AppHeader />
      {showsProgress && (
        <ProgressIndicator currentIndex={currentIndex} steps={flowSteps} />
      )}
      <main
        className={cn(
          'mx-auto w-full px-5 py-12 sm:px-8 sm:py-16 lg:py-20',
          usesWideLayout
            ? 'max-w-[90rem]'
            : usesMediumLayout
              ? 'max-w-5xl'
              : 'max-w-4xl',
        )}
      >
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          key={pathname}
          transition={{
            duration: reduceMotion ? 0 : 0.32,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <Outlet />
        </motion.div>
      </main>
    </div>
  )
}
