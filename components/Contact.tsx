'use client'

import { motion } from 'framer-motion'
import { Mail, ExternalLink } from 'lucide-react'

export function Contact() {
  return (
    <section id="contacto" className="py-24 lg:py-32 bg-foreground text-background">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex flex-col items-center gap-6"
        >
          <h2
            className="text-5xl lg:text-7xl text-background"
            style={{ fontFamily: 'var(--font-fraunces-var), serif' }}
          >
            ¿Trabajamos juntos?
          </h2>
          <p className="text-background/70 text-base max-w-md leading-relaxed">
            Estoy disponible para proyectos freelance, colaboraciones y posiciones a tiempo
            completo.
          </p>

          <a
            href="mailto:milikreuter@gmail.com"
            className="mt-4 inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-accent text-white hover:bg-accent-dark transition-colors font-medium text-base"
          >
            <Mail size={18} />
            Mandame un mail
          </a>

          <div className="flex items-center gap-8 mt-6">
            <a
              href="https://linkedin.com/in/milagroskreuter"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-background/70 hover:text-background transition-colors"
            >
              <ExternalLink size={16} />
              LinkedIn
            </a>
            <a
              href="mailto:milikreuter@gmail.com"
              className="flex items-center gap-2 text-sm text-background/70 hover:text-background transition-colors"
            >
              <Mail size={16} />
              milikreuter@gmail.com
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
