import { useRef } from 'react'
import { Anchor, Compass, FileText, Package, Scale, ShieldCheck, Ship } from 'lucide-react'
import { Section } from '../../components/layout/Section'
import { Container } from '../../components/layout/Container'
import { SectionHeader } from '../../components/layout/SectionHeader'
import { IconCircle } from '../../components/ui/IconCircle'
import { HOME_CONTENT } from '../../content/home'
import { SITE } from '../../content/site'
import { useSectionReveal } from '../../hooks/useSectionReveal'

const ICON_MAP = { Ship, Compass, FileText, ShieldCheck, Scale, Package, Anchor }

export function WhoWeServe() {
  const sectionRef = useRef(null)
  useSectionReveal(sectionRef)

  return (
    <Section ref={sectionRef} tone="white" id="who-we-serve" compact aria-labelledby="s01-heading">
      <Container>
        <SectionHeader
          label={HOME_CONTENT.whoWeServe.eyebrow}
          title={HOME_CONTENT.whoWeServe.title}
          tone="light"
          headingId="s01-heading"
        />
        <ul className="m-0 grid list-none grid-cols-2 gap-6 p-0 sm:grid-cols-4 lg:grid-cols-7">
          {SITE.stakeholders.map((item) => {
            const Icon = ICON_MAP[item.icon] || Ship
            return (
              <li
                key={item.id}
                data-reveal-item
                className="flex h-full flex-col items-center justify-start gap-3.5 text-center"
              >
                <IconCircle tone="light">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </IconCircle>
                <span className="text-[15px] font-medium leading-snug text-[var(--navy)]">
                  {item.label}
                </span>
              </li>
            )
          })}
        </ul>
      </Container>
    </Section>
  )
}
