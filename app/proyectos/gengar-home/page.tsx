import type { Metadata } from 'next'
import { CaseStudy } from '@/components/CaseStudy'
import { getProject } from '@/lib/projects'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Gengar Home - Milagros Kreuter',
  description:
    'Case study: Construcción desde cero de e-commerce de coleccionables de anime. +$1M ARS en ventas el primer mes.',
}

export default function GengarHomePage() {
  const data = getProject('gengar-home')!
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
