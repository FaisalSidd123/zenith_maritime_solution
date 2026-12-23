import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { PageMeta } from '../components/seo/PageMeta'
import { Hero } from '../sections/home/Hero'
import { Voyage } from '../sections/home/Voyage'
import { WhoWeServe } from '../sections/home/WhoWeServe'
import { Commitment } from '../sections/home/Commitment'
import { Divisions } from '../sections/home/Divisions'
import { ServiceFinder } from '../sections/home/ServiceFinder'
import { Process } from '../sections/home/Process'
import { People } from '../sections/home/People'
import { Remote } from '../sections/home/Remote'
import { CeoNote } from '../sections/home/CeoNote'
import { Cta } from '../sections/home/Cta'

export function Home({ heroReady = true }) {
  return (
    <div className="min-h-screen bg-[var(--abyss)]">
      <PageMeta />
      <Navbar />

      <main>
        <Hero ready={heroReady} />
        <Voyage />
        <WhoWeServe />
        <Commitment />
        <Divisions />
        <ServiceFinder />
        <Process />
        <People />
        <Remote />
        <CeoNote />
        <Cta />
      </main>

      <Footer />
    </div>
  )
}
