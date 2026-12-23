import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Compass as CompassIcon, Gauge, Plus, ShieldCheck } from 'lucide-react'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { PageMeta } from '../components/seo/PageMeta'
import { Section } from '../components/layout/Section'
import { Container } from '../components/layout/Container'
import { Grid } from '../components/layout/Grid'
import { SectionHeader } from '../components/layout/SectionHeader'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Eyebrow } from '../components/ui/Eyebrow'
import { IconCircle } from '../components/ui/IconCircle'
import { Compass } from '../components/brand/Compass'
import { PhotoSlot } from '../components/media/PhotoSlot'
import { hasPhoto } from '../lib/photos'
import { Cta } from '../sections/home/Cta'
import { ABOUT_CONTENT } from '../content/about'
import { HOME_CONTENT } from '../content/home'
import { isConfirmed, PLACEHOLDERS } from '../content/site'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useSectionReveal } from '../hooks/useSectionReveal'
import { EASE } from '../lib/motion'

const CREDENTIAL_ICONS = { Compass: CompassIcon, Gauge, ShieldCheck }

/** First available photo from a list of prefixes (real photos are preferred first). */
function pickPhoto(...prefixes) {
  return prefixes.find((p) => hasPhoto(p)) || null
}

/** Framed photo used across the About page: fixed aspect ratio, rounded, subtle border. */
function FramedPhoto({ prefix, ratio = '4 / 5', sizes, loading = 'lazy', caption, dark = false }) {
  if (!prefix) return null
  return (
    <figure className="m-0">
      <div
        className={`relative overflow-hidden rounded-[20px] border ${
          dark ? 'border-white/[0.14]' : 'border-[var(--line-light)]'
        } bg-[var(--navy)] shadow-[0_30px_60px_-30px_rgba(2,26,51,0.45)]`}
        style={{ aspectRatio: ratio }}
      >
        <PhotoSlot prefix={prefix} width={1200} height={1500} sizes={sizes} loading={loading} />
      </div>
      {caption ? (
        <figcaption
          className={`mt-3 font-display text-[13px] font-medium ${
            dark ? 'text-white/60' : 'text-[var(--text-on-light-muted)]'
          }`}
        >
          {caption}
        </figcaption>
      ) : null}
    </figure>
  )
}

