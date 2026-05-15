import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/Hero'
import { About } from '@/components/About'
import { Services } from '@/components/Services'
import { ProjectsGrid } from '@/components/ProjectsGrid'
import { ReelsSection } from '@/components/ReelsSection'
import { OtherWorks } from '@/components/OtherWorks'
import { Stack } from '@/components/Stack'
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <ProjectsGrid />
        <ReelsSection />
        <Services />
        <OtherWorks />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
