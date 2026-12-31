import Hero from '../components/Hero'
import Statement from '../components/Statement'
import ZoomWord from '../components/ZoomWord'
import WorkStory from '../components/WorkStory'
import ExperiencePreview from '../components/ExperiencePreview'
import Education from '../components/Education'
import TechMarquee from '../components/TechMarquee'
import Recognition from '../components/Recognition'
import OffClock from '../components/OffClock'
import Road from '../components/Road'
import Contact from '../components/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <ZoomWord />
      <WorkStory />
      <ExperiencePreview />
      <Education />
      <TechMarquee />
      <Recognition />
      <OffClock />
      <Road />
      <Contact label="(08) Contact" />
    </>
  )
}
