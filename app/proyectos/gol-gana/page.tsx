import type { Metadata } from 'next'
import { CaseStudy } from '@/components/CaseStudy'
import { getProject } from '@/lib/projects'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Gol Gana - Milagros Kreuter',
  description:
    'Case study: Construcción de marca de indumentaria deportiva desde cero. Primer emprendimiento propio.',
}

export default function GolGanaPage() {
  const data = getProject('gol-gana')!
  return (
    <>
      <Navbar />
      <div className="pt-16">
        <CaseStudy data={data} />
      </div>
      <Footer />
    </>
  )
}