export function About() {
  const reducedMotion = useReducedMotion()
  const [activeValueIdx, setActiveValueIdx] = useState(0)
  const activeBearing = ABOUT_CONTENT.coreValues[activeValueIdx]?.bearing ?? 0
  const showCeoName = isConfirmed(PLACEHOLDERS.ceoName)

  const heroPhoto = pickPhoto('a1-port', 'd2-assurance', 'h1-hero')
  const whoPhoto = pickPhoto('c2-commitment', 'd1-surveying')
  const networkPhoto = pickPhoto('p2-engine', 'p1-bridge', 'd1-surveying')

  const whoRef = useRef(null)
  const vmRef = useRef(null)
  const valuesRef = useRef(null)
  const commitmentRef = useRef(null)
  const networkRef = useRef(null)
  const ceoRef = useRef(null)

  useSectionReveal(whoRef)
  useSectionReveal(vmRef)
  useSectionReveal(valuesRef)
  useSectionReveal(commitmentRef)
  useSectionReveal(networkRef)
  useSectionReveal(ceoRef)

  return (
    <div className="min-h-screen bg-[var(--abyss)]">
      <PageMeta
        title="About ZEMS | Zenith Maritime Solutions, UK"
        description="Corporate philosophy, vision, mission, seven core values, surveying network, and message from the Chief Executive Officer of Zenith Maritime Solutions (ZEMS)."
      />
      <Navbar solidAlways />

      <main className="pt-[68px]">
        {/* ---------- Page hero: text left, framed photo right ---------- */}
        <section
          data-tone="abyss"
          aria-labelledby="about-hero-heading"
          className="relative overflow-hidden bg-[var(--abyss)] py-16 text-white lg:py-24"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 50% 70% at 20% 50%, rgba(11,55,99,0.45) 0%, rgba(2,26,51,0) 72%)',
            }}
          />
          <Container className="relative">
            <Grid className="items-center gap-y-10">
              <div className="col-span-12 lg:col-span-6">
                <Eyebrow tone="dark">{ABOUT_CONTENT.eyebrow}</Eyebrow>
                <h1
                  id="about-hero-heading"
                  className="mt-5 text-white"
                  style={{ fontSize: 'var(--text-h1-inner)', lineHeight: 1.08 }}
                >
                  {ABOUT_CONTENT.title}
                </h1>
                <p
                  className="mt-6 mb-0 max-w-[48ch] text-[var(--text-on-navy)]"
                  style={{ fontSize: 'var(--text-lead)', lineHeight: 1.6 }}
                >
                  {ABOUT_CONTENT.intro}
                </p>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                  <Button variant="primary" to="/contact" icon className="w-full sm:w-auto">
                    Request a surveyor
                  </Button>
                  <Button variant="secondary" to="/services" className="w-full sm:w-auto">
                    Our services
                  </Button>
                </div>
              </div>
              <div className="col-span-12 lg:col-span-5 lg:col-start-8">
                <FramedPhoto prefix={heroPhoto} ratio="4 / 3" sizes="(max-width: 1023px) 100vw, 42vw" loading="eager" dark />
              </div>
            </Grid>
          </Container>
        </section>

        {/* ---------- Who we are: text left, photo right ---------- */}
        <Section ref={whoRef} tone="white" id="who-we-are" aria-labelledby="who-we-are-heading">
          <Container>
            <Grid className="items-start gap-y-12">
              <div className="col-span-12 lg:col-span-6">
                <div data-reveal-eyebrow>
                  <Eyebrow tone="light">{ABOUT_CONTENT.whoWeAre.eyebrow}</Eyebrow>
                </div>
                <h2
                  id="who-we-are-heading"
                  data-reveal-title
                  className="mt-5 text-[var(--navy)]"
                  style={{ fontSize: 'var(--text-h2)', lineHeight: 1.12 }}
                >
                  {ABOUT_CONTENT.whoWeAre.title}
                </h2>
                <div className="mt-8 space-y-5">
                  {ABOUT_CONTENT.whoWeAre.paragraphs.map((para, i) => (
                    <p key={i} data-reveal-item className="m-0 text-[17px] leading-[1.7] text-[var(--ink)]">
                      {para}
                    </p>
                  ))}
                </div>
              </div>
              <div data-reveal-item className="col-span-12 lg:sticky lg:top-28 lg:col-span-5 lg:col-start-8">
                <FramedPhoto
                  prefix={whoPhoto}
                  ratio="4 / 5"
                  sizes="(max-width: 1023px) 100vw, 40vw"
                  caption="Onboard attendance"
                />
              </div>
            </Grid>
          </Container>
        </Section>

        {/* ---------- Vision and Mission: two equal cards ---------- */}
        <Section ref={vmRef} tone="chart" id="vision-mission" aria-label="Vision and Mission">
          <Container>
            <Grid className="gap-y-6">
              {[ABOUT_CONTENT.visionMission.vision, ABOUT_CONTENT.visionMission.mission].map((block) => (
                <div key={block.eyebrow} data-reveal-item className="col-span-12 lg:col-span-6">
                  <Card tone="white" className="h-full border-t-2 border-t-[var(--gold)] p-8 lg:p-10">
                    <Eyebrow tone="light">{block.eyebrow}</Eyebrow>
                    <h2 className="mt-4 text-[var(--navy)]" style={{ fontSize: 'var(--text-h2)', lineHeight: 1.12 }}>
                      {block.title}
                    </h2>
                    <div className="mt-6 space-y-4">
                      {block.paragraphs.map((p, i) => (
                        <p key={i} className="m-0 text-[16.5px] leading-[1.65] text-[var(--text-on-light-muted)]">
                          {p}
                        </p>
                      ))}
                    </div>
                  </Card>
                </div>
              ))}
            </Grid>
          </Container>
        </Section>

        {/* ---------- Core values: compass left, list right ---------- */}
        <Section ref={valuesRef} tone="white" id="core-values" aria-labelledby="values-heading">
          <Container>
            <SectionHeader
              label="Our core values"
              title="Seven principles behind every instruction."
              intro="Select any value to read its commitment."
              tone="light"
              headingId="values-heading"
            />

            <Grid className="items-start">
              <div className="hidden lg:sticky lg:top-28 lg:col-span-5 lg:block">
                <div className="flex w-full flex-col items-center rounded-[var(--radius-card)] bg-[var(--abyss)] px-8 py-10 text-center">
                  <Compass size={200} needleAngle={activeBearing} animateRing />
                  <span className="mt-6 font-display text-[13px] font-semibold tracking-[0.06em] text-[var(--gold-light)] tabular-nums">
                    Value {ABOUT_CONTENT.coreValues[activeValueIdx]?.number} of 07
                  </span>
                  <span className="mt-2 font-display text-[20px] font-semibold text-white">
                    {ABOUT_CONTENT.coreValues[activeValueIdx]?.title}
                  </span>
                </div>
              </div>

              <div className="col-span-12 lg:col-span-6 lg:col-start-7">
                <div className="border-t border-[var(--line-light)]">
                  {ABOUT_CONTENT.coreValues.map((value, idx) => {
                    const isOpen = activeValueIdx === idx
                    return (
                      <div key={value.number} className="border-b border-[var(--line-light)]">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setActiveValueIdx(idx)}
                          className="flex min-h-[72px] w-full cursor-pointer items-center justify-between gap-4 py-4 text-left"
                        >
                          <div className="flex items-baseline gap-5">
                            <span className="font-display text-[14px] font-semibold text-[var(--gold-ink)] tabular-nums">
                              {value.number}
                            </span>
                            <span className="font-display text-[19px] font-semibold text-[var(--navy)]">
                              {value.title}
                            </span>
                          </div>
                          <span
                            aria-hidden="true"
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--line-light)] transition-transform duration-300 ${
                              isOpen ? 'rotate-45' : 'rotate-0'
                            }`}
                          >
                            <Plus className="h-4 w-4 text-[var(--navy)]" strokeWidth={1.75} />
                          </span>
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen ? (
                            <motion.div
                              initial={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                              animate={reducedMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                              exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                              transition={{ duration: reducedMotion ? 0.12 : 0.3, ease: EASE.helm }}
                              className="overflow-hidden"
                            >
                              <p className="m-0 pb-6 pl-0 text-[16px] leading-[1.65] text-[var(--text-on-light-muted)] sm:pl-10">
                                {value.body}
                              </p>
                            </motion.div>
                          ) : null}
                        </AnimatePresence>
                      </div>
                    )
                  })}
                </div>
              </div>
            </Grid>
          </Container>
        </Section>

        {/* ---------- Professional commitment: heading left, body + pillars right ---------- */}
        <Section ref={commitmentRef} tone="chart" id="professional-commitment" aria-labelledby="about-commitment-heading">
          <Container>
            <Grid className="items-start gap-y-10">
              <div className="col-span-12 lg:sticky lg:top-28 lg:col-span-5">
                <div data-reveal-eyebrow>
                  <Eyebrow tone="light">Our professional commitment</Eyebrow>
                </div>
                <h2
                  id="about-commitment-heading"
                  data-reveal-title
                  className="mt-5 text-[var(--navy)]"
                  style={{ fontSize: 'var(--text-h2)', lineHeight: 1.12 }}
                >
                  {HOME_CONTENT.commitment.title}
                </h2>
                <p
                  data-reveal-intro
                  className="mt-5 mb-0 text-[var(--text-on-light-muted)]"
                  style={{ fontSize: 'var(--text-lead)', lineHeight: 1.6 }}
                >
                  {HOME_CONTENT.commitment.intro}
                </p>
              </div>
              <div className="col-span-12 lg:col-span-6 lg:col-start-7">
                <p data-reveal-item className="m-0 text-[17px] leading-[1.7] text-[var(--ink)]">
                  {HOME_CONTENT.commitment.body}
                </p>
                <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2">
                  {HOME_CONTENT.commitment.pillars.map((pillar) => (
                    <div key={pillar.number} data-reveal-item className="border-t-2 border-[var(--gold)] pt-5">
                      <span className="font-display text-[13px] font-semibold text-[var(--gold-ink)] tabular-nums">
                        {pillar.number}
                      </span>
                      <h3 className="mt-2 text-[var(--navy)]" style={{ fontSize: 'var(--text-h3)', lineHeight: 1.3 }}>
                        {pillar.title}
                      </h3>
                      <p className="mt-2 mb-0 text-[15px] leading-[1.6] text-[var(--text-on-light-muted)]">
                        {pillar.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Grid>
          </Container>
        </Section>

        {/* ---------- Surveying network: text + credentials left, photo right ---------- */}
        <Section ref={networkRef} tone="navy" id="surveying-network" aria-labelledby="about-network-heading">
          <Container>
            <Grid className="items-center gap-y-12">
              <div className="col-span-12 lg:col-span-6">
                <div data-reveal-eyebrow>
                  <Eyebrow tone="dark">Our surveying network</Eyebrow>
                </div>
                <h2
                  id="about-network-heading"
                  data-reveal-title
                  className="mt-5 text-white"
                  style={{ fontSize: 'var(--text-h2)', lineHeight: 1.12 }}
                >
                  {HOME_CONTENT.people.title}
                </h2>
                <p data-reveal-intro className="mt-6 mb-0 text-[17px] leading-[1.7] text-[var(--text-on-navy)]">
                  {HOME_CONTENT.people.body}
                </p>
                <ul className="m-0 mt-8 list-none border-t border-[var(--line-dark)] p-0">
                  {HOME_CONTENT.people.credentials.map((item) => {
                    const Icon = CREDENTIAL_ICONS[item.icon] || ShieldCheck
                    return (
                      <li
                        key={item.id}
                        data-reveal-item
                        className="flex items-start gap-4 border-b border-[var(--line-dark)] py-4"
                      >
                        <IconCircle tone="dark">
                          <Icon className="h-5 w-5" strokeWidth={1.75} />
                        </IconCircle>
                        <div>
                          <div className="font-display text-[17px] font-semibold text-white">{item.title}</div>
                          <div className="mt-1 text-[15px] leading-[1.55] text-white/[0.68]">{item.detail}</div>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </div>
              <div data-reveal-item className="col-span-12 lg:col-span-5 lg:col-start-8">
                <FramedPhoto
                  prefix={networkPhoto}
                  ratio="4 / 5"
                  sizes="(max-width: 1023px) 100vw, 40vw"
                  caption={HOME_CONTENT.people.mapCaption}
                  dark
                />
              </div>
            </Grid>
          </Container>
        </Section>

        {/* ---------- CEO message: title and signature left, letter right ---------- */}
        <Section ref={ceoRef} tone="white" id="ceo-message" aria-labelledby="ceo-message-heading">
          <Container>
            <Grid className="items-start gap-y-10">
              <div className="col-span-12 lg:sticky lg:top-28 lg:col-span-4">
                <div data-reveal-eyebrow>
                  <Eyebrow tone="light">From the Chief Executive Officer</Eyebrow>
                </div>
                <h2
                  id="ceo-message-heading"
                  data-reveal-title
                  className="mt-5 text-[var(--navy)]"
                  style={{ fontSize: 'var(--text-h2)', lineHeight: 1.12 }}
                >
                  {ABOUT_CONTENT.ceoMessage.title}
                </h2>
                <div className="mt-8 h-[2px] w-16 bg-[var(--gold)]" aria-hidden="true" />
                <div className="mt-8">
                  {showCeoName ? (
                    <div className="font-display text-[16px] font-semibold text-[var(--navy)]">
                      {PLACEHOLDERS.ceoName}
                    </div>
                  ) : null}
                  <div className="mt-1 font-display text-[16px] font-semibold text-[var(--navy)]">
                    {ABOUT_CONTENT.ceoMessage.signatureTitle}
                  </div>
                  <div className="mt-0.5 text-[15px] text-[var(--text-on-light-muted)]">
                    {ABOUT_CONTENT.ceoMessage.signatureCompany}
                  </div>
                </div>
              </div>

              <div className="col-span-12 lg:col-span-7 lg:col-start-6">
                <div className="space-y-6 text-[18px] leading-[1.72] text-[var(--ink)]">
                  {ABOUT_CONTENT.ceoMessage.paragraphs.map((para, i) => (
                    <p key={i} data-reveal-item className="m-0 max-w-none">
                      {para}
                    </p>
                  ))}
                </div>
                <p
                  data-reveal-item
                  className="mt-10 mb-0 max-w-none border-l-2 border-[var(--gold)] bg-[var(--chart)] py-5 pr-6 pl-6 font-display text-[20px] font-semibold leading-snug text-[var(--navy)]"
                >
                  {ABOUT_CONTENT.ceoMessage.closingLine}
                </p>
              </div>
            </Grid>
          </Container>
        </Section>

        <Cta />
      </main>

      <Footer />
    </div>
  )
}
