import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { PageMeta } from '../components/seo/PageMeta'
import { Section } from '../components/layout/Section'
import { Container } from '../components/layout/Container'
import { Grid } from '../components/layout/Grid'
import { SectionHeader } from '../components/layout/SectionHeader'
import { Card } from '../components/ui/Card'
import { Eyebrow } from '../components/ui/Eyebrow'
import { Frame } from '../components/ui/Frame'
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

export function About() {
  const reducedMotion = useReducedMotion()
  const [activeValueIdx, setActiveValueIdx] = useState(0)
  const activeBearing = ABOUT_CONTENT.coreValues[activeValueIdx]?.bearing ?? 0
  const showCeoName = isConfirmed(PLACEHOLDERS.ceoName)
  const showP2 = hasPhoto('p2-engine')

  const whoRef = useRef(null)
  const vmRef = useRef(null)
  const valuesRef = useRef(null)
  const commitmentRef = useRef(null)
  const networkRef = useRef(null)

  useSectionReveal(whoRef)
  useSectionReveal(vmRef)
  useSectionReveal(valuesRef)
  useSectionReveal(commitmentRef)
  useSectionReveal(networkRef)

  return (
    <div className="min-h-screen bg-[var(--abyss)]">
      <PageMeta
        title="About ZEMS | Zenith Maritime Solutions, UK"
        description="Corporate philosophy, vision, mission, seven core values, surveying network, and message from the Chief Executive Officer of Zenith Maritime Solutions (ZEMS)."
      />
      <Navbar solidAlways />

      <main className="pt-[68px]">
        <section
          data-tone="abyss"
          aria-labelledby="about-hero-heading"
          className="relative overflow-hidden bg-[var(--abyss)] py-20 text-white lg:py-28"
        >
          {hasPhoto('a1-port') ? (
            <>
              <div className="pointer-events-none absolute inset-0 z-0">
                <PhotoSlot prefix="a1-port" width={1680} height={945} sizes="100vw" loading="eager" />
              </div>
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] bg-[var(--abyss)]/75" />
            </>
          ) : null}

          <Container className="relative z-10">
            <Eyebrow tone="dark">{ABOUT_CONTENT.eyebrow}</Eyebrow>
            <h1
              id="about-hero-heading"
              className="mt-5 max-w-4xl text-white"
              style={{ fontSize: 'var(--text-h1-inner)', lineHeight: 1.08 }}
            >
              {ABOUT_CONTENT.title}
            </h1>
            <p
              className="mt-6 mb-0 max-w-2xl text-[var(--text-on-navy)]"
              style={{ fontSize: 'var(--text-lead)', lineHeight: 1.6 }}
            >
              {ABOUT_CONTENT.intro}
            </p>
          </Container>
        </section>

        <Section ref={whoRef} tone="white" id="who-we-are" aria-labelledby="who-we-are-heading">
          <Container>
            <SectionHeader
              label={ABOUT_CONTENT.whoWeAre.eyebrow}
              title={ABOUT_CONTENT.whoWeAre.title}
              tone="light"
              headingId="who-we-are-heading"
            />
            <div className="max-w-[68ch] space-y-5">
              {ABOUT_CONTENT.whoWeAre.paragraphs.map((para, i) => (
                <p key={i} className="m-0 text-[17px] leading-[1.68] text-[var(--ink)]">
                  {para}
                </p>
              ))}
            </div>
          </Container>
        </Section>

        <Section ref={vmRef} tone="chart" id="vision-mission" aria-label="Vision and Mission">
          <Container>
            <Grid>
              {[ABOUT_CONTENT.visionMission.vision, ABOUT_CONTENT.visionMission.mission].map((block) => (
                <div key={block.eyebrow} className="col-span-12 lg:col-span-6">
                  <Card tone="white" className="h-full border-t-2 border-t-[var(--gold)]">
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

        <Section ref={valuesRef} tone="white" id="core-values" aria-labelledby="values-heading">
          <Container>
            <SectionHeader
              label="Our core values"
              title="Seven principles behind every instruction."
              intro="Select any value to inspect its commitment."
              tone="light"
              headingId="values-heading"
            />

            <Grid className="items-start">
              <div className="hidden lg:sticky lg:top-28 lg:col-span-4 lg:flex lg:flex-col lg:items-center">
                <div className="flex w-full flex-col items-center rounded-[var(--radius-card)] bg-[var(--abyss)] p-8 text-center">
                  <Compass size={200} needleAngle={activeBearing} animateRing />
                  <span className="mt-5 font-body text-[13px] font-semibold text-[var(--gold-light)] tabular-nums">
                    Value {ABOUT_CONTENT.coreValues[activeValueIdx]?.number} of 07
                  </span>
                </div>
              </div>

              <div className="col-span-12 lg:col-span-7 lg:col-start-6">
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
                            <span className="font-body text-[14px] font-semibold text-[var(--gold-ink)] tabular-nums">
                              {value.number}
                            </span>
                            <span className="font-display text-[20px] font-semibold text-[var(--navy)]">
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

        <Section ref={commitmentRef} tone="chart" id="professional-commitment" aria-labelledby="about-commitment-heading">
          <Container>
            <SectionHeader
              label={HOME_CONTENT.commitment.eyebrow}
              title={HOME_CONTENT.commitment.title}
              intro={HOME_CONTENT.commitment.intro}
              tone="light"
              headingId="about-commitment-heading"
            />
            <p className="m-0 max-w-3xl text-[17px] leading-[1.65] text-[var(--ink)]">
              {HOME_CONTENT.commitment.body}
            </p>
          </Container>
        </Section>

        <Section ref={networkRef} tone="navy" id="surveying-network" aria-labelledby="about-network-heading">
          <Container>
            <SectionHeader
              label={HOME_CONTENT.people.eyebrow}
              title={HOME_CONTENT.people.title}
              intro={HOME_CONTENT.people.mapCaption}
              tone="dark"
              headingId="about-network-heading"
            />
            {showP2 ? (
              <Grid className="items-center">
                <div className="col-span-12 lg:col-span-5">
                  <p className="m-0 text-[17px] leading-[1.65] text-[var(--text-on-navy)]">
                    {HOME_CONTENT.people.body}
                  </p>
                </div>
                <div className="col-span-12 mt-8 lg:col-span-6 lg:col-start-7 lg:mt-0">
                  <Frame ratio="16/9" radius="16px">
                    <PhotoSlot prefix="p2-engine" width={1280} height={720} sizes="(max-width: 1023px) 100vw, 50vw" />
                  </Frame>
                </div>
              </Grid>
            ) : (
              <p className="m-0 max-w-3xl text-[17px] leading-[1.65] text-[var(--text-on-navy)]">
                {HOME_CONTENT.people.body}
              </p>
            )}
          </Container>
        </Section>

        <Section tone="white" id="ceo-message" aria-labelledby="ceo-message-heading">
          <Container>
            <Grid>
              <div className="col-span-12 lg:col-span-7 lg:col-start-3">
                <Eyebrow tone="light">{ABOUT_CONTENT.ceoMessage.eyebrow}</Eyebrow>
                <h2 id="ceo-message-heading" className="mt-4 text-[var(--navy)]" style={{ fontSize: 'var(--text-h2)', lineHeight: 1.12 }}>
                  {ABOUT_CONTENT.ceoMessage.title}
                </h2>
                <div className="my-8 h-[2px] w-16 bg-[var(--gold)]" aria-hidden="true" />

                <div className="space-y-6 text-[18px] leading-[1.68] text-[var(--ink)]">
                  {ABOUT_CONTENT.ceoMessage.paragraphs.map((para, i) => (
                    <p key={i} className="m-0">{para}</p>
                  ))}
                </div>

                <p className="mt-10 mb-0 font-display text-[22px] font-semibold leading-snug text-[var(--navy)]">
                  {ABOUT_CONTENT.ceoMessage.closingLine}
                </p>

                <div className="mt-10 border-t border-[var(--line-light)] pt-6">
                  {showCeoName ? (
                    <div className="font-body text-[14px] font-semibold text-[var(--navy)]">
                      {PLACEHOLDERS.ceoName}
                    </div>
                  ) : null}
                  <div className="mt-1 font-display text-[17px] font-semibold text-[var(--navy)]">
                    {ABOUT_CONTENT.ceoMessage.signatureTitle}
                  </div>
                  <div className="text-[15px] text-[var(--text-on-light-muted)]">
                    {ABOUT_CONTENT.ceoMessage.signatureCompany}
                  </div>
                </div>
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
