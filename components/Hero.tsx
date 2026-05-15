'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { ArrowRight, MapPin } from 'lucide-react'

export function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="min-h-screen flex items-center pt-16">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12 w-full py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="flex flex-col gap-6"
          >
            <span className="text-sm font-medium text-accent tracking-wider uppercase">
              Content Creator &amp; Social Media
            </span>

            <h1
              className="text-5xl lg:text-7xl leading-tight text-foreground"
              style={{ fontFamily: 'var(--font-fraunces-var), serif' }}
            >
              Milagros
              <br />
              Kreuter
            </h1>

            <p className="text-lg text-muted leading-relaxed max-w-md">
              Creo contenido que conecta marcas con su audiencia. Estrategia, video, diseño y
              comunidad, todo desde una misma persona.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollTo('proyectos')}
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-accent text-white hover:bg-accent-dark transition-colors font-medium text-sm"
              >
                Ver proyectos
                <ArrowRight size={16} />
              </button>
              <button
                onClick={() => scrollTo('contacto')}
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-border text-foreground hover:bg-surface transition-colors font-medium text-sm"
              >
                Contactame
              </button>
            </div>

            <div className="flex items-center gap-2 text-sm text-muted">
              <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" />
              <MapPin size={14} />
              <span>Buenos Aires, Argentina</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
            className="relative order-first lg:order-last"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-surface">
              <div className="absolute inset-0 bg-accent/10 rounded-2xl -z-10 translate-x-3 translate-y-3" />
              <Image
                src="/images/hero.png"
                alt="Milagros Kreuter - Content Creator"
                fill
                className="object-cover object-top"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
