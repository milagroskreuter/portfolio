'use client'

import { motion } from 'framer-motion'
import { OtherWorkCard } from './OtherWorkCard'

const otherWorks = [
  {
    title: 'Contenido educativo Miko Studio',
    description:
      'Reels educativos sobre marketing y redes sociales que produje para Miko Studio, agencia creativa que cofundé en 2024. Aparezco frente a cámara y manejé toda la edición en CapCut.',
    items: [
      { src: '/videos/miko-studio-1.mp4', alt: 'Reel educativo Miko Studio 1', type: 'video' as const, poster: '/images/miko-studio/poster-1.jpg' },
      { src: '/videos/miko-studio-2.mp4', alt: 'Reel educativo Miko Studio 2', type: 'video' as const, poster: '/images/miko-studio/poster-2.jpg' },
    ],
  },
  {
    title: 'AGUNAB',
    description:
      'Placas para Instagram diseñadas para la Asociación de Graduados UNaB. Piezas institucionales que comunican con un tono cercano y moderno.',
    items: [
      { src: '/images/agunab/post-1.png', alt: 'AGUNAB - placa Instagram 1' },
      { src: '/images/agunab/post-2.png', alt: 'AGUNAB - placa Instagram 2' },
      { src: '/images/agunab/post-3.png', alt: 'AGUNAB - placa Instagram 3' },
      { src: '/images/agunab/post-4.png', alt: 'AGUNAB - placa Instagram 4' },
      { src: '/images/agunab/post-5.png', alt: 'AGUNAB - placa Instagram 5' },
      { src: '/images/agunab/post-6.png', alt: 'AGUNAB - placa Instagram 6' },
    ],
  },
  {
    title: 'Ice Cream',
    description: 'Diseño de piezas gráficas para la marca Ice Cream.',
    items: [
      { src: '/images/ice-cream/post-1.png', alt: 'Ice Cream - pieza de contenido 1' },
      { src: '/images/ice-cream/post-2.png', alt: 'Ice Cream - pieza de contenido 2' },
    ],
  },
]

export function OtherWorks() {
  return (
    <section id="otros" className="py-16 lg:py-20 bg-surface">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-14"
        >
          <h2
            className="text-3xl lg:text-4xl text-foreground"
            style={{ fontFamily: 'var(--font-fraunces-var), serif' }}
          >
            Otros trabajos
          </h2>
          <p className="text-muted mt-3 text-sm">Colaboraciones y piezas sueltas que también suman.</p>
          <div className="w-12 h-0.5 bg-accent mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {otherWorks.map((work, i) => (
            <OtherWorkCard
              key={work.title}
              title={work.title}
              description={work.description}
              items={work.items}
              delay={i * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
