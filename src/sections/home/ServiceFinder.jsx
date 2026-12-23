import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Search, X } from 'lucide-react'
import { useMemo, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'
import { Section } from '../../components/layout/Section'
import { Container } from '../../components/layout/Container'
import { Grid } from '../../components/layout/Grid'
import { SectionHeader } from '../../components/layout/SectionHeader'
import { Button } from '../../components/ui/Button'
import { Tag } from '../../components/ui/Tag'
import { ALL_SERVICES } from '../../content/divisions'
import { HOME_CONTENT } from '../../content/home'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useSectionReveal } from '../../hooks/useSectionReveal'
import { EASE } from '../../lib/motion'

gsap.registerPlugin(ScrollTrigger)

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'onboard', label: 'Onboard' },
  { id: 'remote', label: 'Remote' },
  { id: 'd1', label: 'Division 01' },
  { id: 'd2', label: 'Division 02' },
  { id: 'd3', label: 'Division 03' },
]

export function ServiceFinder({ initialFilter = 'all', eyebrow = HOME_CONTENT.serviceFinder.eyebrow }) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState(initialFilter)
  const [showAll, setShowAll] = useState(false)
  const reducedMotion = useReducedMotion()
  const sectionRef = useRef(null)
  const listWrapRef = useRef(null)

  useSectionReveal(sectionRef)

  useGSAP(
    () => {
      const wrap = listWrapRef.current
      if (!wrap) return
      const rows = wrap.querySelectorAll('[data-service-row]')
      if (!rows.length) return
      if (reducedMotion) {
        gsap.fromTo(
          wrap,
          { opacity: 0 },
          { opacity: 1, duration: 0.2, scrollTrigger: { trigger: wrap, start: 'top 86%', once: true } }
        )
        return
      }
      gsap.fromTo(
        rows,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.04,
          ease: EASE.helmGsap,
          clearProps: 'transform',
          scrollTrigger: { trigger: wrap, start: 'top 84%', once: true },
        }
      )
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ALL_SERVICES.filter((svc) => {
      if (filter === 'onboard' && svc.mode !== 'onboard') return false
      if (filter === 'remote' && svc.mode !== 'remote') return false
      if (filter === 'd1' && svc.divisionNumber !== '01') return false
      if (filter === 'd2' && svc.divisionNumber !== '02') return false
      if (filter === 'd3' && svc.divisionNumber !== '03') return false
      if (!q) return true
      return (
        svc.name.toLowerCase().includes(q) ||
        svc.divisionName.toLowerCase().includes(q) ||
        svc.modeLabel.toLowerCase().includes(q) ||
        (svc.points && svc.points.some((p) => p.toLowerCase().includes(q)))
      )
    })
  }, [query, filter])

  const visible = showAll || query.trim() || filter !== 'all' ? filtered : filtered.slice(0, 8)
  const canToggleAll = !query.trim() && filter === 'all' && filtered.length > 8

  return (
    <Section ref={sectionRef} tone="white" id="service-finder" aria-labelledby="s04-heading">
      <Container>
        <SectionHeader
          label={eyebrow}
          title={HOME_CONTENT.serviceFinder.title}
          intro={HOME_CONTENT.serviceFinder.intro}
          control={
            <span className="font-body text-[14px] font-medium text-[var(--text-on-light-muted)] tabular-nums">
              Showing {visible.length} of {filtered.length}
            </span>
          }
          tone="light"
          headingId="s04-heading"
        />

        <Grid className="items-center">
          <div className="col-span-12 lg:col-span-5">
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[var(--steel)]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search services (e.g. SIRE 2.0, bunker, draught)"
                aria-label="Search ZEMS services"
                data-service-search
                className="h-[48px] w-full rounded-[var(--radius-input)] border border-[var(--line-light)] bg-[var(--chart)]/55 pl-11 pr-10 font-body text-[15px] text-[var(--ink)] placeholder:text-[var(--steel)]/70 focus:border-[var(--navy)] focus:bg-[var(--white)] focus:outline-none"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-[var(--steel)] hover:bg-[var(--chart)] hover:text-[var(--navy)]"
                >
                  <X className="h-3.5 w-3.5" strokeWidth={2} />
                </button>
              ) : null}
            </div>
          </div>

          <div className="col-span-12 flex flex-wrap gap-2 lg:col-span-7 lg:justify-end" role="group" aria-label="Filter services">
            {FILTERS.map((chip) => {
              const active = filter === chip.id
              return (
                <button
                  key={chip.id}
                  type="button"
                  aria-pressed={active}
                  data-filter-chip={chip.id}
                  onClick={() => setFilter(chip.id)}
                  className={`h-10 cursor-pointer rounded-full border px-4 font-body text-[13px] font-semibold transition-colors ${
                    active
                      ? 'border-[var(--navy)] bg-[var(--navy)] text-white'
                      : 'border-[var(--line-light)] bg-white text-[var(--navy)] hover:border-[var(--navy)]'
                  }`}
                >
                  {chip.label}
                </button>
              )
            })}
          </div>
        </Grid>

        <div ref={listWrapRef} className="mt-8 border-t border-[var(--line-light)]" data-service-list>
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.length ? (
              visible.map((svc) => (
                <motion.div
                  key={svc.id}
                  layout={!reducedMotion}
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: reducedMotion ? 0.12 : 0.25, ease: EASE.helm }}
                  className="border-b border-[var(--line-light)]"
                  data-service-row={svc.id}
                >
                  <Link
                    to={svc.href}
                    className="group flex min-h-[64px] items-center justify-between gap-4 py-3 no-underline transition-colors hover:bg-[var(--chart)]/55 sm:px-3"
                  >
                    <div className="flex min-w-0 flex-1 items-baseline gap-4 sm:gap-5">
                      <span className="w-11 shrink-0 font-body text-[14px] font-medium text-[var(--ink)]/50 tabular-nums">
                        {svc.divisionNumber}.{svc.number}
                      </span>
                      <div className="min-w-0 flex-1">
                        <span className="block font-body text-[17px] font-semibold leading-snug text-[var(--navy)] transition-colors group-hover:text-[var(--teal-ink)] sm:truncate">
                          {svc.name}
                        </span>
                        <div className="mt-1.5 flex items-center gap-2 sm:hidden">
                          <Tag tone={svc.mode === 'remote' ? 'teal-light' : 'gold-light'}>
                            {svc.modeLabel}
                          </Tag>
                        </div>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-4">
                      <span className="hidden text-[15px] text-[var(--text-on-light-muted)] md:inline">
                        {svc.divisionName}
                      </span>
                      <span className="hidden sm:inline-flex">
                        <Tag tone={svc.mode === 'remote' ? 'teal-light' : 'gold-light'}>
                          {svc.modeLabel}
                        </Tag>
                      </span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line-light)] text-[var(--navy)] transition-colors group-hover:border-[var(--navy)] group-hover:bg-[var(--navy)] group-hover:text-white">
                        <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))
            ) : (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-12 text-center">
                <p className="mx-auto mb-0 text-[16px] text-[var(--text-on-light-muted)]">
                  No services match &ldquo;{query}&rdquo; in this filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('')
                    setFilter('all')
                  }}
                  className="mt-4 cursor-pointer border-0 bg-transparent font-body text-[14px] font-semibold text-[var(--navy)] underline"
                >
                  Reset search and filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {canToggleAll ? (
          <div className="mt-10 flex justify-center">
            <Button variant="secondary-light" onClick={() => setShowAll((prev) => !prev)} data-toggle-all-services>
              {showAll ? 'Show first 8 services' : `Show all ${ALL_SERVICES.length} services`}
            </Button>
          </div>
        ) : null}
      </Container>
    </Section>
  )
}
