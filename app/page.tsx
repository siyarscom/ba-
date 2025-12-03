import HeroSlider from '@/components/home/HeroSlider'
import StatsCounter from '@/components/home/StatsCounter'
import ProjectsSection from '@/components/home/ProjectsSection'
import FAQ from '@/components/home/FAQ'
import CTA from '@/components/home/CTA'

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <StatsCounter />
      <ProjectsSection />
      <FAQ />
      <CTA />
    </>
  )
}
