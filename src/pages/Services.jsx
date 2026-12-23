import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { PageMeta } from '../components/seo/PageMeta'
import { Section } from '../components/layout/Section'
import { Container } from '../components/layout/Container'
import { Grid } from '../components/layout/Grid'
import { SectionHeader } from '../components/layout/SectionHeader'
import { Eyebrow } from '../components/ui/Eyebrow'
import { Tag } from '../components/ui/Tag'
import { Button } from '../components/ui/Button'
import { PhotoSlot } from '../components/media/PhotoSlot'
import { ServiceFinder } from '../sections/home/ServiceFinder'
import { Cta } from '../sections/home/Cta'
import { DIVISIONS } from '../content/divisions'
import { SITE } from '../content/site'
import { useSectionReveal } from '../hooks/useSectionReveal'

const PHOTO_PREFIX = {
  'surveying-inspection': 'd1-surveying',
  'assurance-vetting': 'd2-assurance',
  'voyage-performance': 'd3-voyage',
}

export function Services() {
  const [searchParams] = useSearchParams()
  const divisionsRef = useRef(null)
  const modeParam = searchParams.get('mode')
  const initialFilter = modeParam === 'onboard' || modeParam === 'remote' ? modeParam : 'all'

  useSectionReveal(divisionsRef)

  return (
    <div className="min-h-screen bg-[var(--abyss)]">
      <PageMeta
        title="Services | 42 Maritime Surveying, Vetting & Voyage Services — ZEMS"
        description="Search all 42 services across Division 1 (Marine Surveying & Inspection), Division 2 (Marine Assurance & Vetting) and Division 3 (Voyage Performance)."
      />
      <Navbar solidAlways />

      <main className="pt-[68px]">
        <Section tone="navy" aria-labelledby="services-hero-heading">
          <Container>
            <Grid className="items-end">
              <div className="col-span-12 lg:col-span-8">
                <Eyebrow tone="dark">Services</Eyebrow>
                <h1
                  id="services-hero-heading"
                  className="mt-5 text-white"
                  style={{ fontSize: 'var(--text-h1-inner)', lineHeight: 1.08 }}
                >
                  42 services across <span className="text-[var(--gold-light)]">three divisions.</span>
                </h1>
                <p className="mt-6 mb-0 max-w-2xl text-[var(--text-on-navy)]" style={{ fontSize: 'var(--text-lead)', lineHeight: 1.6 }}>
                  Onboard marine surveying and inspection worldwide, paired with remote marine
                  assurance, vetting readiness and voyage performance consultancy.
                </p>
              </div>
              <div className="col-span-12 mt-8 flex lg:col-span-4 lg:mt-0 lg:justify-end">
                <Button variant="primary" to="/contact" icon>
                  {SITE.primaryCta.label}
                </Button>
              </div>
            </Grid>
          </Container>
        </Section>

        <Section ref={divisionsRef} tone="chart" id="division-panels" aria-labelledby="hub-divisions-heading">
          <Container>
            <SectionHeader
              label="Divisions"
              title="Structured by capability and delivery mode."
              intro="Select a division to inspect every service, scope note, data input and deliverable."
              tone="light"
              headingId="hub-divisions-heading"
            />

            <Grid className="gap-y-4 md:gap-y-6">
              {DIVISIONS.map((div) => (
                <div key={div.id} data-reveal-item className="col-span-12 flex md:col-span-6 lg:col-span-4">
                  <article className="group flex h-full w-full flex-col rounded-[var(--radius-card)] border border-[var(--line-light)] bg-[var(--white)] p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
                    <div className="relative overflow-hidden rounded-[var(--radius-frame)] bg-[var(--navy-700)]" style={{ aspectRatio: '16/10' }}>
                      <PhotoSlot
                        prefix={PHOTO_PREFIX[div.id]}
                        width={1152}
                        height={720}
                        sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                        className="transition-transform duration-500 group-hover:scale-[1.06]"
                      />
                      <div className="absolute top-3 right-3">
                        <Tag tone={div.mode === 'remote' ? 'teal' : 'gold'} style={{ backgroundColor: 'rgba(2, 26, 51, 0.85)' }}>
                          {div.modeLabel}
                        </Tag>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-1 flex-col">
                      <span className="font-body text-[13px] font-semibold text-[var(--teal-ink)] tabular-nums">
                        Division {div.number}
                      </span>
                      <h3 className="mt-2 min-h-[2.6em] text-[var(--navy)]" style={{ fontSize: 'var(--text-h3)', lineHeight: 1.3 }}>
                        {div.name}
                      </h3>
                      <p className="mt-3 mb-0 line-clamp-3 text-[15px] leading-[1.55] text-[var(--text-on-light-muted)]">
                        {div.summary}
                      </p>

                      <div className="mt-auto pt-6">
                        <div className="flex items-center justify-between border-t border-[var(--line-light)] pt-5">
                          <span className="text-[14px] text-[var(--text-on-light-muted)] tabular-nums">
                            {div.services.length} services
                          </span>
                          <Link
                            to={`/services/${div.id}`}
                            className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[var(--navy)] no-underline hover:text-[var(--teal-ink)]"
                          >
                            <span>Explore</span>
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.75} aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </Grid>
          </Container>
        </Section>

        <ServiceFinder key={initialFilter} initialFilter={initialFilter} eyebrow="Service index" />
        <Cta />
      </main>

      <Footer />
    </div>
  )
}
