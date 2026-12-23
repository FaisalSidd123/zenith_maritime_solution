import { useEffect, useMemo, useState } from 'react'
import { useLocation, useParams, Link } from 'react-router-dom'
import {
  AlertTriangle,
  Anchor,
  ArrowLeft,
  Compass,
  FileSpreadsheet,
  FileText,
  Gauge,
  Package,
  Scale,
  ShieldCheck,
  Ship,
  Users,
  Video,
} from 'lucide-react'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { PageMeta } from '../components/seo/PageMeta'
import { Section } from '../components/layout/Section'
import { Container } from '../components/layout/Container'
import { Grid } from '../components/layout/Grid'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Eyebrow } from '../components/ui/Eyebrow'
import { IconCircle } from '../components/ui/IconCircle'
import { Tag } from '../components/ui/Tag'
import { AccordionItem } from '../components/ui/Accordion'
import { PhotoSlot } from '../components/media/PhotoSlot'
import { Cta } from '../sections/home/Cta'
import { DIVISIONS } from '../content/divisions'
import { SITE } from '../content/site'

const PHOTO_PREFIX = {
  'surveying-inspection': 'd1-surveying',
  'assurance-vetting': 'd2-assurance',
  'voyage-performance': 'd3-voyage',
}

const STAKEHOLDER_ICONS = { Ship, Compass, FileText, ShieldCheck, Scale, Package, Anchor }
const REMOTE_STEP_ICONS = [FileText, FileSpreadsheet, Video, ShieldCheck]

