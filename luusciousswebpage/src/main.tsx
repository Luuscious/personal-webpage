
import { StrictMode, lazy, Suspense, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
type WindowWithDiceLoader = Window & {
  loadDiceRenderer?: () => Promise<void>
}

  ; (window as WindowWithDiceLoader).loadDiceRenderer = async () => {
    // @ts-expect-error The renderer is a JavaScript module loaded for its side effects.
    await import('./crapsgame/script.js')
  }

const StockAnalysisDashboard = lazy(
  () => import('./stockAnalysisDashboard/stockAnalysisDashboard.tsx')
)

function DashboardLoader() {
  const [shouldLoad, setShouldLoad] = useState(false)

  useEffect(() => {
    const dashboardElement = document.getElementById('stock-analysis-dashboard')

    if (!dashboardElement) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      {
        rootMargin: '300px 0px',
      }
    )

    observer.observe(dashboardElement)

    return () => observer.disconnect()
  }, [])

  if (!shouldLoad) return null

  return (
    <Suspense fallback={<div>Loading stock dashboard...</div>}>
      <StockAnalysisDashboard />
    </Suspense>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DashboardLoader />
  </StrictMode>,
)
