import Hero from '../components/Hero'
import Statement from '../components/Statement'
import WorkCarousel from '../components/WorkCarousel'
import TechMarquee from '../components/TechMarquee'
import ExperiencePreview from '../components/ExperiencePreview'
import SkillsBento from '../components/SkillsBento'
import Recognition from '../components/Recognition'
import Contact from '../components/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <WorkCarousel />
      <ExperiencePreview />
      <TechMarquee />
      <SkillsBento label="(04) Expertise" />
      <Recognition />
      <Contact label="(06) Contact" />
    </>
  )
}
