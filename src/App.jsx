import { lazy, Suspense, useCallback, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { SmoothScrollProvider } from './providers/SmoothScrollProvider'
import { MobileActionBar } from './components/layout/MobileActionBar'
import { Intro } from './sections/home/Intro'
import { Home } from './pages/Home'
import { PageTransition } from './components/motion/PageTransition'

const About = lazy(() => import('./pages/About').then((m) => ({ default: m.About })))
const Services = lazy(() => import('./pages/Services').then((m) => ({ default: m.Services })))
const DivisionPage = lazy(() => import('./pages/DivisionPage').then((m) => ({ default: m.DivisionPage })))
const Contact = lazy(() => import('./pages/Contact').then((m) => ({ default: m.Contact })))
const NotFound = lazy(() => import('./pages/NotFound').then((m) => ({ default: m.NotFound })))

function RouteFallback() {
  return <div className="min-h-screen bg-[var(--abyss)]" aria-hidden="true" />
}

function AnimatedRoutes({ heroReady }) {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <Suspense fallback={<RouteFallback />}>
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <PageTransition>
                <Home heroReady={heroReady} />
              </PageTransition>
            }
          />
          <Route
            path="/about"
            element={
              <PageTransition>
                <About />
              </PageTransition>
            }
          />
          <Route
            path="/services"
            element={
              <PageTransition>
                <Services />
              </PageTransition>
            }
          />
          <Route
            path="/services/:divisionId"
            element={
              <PageTransition>
                <DivisionPage />
              </PageTransition>
            }
          />
          <Route
            path="/contact"
            element={
              <PageTransition>
                <Contact />
              </PageTransition>
            }
          />
          <Route
            path="*"
            element={
              <PageTransition>
                <NotFound />
              </PageTransition>
            }
          />
        </Routes>
      </Suspense>
    </AnimatePresence>
  )
}

export default function App() {
  // Keep Intro at app shell level so it never replays on route changes back to "/"
  const [heroReady, setHeroReady] = useState(false)
  const handleIntroComplete = useCallback(() => setHeroReady(true), [])

  return (
    <BrowserRouter>
      <SmoothScrollProvider>
        <Intro onComplete={handleIntroComplete} />
        <AnimatedRoutes heroReady={heroReady} />
        <MobileActionBar />
      </SmoothScrollProvider>
    </BrowserRouter>
  )
}
