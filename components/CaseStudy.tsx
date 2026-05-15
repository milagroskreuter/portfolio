'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { CaseStudyData } from '@/lib/projects'
import { Lightbox } from './Lightbox'
import { CaseCarousel } from './CaseCarousel'

export function CaseStudy({ data }: { data: CaseStudyData }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12 py-10">
        <Link
          href="/#proyectos"
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors mb-10"
        >
          <ArrowLeft size={16} />
          Volver a proyectos
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-semibold text-accent uppercase tracking-wider">
            {data.rubro}
          </span>
          <h1
            className="text-5xl lg:text-6xl text-foreground mt-3 mb-8"
            style={{ fontFamily: 'var(--font-fraunces-var), serif' }}
          >
            {data.title}
          </h1>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-y border-border">
            <div>
              <p className="text-xs text-muted uppercase tracking-wider mb-1">Cliente</p>
              <p className="text-sm font-medium text-foreground">{data.cliente}</p>
            </div>
            <div>
              <p className="text-xs text-muted uppercase tracking-wider mb-1">Rol</p>
              <p className="text-sm font-medium text-foreground">{data.rol}</p>
            </div>
            <div>
              <p className="text-xs text-muted uppercase tracking-wider mb-1">Período</p>
              <p className="text-sm font-medium text-foreground">{data.periodo}</p>
            </div>
            <div>
              <p className="text-xs text-muted uppercase tracking-wider mb-1">Plataformas</p>
              <p className="text-sm font-medium text-foreground">{data.plataformas.join(', ')}</p>
            </div>
          </div>
        </motion.div>

        {/* Contexto */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-2 gap-12 mb-20"
        >
          <div>
            <h2
              className="text-3xl text-foreground mb-6"
              style={{ fontFamily: 'var(--font-fraunces-var), serif' }}
            >
              El contexto
            </h2>
          </div>
          <p className="text-base text-muted leading-relaxed">{data.contexto}</p>
        </motion.div>

        {/* Estrategia */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-2 gap-12 mb-20 bg-surface rounded-2xl p-10"
        >
          <div>
            <h2
              className="text-3xl text-foreground mb-6"
              style={{ fontFamily: 'var(--font-fraunces-var), serif' }}
            >
              La estrategia
            </h2>
          </div>
          <p className="text-base text-muted leading-relaxed">{data.estrategia}</p>
        </motion.div>

        {/* Piezas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2
            className="text-3xl text-foreground mb-8"
            style={{ fontFamily: 'var(--font-fraunces-var), serif' }}
          >
            Las piezas
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {data.piezas.map((pieza, i) => {
              const isVideo = pieza.type === 'video'
              const sizeClass = i === 0 ? 'col-span-2 row-span-2 aspect-square' : 'aspect-square'
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.97 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  className={`relative rounded-xl overflow-hidden bg-border ${sizeClass} ${!isVideo ? 'cursor-zoom-in group' : ''}`}
                  onClick={() => !isVideo && setLightboxIndex(i)}
                >
                  {isVideo ? (
                    <video
                      src={pieza.src}
                      poster={pieza.poster}
                      controls
                      preload="metadata"
                      className="absolute inset-0 w-full h-full object-contain bg-black"
                    />
                  ) : (
                    <Image
                      src={pieza.src}
                      alt={pieza.alt}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                  )}
                </motion.div>
              )
            })}
          </div>

          {lightboxIndex !== null && (() => {
            const photos = data.piezas.filter(p => p.type !== 'video')
            const photoIndex = photos.findIndex(p => p.src === data.piezas[lightboxIndex].src)
            return (
              <Lightbox
                items={photos}
                index={photoIndex}
                onClose={() => setLightboxIndex(null)}
                onNavigate={(newIdx) => {
                  const target = photos[newIdx]
                  setLightboxIndex(data.piezas.findIndex(p => p.src === target.src))
                }}
              />
            )
          })()}
        </motion.div>

        {/* Carruseles */}
        {data.carouselGroups && data.carouselGroups.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-20"
          >
            <h2
              className="text-3xl text-foreground mb-8"
              style={{ fontFamily: 'var(--font-fraunces-var), serif' }}
            >
              Carruseles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {data.carouselGroups.map((group, i) => (
                <CaseCarousel key={i} items={group} />
              ))}
            </div>
          </motion.div>
        )}

        {/* Resultados */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <h2
            className="text-3xl text-foreground mb-12"
            style={{ fontFamily: 'var(--font-fraunces-var), serif' }}
          >
            Los resultados
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {data.resultados.map((r, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="py-10 px-8 bg-surface rounded-2xl border border-border"
              >
                <p
                  className="text-4xl lg:text-5xl font-bold text-accent mb-3"
                  style={{ fontFamily: 'var(--font-fraunces-var), serif' }}
                >
                  {r.numero}
                </p>
                <p className="text-sm text-muted leading-relaxed">{r.descripcion}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Siguiente proyecto */}
        {data.nextProject && (
          <div className="border-t border-border pt-10">
            <Link
              href={data.nextProject.href}
              className="group flex items-center justify-between py-6 hover:text-accent transition-colors"
            >
              <div>
                <p className="text-xs text-muted uppercase tracking-wider mb-1">Siguiente proyecto</p>
                <p
                  className="text-2xl text-foreground group-hover:text-accent transition-colors"
                  style={{ fontFamily: 'var(--font-fraunces-var), serif' }}
                >
                  {data.nextProject.title}
                </p>
              </div>
              <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
        )}

        {/* Volver al inicio */}
        <div className="mt-12 pt-10 border-t border-border text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm px-6 py-3 rounded-lg border border-border text-muted hover:text-foreground hover:border-foreground transition-colors"
          >
            ← Volver al inicio
          </Link>
        </div>
      </div>
    </main>
  )
}
