import type { Metadata } from 'next'
import { CaseStudy } from '@/components/CaseStudy'
import { getProject } from '@/lib/projects'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Secretaría de Juventud, Almirante Brown - Milagros Kreuter',
  description:
    'Case study: Rebranding visual completo para la Secretaría de Juventud de la Municipalidad de Almirante Brown.',
}

export default function AlmiranteBrownPage() {
  const data = getProject('almirante-brown')!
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