export function DivisionPage() {
  const { divisionId } = useParams()
  const { hash } = useLocation()
  const division = DIVISIONS.find((d) => d.id === divisionId) || DIVISIONS[0]
  const isDiv1 = division.id === 'surveying-inspection'
  const isDiv2 = division.id === 'assurance-vetting'
  const isDiv3 = division.id === 'voyage-performance'

  const strapDots = division.strap.replace(/\s*\|\s*/g, ' · ')

  const indexItems = useMemo(() => {
    const items = [{ id: 'overview', label: 'Overview' }]
    if (isDiv2) items.push({ id: 'how-it-works', label: 'How it works' })
    items.push({ id: 'services', label: `Services (${division.services.length})` })
    if (isDiv1) {
      items.push({ id: 'additional-capabilities', label: 'Additional capabilities' })
      items.push({ id: 'who-instructs-us', label: 'Who instructs us' })
    }
    if (isDiv3) items.push({ id: 'data-we-work-with', label: 'Data we work with' })
    if (division.deliverables.length) items.push({ id: 'deliverables', label: 'Deliverables' })
    if (isDiv2) items.push({ id: 'scope', label: 'Scope & disclaimer' })
    if (isDiv3) items.push({ id: 'commitment', label: 'Our commitment' })
    return items
  }, [division, isDiv1, isDiv2, isDiv3])

  const [activeSection, setActiveSection] = useState(indexItems[0]?.id || 'overview')

  const hashMatchService = useMemo(() => {
    const rawHash = hash.replace(/^#/, '').trim().toLowerCase()
    if (!rawHash) return null
    return (
      division.services.find(
        (svc) => svc.slug === rawHash || svc.slug.startsWith(rawHash) || svc.id === rawHash
      ) || null
    )
  }, [hash, division])

  const [manualOpen, setManualOpen] = useState({ key: '', id: '' })
  const routeKey = `${division.id}#${hash}`
  const openServiceId =
    manualOpen.key === routeKey
      ? manualOpen.id
      : hashMatchService
        ? hashMatchService.id
        : division.services[0]?.id || ''

  useEffect(() => {
    const rawHash = hash.replace(/^#/, '').trim().toLowerCase()
    if (!rawHash) return undefined
    const targetId = hashMatchService ? hashMatchService.slug : rawHash
    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetId)
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 120
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' })
      }
    }, 320)
    return () => window.clearTimeout(timer)
  }, [hash, hashMatchService])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]?.target?.id) setActiveSection(visible[0].target.id)
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    )
    indexItems.forEach((item) => {
      const el = document.getElementById(item.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [indexItems])

  const requestHref = `/contact?service=${encodeURIComponent(
    hashMatchService ? hashMatchService.id : division.services[0]?.id || division.id
  )}`

  return (
    <div className="min-h-screen bg-[var(--abyss)]">
      <PageMeta title={`${division.name} | Division ${division.number} — ZEMS`} description={division.summary} />
      <Navbar solidAlways />

      <main className="pt-[68px]">
        <section
          data-tone="abyss"
          aria-labelledby="division-hero-heading"
          className="relative flex items-center overflow-x-clip bg-[var(--abyss)] text-white lg:min-h-[600px]"
        >
          {/* Subtle radial navy glow behind text column */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
            style={{
              background:
                'radial-gradient(ellipse 56% 68% at 24% 50%, rgba(11, 55, 99, 0.42) 0%, rgba(2, 26, 51, 0) 72%)',
            }}
          />

          {/* Desktop right-bleeding image panel from col 7 to viewport right edge */}
          <div className="absolute top-8 right-0 bottom-8 left-[calc(50%+12px)] z-[1] hidden overflow-hidden rounded-l-[var(--radius-hero-panel)] bg-[var(--navy)] lg:block">
            <PhotoSlot
              prefix={PHOTO_PREFIX[division.id]}
              width={1152}
              height={864}
              sizes="50vw"
              loading="eager"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-[18%]"
              style={{
                background: 'linear-gradient(90deg, rgba(2, 26, 51, 0.52) 0%, rgba(2, 26, 51, 0) 100%)',
              }}
            />
          </div>

          <Container className="relative z-10 py-14 sm:py-16 lg:py-20">
            <Grid className="items-center">
              <div className="col-span-12 lg:col-span-6 lg:pr-2">
                <Link
                  to="/services"
                  className="mb-6 inline-flex items-center gap-2 font-body text-[14px] font-medium text-[var(--gold-light)] no-underline hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>All divisions</span>
                </Link>

                <div className="flex flex-wrap items-center gap-3">
                  <Eyebrow tone="dark">Division {division.number}</Eyebrow>
                  <Tag tone={division.mode === 'remote' ? 'teal' : 'gold'}>{division.modeLabel}</Tag>
                </div>
                <h1
                  id="division-hero-heading"
                  className="mt-5 text-balance text-white"
                  style={{ fontSize: 'var(--text-h1-inner)', lineHeight: 1.08 }}
                >
                  {division.name}
                </h1>
                <p className="mt-4 mb-0 font-body text-[15px] font-medium text-[var(--gold-light)]">
                  {strapDots}
                </p>
                <p className="mt-5 mb-0 max-w-[48ch] text-[18px] leading-[1.6] text-[var(--text-on-navy)]">
                  {division.summary}
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <Button variant="primary" to={requestHref} icon className="w-full sm:w-auto">
                    Request this service
                  </Button>
                  <Button variant="secondary" href="#services" className="w-full sm:w-auto">
                    Jump to services
                  </Button>
                </div>
              </div>
            </Grid>

            {/* Tablet & mobile framed image */}
            <div className="mt-10 overflow-hidden rounded-[16px] bg-[var(--navy)] aspect-[4/3] sm:aspect-[16/10] sm:rounded-[20px] lg:hidden">
              <PhotoSlot
                prefix={PHOTO_PREFIX[division.id]}
                width={1152}
                height={864}
                sizes="100vw"
                loading="eager"
              />
            </div>
          </Container>
        </section>

        {/* Mobile sticky horizontal chip bar */}
        <div className="sticky top-[68px] z-30 border-b border-[var(--line-light)] bg-[var(--white)]/95 backdrop-blur-md lg:hidden">
          <div className="zems-container flex gap-2 overflow-x-auto py-3">
            {indexItems.map((item) => {
              const active = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`shrink-0 rounded-full border px-3.5 py-1.5 font-body text-[12px] font-semibold no-underline ${
                    active
                      ? 'border-[var(--navy)] bg-[var(--navy)] text-white'
                      : 'border-[var(--line-light)] bg-[var(--chart)] text-[var(--navy)]'
                  }`}
                >
                  {item.label}
                </a>
              )
            })}
          </div>
        </div>

        {isDiv1 ? (
          <>
            <Section tone="white" id="overview" compact aria-label="Division 1 overview">
              <Container>
                <Grid className="items-start">
                  <aside className="hidden lg:sticky lg:top-24 lg:col-span-3 lg:block">
                    <div className="mb-3 font-body text-[13px] font-semibold text-[var(--navy)]">
                      Division {division.number}
                    </div>
                    <nav aria-label="Section index" className="border-l border-[var(--line-light)]">
                      {indexItems.map((item) => (
                        <a
                          key={item.id}
                          href={`#${item.id}`}
                          className={`-ml-px block border-l-2 py-2 pl-4 font-body text-[14px] no-underline transition-colors ${
                            activeSection === item.id
                              ? 'border-[var(--gold)] font-semibold text-[var(--navy)]'
                              : 'border-transparent text-[var(--text-on-light-muted)] hover:text-[var(--navy)]'
                          }`}
                        >
                          {item.label}
                        </a>
                      ))}
                    </nav>
                  </aside>
                  <div className="col-span-12 lg:col-span-8 lg:col-start-5">
                    <h2 className="text-[var(--navy)]" style={{ fontSize: 'var(--text-h2)', lineHeight: 1.12 }}>
                      Overview
                    </h2>
                    <div className="mt-5 space-y-4">
                      {division.intro.map((para, i) => (
                        <p key={i} className="m-0 text-[17px] leading-[1.65] text-[var(--ink)]">{para}</p>
                      ))}
                    </div>
                  </div>
                </Grid>
              </Container>
            </Section>

            <Section tone="chart" id="services" aria-label="Division 1 20 services grid">
              <Container>
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                  <h2 className="text-[var(--navy)]" style={{ fontSize: 'var(--text-h2)', lineHeight: 1.12 }}>
                    Services ({division.services.length})
                  </h2>
                  <Tag tone="gold-light">{division.modeLabel}</Tag>
                </div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {division.services.map((svc) => (
                    <Card key={svc.id} id={svc.slug} tone="white" interactive className="flex scroll-mt-28 flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-body text-[13px] font-semibold text-[var(--gold-ink)] tabular-nums">
                            {svc.number}
                          </span>
                          <IconCircle tone="light" className="h-9 w-9">
                            <Gauge className="h-4 w-4" strokeWidth={1.75} />
                          </IconCircle>
                        </div>
                        <h3 className="mt-4 text-[var(--navy)]" style={{ fontSize: '18px', lineHeight: 1.3 }}>
                          {svc.name}
                        </h3>
                        <p className="mt-2.5 mb-0 text-[15px] leading-[1.55] text-[var(--text-on-light-muted)]">
                          {svc.description}
                        </p>
                      </div>
                      <Link
                        to={`/contact?service=${encodeURIComponent(svc.id)}`}
                        className="mt-5 inline-block font-body text-[14px] font-semibold text-[var(--teal-ink)] no-underline hover:text-[var(--navy)]"
                      >
                        Request →
                      </Link>
                    </Card>
                  ))}
                </div>
              </Container>
            </Section>

            <Section tone="white" aria-label="Additional capabilities and stakeholders">
              <Container className="space-y-16">
                <div id="additional-capabilities" className="scroll-mt-28">
                  <h2 className="text-[var(--navy)]" style={{ fontSize: 'var(--text-h2)', lineHeight: 1.12 }}>
                    Additional Surveying &amp; Inspection Capabilities
                  </h2>
                  <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                    {division.additionalCapabilities.map((text, i) => (
                      <p key={i} className="m-0 text-[17px] leading-[1.65] text-[var(--ink)]">{text}</p>
                    ))}
                  </div>
                </div>

                <div id="who-instructs-us" className="scroll-mt-28">
                  <h2 className="text-[var(--navy)]" style={{ fontSize: 'var(--text-h2)', lineHeight: 1.12 }}>
                    Who instructs us
                  </h2>
                  <ul className="mt-6 mb-0 grid list-none grid-cols-2 gap-4 p-0 sm:grid-cols-3 lg:grid-cols-4">
                    {SITE.stakeholders.map((s) => {
                      const Icon = STAKEHOLDER_ICONS[s.icon] || Users
                      return (
                        <li key={s.id} className="flex items-center gap-3 rounded-[var(--radius-frame)] border border-[var(--line-light)] bg-[var(--chart)] p-4 text-[15px] font-medium text-[var(--navy)]">
                          <IconCircle tone="light" className="h-9 w-9">
                            <Icon className="h-4 w-4" strokeWidth={1.75} />
                          </IconCircle>
                          <span>{s.label}</span>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </Container>
            </Section>
          </>
        ) : (
          <Section tone="white" aria-label={`${division.name} details`}>
            <Container>
              <Grid className="items-start">
                <aside className="hidden lg:sticky lg:top-24 lg:col-span-3 lg:block">
                  <div className="mb-3 font-body text-[13px] font-semibold text-[var(--navy)]">
                    Division {division.number}
                  </div>
                  <nav aria-label="Section index" className="border-l border-[var(--line-light)]">
                    {indexItems.map((item) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className={`-ml-px block border-l-2 py-2 pl-4 font-body text-[14px] no-underline transition-colors ${
                          activeSection === item.id
                            ? 'border-[var(--gold)] font-semibold text-[var(--navy)]'
                            : 'border-transparent text-[var(--text-on-light-muted)] hover:text-[var(--navy)]'
                        }`}
                      >
                        {item.label}
                      </a>
                    ))}
                  </nav>
                  <div className="mt-8">
                    <Button variant="primary" size="sm" to={requestHref} icon className="w-full">
                      Request this service
                    </Button>
                  </div>
                </aside>

                <div className="col-span-12 space-y-16 lg:col-span-8 lg:col-start-5">
                  <div id="overview" className="scroll-mt-28">
                    <h2 className="text-[var(--navy)]" style={{ fontSize: 'var(--text-h2)', lineHeight: 1.12 }}>
                      Overview
                    </h2>
                    <div className="mt-5 space-y-4">
                      {division.intro.map((para, i) => (
                        <p key={i} className="m-0 text-[17px] leading-[1.65] text-[var(--ink)]">{para}</p>
                      ))}
                    </div>
                  </div>

                  {isDiv2 && division.howItWorks ? (
                    <div id="how-it-works" className="scroll-mt-28">
                      <h2 className="text-[var(--navy)]" style={{ fontSize: 'var(--text-h2)', lineHeight: 1.12 }}>
                        How remote consultancy works
                      </h2>
                      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {division.howItWorks.map((item, idx) => {
                          const Icon = REMOTE_STEP_ICONS[idx] || ShieldCheck
                          return (
                            <Card key={item.step} tone="chart">
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-body text-[13px] font-semibold text-[var(--teal-ink)] tabular-nums">
                                  Step {item.step}
                                </span>
                                <IconCircle tone="light" className="h-9 w-9 text-[var(--teal-ink)]">
                                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                                </IconCircle>
                              </div>
                              <h3 className="mt-3 text-[var(--navy)]" style={{ fontSize: 'var(--text-h3)', lineHeight: 1.3 }}>
                                {item.title}
                              </h3>
                              <p className="mt-2 mb-0 text-[15px] leading-[1.55] text-[var(--text-on-light-muted)]">
                                {item.body}
                              </p>
                            </Card>
                          )
                        })}
                      </div>
                    </div>
                  ) : null}

                  <div id="services" className="scroll-mt-28">
                    <div className="flex items-center justify-between gap-4">
                      <h2 className="text-[var(--navy)]" style={{ fontSize: 'var(--text-h2)', lineHeight: 1.12 }}>
                        Services ({division.services.length})
                      </h2>
                      <Tag tone="teal-light">{division.modeLabel}</Tag>
                    </div>
                    <div className="mt-6 border-t border-[var(--line-light)]">
                      {division.services.map((service) => (
                        <AccordionItem
                          key={service.id}
                          id={service.slug}
                          number={service.number}
                          title={service.name}
                          tone="light"
                          accent="teal"
                          isOpen={openServiceId === service.id}
                          onToggle={() =>
                            setManualOpen({
                              key: routeKey,
                              id: openServiceId === service.id ? '' : service.id,
                            })
                          }
                        >
                          <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 text-[15px] text-[var(--text-on-light-muted)] sm:grid-cols-2">
                            {service.points.map((pt) => (
                              <li key={pt} className="flex items-start gap-2.5">
                                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--gold)]" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="mt-5">
                            <Link
                              to={`/contact?service=${encodeURIComponent(service.id)}`}
                              className="font-body text-[14px] font-semibold text-[var(--teal-ink)] no-underline hover:text-[var(--navy)]"
                            >
                              Request this service →
                            </Link>
                          </div>
                        </AccordionItem>
                      ))}
                    </div>
                  </div>

                  {isDiv3 && division.dataInputs.length ? (
                    <div id="data-we-work-with" className="scroll-mt-28">
                      <h2 className="text-[var(--navy)]" style={{ fontSize: 'var(--text-h2)', lineHeight: 1.12 }}>
                        Data we work with
                      </h2>
                      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
                        {division.dataInputs.map((item) => (
                          <div key={item} className="flex items-start gap-3 rounded-[var(--radius-frame)] border border-[var(--line-light)] bg-[var(--chart)] p-4 text-[15px] text-[var(--navy)]">
                            <FileSpreadsheet className="mt-0.5 h-5 w-5 shrink-0 text-[var(--teal-ink)]" strokeWidth={1.75} aria-hidden="true" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {division.deliverables.length ? (
                    <div id="deliverables" className="scroll-mt-28">
                      <h2 className="text-[var(--navy)]" style={{ fontSize: 'var(--text-h2)', lineHeight: 1.12 }}>
                        Deliverables ({division.deliverables.length})
                      </h2>
                      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {division.deliverables.map((item, idx) => (
                          <Card key={item} tone="chart" className="p-5">
                            <span className="font-body text-[13px] font-semibold text-[var(--teal-ink)] tabular-nums">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <p className="mt-2 mb-0 text-[16px] font-medium leading-snug text-[var(--navy)]">
                              {item}
                            </p>
                          </Card>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {isDiv2 && division.disclaimerParagraphs ? (
                    <div id="scope" className="scroll-mt-28">
                      <div className="rounded-[var(--radius-card)] border border-[var(--teal)]/40 bg-[var(--chart)] p-7">
                        <div className="flex items-center gap-2.5">
                          <AlertTriangle className="h-5 w-5 shrink-0 text-[var(--teal-ink)]" strokeWidth={1.75} aria-hidden="true" />
                          <h2 className="m-0 font-display text-[19px] font-semibold text-[var(--navy)]">
                            Scope &amp; Disclaimer
                          </h2>
                        </div>
                        <div className="mt-4 space-y-3">
                          {division.disclaimerParagraphs.map((para, i) => (
                            <p key={i} className="m-0 text-[16px] leading-[1.6] text-[var(--ink)]">{para}</p>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : null}

                  {isDiv3 && division.commitment ? (
                    <div id="commitment" className="scroll-mt-28">
                      <h2 className="text-[var(--navy)]" style={{ fontSize: 'var(--text-h2)', lineHeight: 1.12 }}>
                        Our commitment
                      </h2>
                      <div className="mt-5 space-y-4">
                        {division.commitment.map((para, i) => (
                          <p key={i} className="m-0 text-[17px] leading-[1.65] text-[var(--ink)]">{para}</p>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              </Grid>
            </Container>
          </Section>
        )}

        <Section tone="chart" compact>
          <Container>
            <p className="m-0 max-w-4xl font-display font-bold tracking-[-0.02em] text-[var(--navy)]" style={{ fontSize: 'clamp(26px, 3vw, 40px)', lineHeight: 1.18 }}>
              {division.closingLine}
            </p>
          </Container>
        </Section>

        <Cta curveTone="chart" />
      </main>

      <Footer />
    </div>
  )
}
