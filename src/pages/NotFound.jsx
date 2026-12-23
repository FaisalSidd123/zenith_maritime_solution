import { useEffect, useState } from 'react'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { PageMeta } from '../components/seo/PageMeta'
import { Container } from '../components/layout/Container'
import { Button } from '../components/ui/Button'
import { Eyebrow } from '../components/ui/Eyebrow'
import { Compass } from '../components/brand/Compass'
import { useReducedMotion } from '../hooks/useReducedMotion'

export function NotFound() {
  const reducedMotion = useReducedMotion()
  const [angle, setAngle] = useState(reducedMotion ? 0 : 215)

  useEffect(() => {
    if (reducedMotion) return undefined
    const timer = window.setTimeout(() => setAngle(0), 220)
    return () => window.clearTimeout(timer)
  }, [reducedMotion])

  return (
    <div className="flex min-h-screen flex-col bg-[var(--abyss)] text-white">
      <PageMeta title="Page Not Found | Zenith Maritime Solutions (ZEMS)" description="The requested page could not be found." />
      <Navbar solidAlways />

      <main className="flex flex-1 items-center pt-[68px]">
        <Container className="py-24 text-center">
          <div className="mx-auto flex justify-center">
            <Compass size={180} needleAngle={angle} animateRing />
          </div>
          <div className="mt-8">
            <Eyebrow tone="dark">404</Eyebrow>
            <h1 className="mt-4 text-white" style={{ fontSize: 'var(--text-h1-inner)', lineHeight: 1.08 }}>
              Off course.
            </h1>
            <p className="mx-auto mt-5 mb-0 max-w-md text-[17px] text-[var(--text-on-navy)]">
              The page you requested does not exist or has moved.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Button variant="primary" to="/" icon>
                Return home
              </Button>
              <Button variant="secondary" to="/services">
                Our services
              </Button>
            </div>
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  )
}
