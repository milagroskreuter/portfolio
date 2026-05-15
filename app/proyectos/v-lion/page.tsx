import type { Metadata } from 'next'
import { CaseStudy } from '@/components/CaseStudy'
import { getProject } from '@/lib/projects'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'

export const metadata: Metadata = {
  title: 'V-Lion Automotores - Milagros Kreuter',
  description:
    'Case study: Construcción de identidad digital y mascota IA para concesionaria de autos. +8K seguidores en 3 meses.',
}

export default function VLionPage() {
  const data = getProject('v-lion')!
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
