import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, BarChart3, Check, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Section } from '../../components/layout/Section'
import { Container } from '../../components/layout/Container'
import { Grid } from '../../components/layout/Grid'
import { SectionHeader } from '../../components/layout/SectionHeader'
import { Card } from '../../components/ui/Card'
import { IconCircle } from '../../components/ui/IconCircle'
import { Tag } from '../../components/ui/Tag'
import { VoyageChart } from '../../components/brand/VoyageChart'
import { DIVISIONS } from '../../content/divisions'
import { HOME_CONTENT } from '../../content/home'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useSectionReveal } from '../../hooks/useSectionReveal'
import { EASE } from '../../lib/motion'

gsap.registerPlugin(ScrollTrigger)

export function Remote() {
  const sectionRef = useRef(null)
  const reducedMotion = useReducedMotion()
  const div2 = DIVISIONS.find((d) => d.id === 'assurance-vetting')
  const div3 = DIVISIONS.find((d) => d.id === 'voyage-performance')

  useSectionReveal(sectionRef)

  useGSAP(
    () => {
      const root = sectionRef.current
      if (!root) return
      const chips = root.querySelectorAll('[data-reveal-chip]')
      if (!chips.length) return
      if (reducedMotion) {
        gsap.set(chips, { opacity: 1, y: 0 })
        return
      }
      gsap.fromTo(
        chips,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.04,
          ease: EASE.helmGsap,
          clearProps: 'transform',
          scrollTrigger: { trigger: root, start: 'top 62%', once: true },
        }
      )
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  )

  return (
    <Section ref={sectionRef} tone="abyss" id="remote-spotlight" aria-labelledby="s07-heading">
      <Container>
        <SectionHeader
          label={HOME_CONTENT.remote.eyebrow}
          title={HOME_CONTENT.remote.title}
          intro={HOME_CONTENT.remote.intro}
          tone="dark"
          headingId="s07-heading"
        />

        <Grid className="gap-y-6">
          <div data-reveal-item className="col-span-12 flex lg:col-span-6">
            <Card tone="navy" className="flex h-full w-full flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-body text-[13px] font-semibold text-[#7AD2EE] tabular-nums">
                    Division {div2.number}
                  </span>
                  <Tag tone="teal">{div2.modeLabel}</Tag>
                </div>

                <div className="mt-5 flex items-center gap-3.5">
                  <IconCircle tone="dark" className="text-[#7AD2EE]">
                    <ShieldCheck className="h-5 w-5" strokeWidth={1.75} />
                  </IconCircle>
                  <h3 className="m-0 text-white" style={{ fontSize: 'var(--text-h3)', lineHeight: 1.3 }}>
                    {HOME_CONTENT.remote.assurance.title}
                  </h3>
                </div>

                <p className="mt-4 text-[15px] leading-[1.6] text-[var(--text-on-navy)]">
                  {HOME_CONTENT.remote.assurance.body}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {HOME_CONTENT.remote.assurance.tags.map((tag) => (
                    <span key={tag} data-reveal-chip className="inline-flex">
                      <Tag tone="teal">{tag}</Tag>
                    </span>
                  ))}
                </div>

                <div className="mt-7 border-t border-[var(--line-dark)] pt-5">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="font-body text-[13px] font-semibold text-white">Deliverables</span>
                    <Link
                      to="/services/assurance-vetting#deliverables"
                      className="font-body text-[13px] font-semibold text-[#7AD2EE] no-underline hover:text-white"
                    >
                      See all {div2.deliverables.length} →
                    </Link>
                  </div>
                  <ul className="m-0 list-none space-y-2.5 p-0 text-[15px] text-[var(--text-on-navy)]">
                    {div2.deliverables.slice(0, 5).map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--teal)]" strokeWidth={2} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 border-t border-[var(--line-dark)] pt-5">
                <Link
                  to={HOME_CONTENT.remote.assurance.link}
                  className="inline-flex items-center gap-1.5 font-body text-[15px] font-semibold text-[#7AD2EE] no-underline hover:text-white"
                >
                  <span>Explore Division 02</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </Card>
          </div>

          <div data-reveal-item className="col-span-12 flex lg:col-span-6">
            <Card tone="navy" className="flex h-full w-full flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-body text-[13px] font-semibold text-[#9CC9DA] tabular-nums">
                    Division {div3.number}
                  </span>
                  <Tag tone="teal-soft">{div3.modeLabel}</Tag>
                </div>

                <div className="mt-5 flex items-center gap-3.5">
                  <IconCircle tone="dark" className="text-[#9CC9DA]">
                    <BarChart3 className="h-5 w-5" strokeWidth={1.75} />
                  </IconCircle>
                  <h3 className="m-0 text-white" style={{ fontSize: 'var(--text-h3)', lineHeight: 1.3 }}>
                    {HOME_CONTENT.remote.performance.title}
                  </h3>
                </div>

                <p className="mt-4 text-[15px] leading-[1.6] text-[var(--text-on-navy)]">
                  {HOME_CONTENT.remote.performance.body}
                </p>

                <div className="mt-6">
                  <VoyageChart label={HOME_CONTENT.remote.performance.chartLabel} />
                </div>

                <div className="mt-7 border-t border-[var(--line-dark)] pt-5">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="font-body text-[13px] font-semibold text-white">Data we work with</span>
                    <Link
                      to="/services/voyage-performance#data-we-work-with"
                      className="font-body text-[13px] font-semibold text-[#9CC9DA] no-underline hover:text-white"
                    >
                      See all {div3.dataInputs.length} →
                    </Link>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {div3.dataInputs.slice(0, 5).map((item) => (
                      <span key={item} data-reveal-chip className="inline-flex">
                        <Tag tone="neutral-dark">{item}</Tag>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-[var(--line-dark)] pt-5">
                <Link
                  to={HOME_CONTENT.remote.performance.link}
                  className="inline-flex items-center gap-1.5 font-body text-[15px] font-semibold text-[#9CC9DA] no-underline hover:text-white"
                >
                  <span>Explore Division 03</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </Card>
          </div>
        </Grid>
      </Container>
    </Section>
  )
}
