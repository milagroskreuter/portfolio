'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export function About() {
  return (
    <section id="sobre-mi" className="py-16 lg:py-20">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <h2
              className="text-4xl lg:text-5xl text-foreground mb-2"
              style={{ fontFamily: 'var(--font-fraunces-var), serif' }}
            >
              Sobre mí
            </h2>
            <div className="w-12 h-0.5 bg-accent mt-4 mb-8" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
            className="flex flex-col gap-5 text-base leading-relaxed text-muted"
          >
            <p>
              Trabajo en redes sociales desde 2023 y desde entonces pasé por rubros muy distintos:
              una concesionaria de autos, una banda de música, una marca de coleccionables de anime,
              e-commerce de indumentaria deportiva y comunicación institucional para una secretaría
              municipal. Cada uno me enseñó algo sobre cómo se construye una voz de marca real, no
              impostada.
            </p>
            <p>
              Manejo todo el proceso de punta a punta: pienso la estrategia, grabo, edito, diseño las
              piezas, escribo los copys, gestiono la comunidad y mido qué funciona. No espero a que me
              digan qué hacer, llego con ideas y las ejecuto.
            </p>
            <p>
              Soy diplomada en Marketing Digital por la Universidad Nacional Guillermo Brown y vengo
              integrando inteligencia artificial al flujo creativo desde antes de que se volviera
              tendencia: uso Claude, Gemini y ChatGPT para ideación, guiones y optimización de
              contenido en escala.
            </p>
            <p>
              Cuando no estoy creando contenido para clientes, estoy construyendo Data by Milo, mi
              proyecto personal en Instagram donde hablo de analytics y datos con una voz cercana,
              pensada para que más mujeres se animen al mundo de los datos.
            </p>

            <a
              href="https://instagram.com/databymilo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-accent hover:text-accent-dark transition-colors font-medium text-sm mt-2 group"
            >
              Conocé Data by Milo en Instagram
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
