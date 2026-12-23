import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Phone } from 'lucide-react'
import { Button } from '../ui/Button'
import { isConfirmed, PLACEHOLDERS } from '../../content/site'

/**
 * Sticky mobile bottom action bar (appears after hero scroll, hidden on /contact).
 * "Call" renders only once a phone number is confirmed in site.js.
 */
export function MobileActionBar() {
  const { pathname } = useLocation()
  const isContact = pathname === '/contact'
  const hasPhone = isConfirmed(PLACEHOLDERS.phone)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (isContact) return undefined
    const onScroll = () => {
      const threshold = pathname === '/' ? Math.max(420, window.innerHeight * 0.65) : 180
      setVisible(window.scrollY > threshold)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname, isContact])

  if (isContact || !visible) return null

  return (
    <div
      className="fixed right-0 bottom-0 left-0 z-40 border-t border-[var(--line-dark)] bg-[var(--abyss)]/95 px-4 pt-3 backdrop-blur-md md:hidden"
      style={{ paddingBottom: 'calc(12px + env(safe-area-inset-bottom))' }}
      aria-label="Quick enquiry actions"
    >
      <div className="flex items-center gap-2.5">
        <Button variant="primary" size="sm" to="/contact" icon className="flex-1">
          Request a surveyor
        </Button>
        {hasPhone ? (
          <Button
            variant="secondary"
            size="sm"
            href={`tel:${PLACEHOLDERS.phone.replace(/\s+/g, '')}`}
            className="shrink-0 text-white"
          >
            <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            Call
          </Button>
        ) : null}
      </div>
    </div>
  )
}
