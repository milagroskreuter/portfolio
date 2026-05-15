'use client'

import { motion } from 'framer-motion'
import { Target, Video, Palette, MessageCircle, Sparkles, Cpu } from 'lucide-react'

const services = [
  {
    icon: Target,
    title: 'Estrategia de Contenido',
    description:
      'Defino voz de marca, calendario editorial y tipos de pieza según objetivos de cada cuenta.',
  },
  {
    icon: Video,
    title: 'Producción Audiovisual',
    description:
      'Grabo y edito Reels, TikToks y videos para YouTube. Aparezco en cámara cuando hace falta.',
  },
  {
    icon: Palette,
    title: 'Diseño Gráfico',
    description:
      'Carruseles, stories, piezas estáticas y sistemas visuales completos en Canva, Photoshop y Figma.',
  },
  {
    icon: MessageCircle,
    title: 'Community Management',
    description:
      'Modero, respondo y construyo comunidad. Genero conversación, no solo publicaciones.',
  },
  {
    icon: Sparkles,
    title: 'Rebranding Visual',
    description:
      'Rediseño identidades para marcas que necesitan renovar su presencia digital sin perder esencia.',
  },
  {
    icon: Cpu,
    title: 'Integración de IA',
    description:
      'Uso Claude, Gemini y ChatGPT en mi flujo: ideación, guiones, copys y optimización a escala.',
  },
]

export function Services() {
  return (
    <section id="servicios" className="py-16 lg:py-20 bg-surface">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-14"
        >
          <h2
            className="text-4xl lg:text-5xl text-foreground"
            style={{ fontFamily: 'var(--font-fraunces-var), serif' }}
          >
            Qué hago
          </h2>
          <p className="text-muted mt-4 text-base">End-to-end, desde la idea hasta la métrica.</p>
          <div className="w-12 h-0.5 bg-accent mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, ease: 'easeOut', delay: i * 0.08 }}
                className="bg-background rounded-2xl p-7 border border-border hover:border-accent/30 transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                  <Icon size={20} className="text-accent" />
                </div>
                <h3
                  className="text-lg font-semibold text-foreground mb-2"
                  style={{ fontFamily: 'var(--font-fraunces-var), serif' }}
                >
                  {service.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{service.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
