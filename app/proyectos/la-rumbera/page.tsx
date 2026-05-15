import type { Metadata } from 'next'
import { CaseStudy } from '@/components/CaseStudy'
import { getProject } from '@/lib/projects'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'

export const metadata: Metadata = {
  title: 'La Rumbera - Milagros Kreuter',
  description:
    'Case study: Fotografía en vivo, edición audiovisual y estrategia para banda de música. De 3K a 7.5K seguidores en 2 meses.',
}

export default function LaRumberaPage() {
  const data = getProject('la-rumbera')!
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
