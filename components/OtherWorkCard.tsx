'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, X, Play } from 'lucide-react'

export interface OtherWorkItem {
  src: string
  alt: string
  type?: 'image' | 'video'
  poster?: string
}

interface OtherWorkCardProps {
  title: string
  description: string
  items: OtherWorkItem[]
  delay?: number
}

export function OtherWorkCard({ title, description, items, delay = 0 }: OtherWorkCardProps) {
  const [current, setCurrent] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const next = useCallback(() => setCurrent((i) => (i + 1) % items.length), [items.length])
  const prev = useCallback(() => setCurrent((i) => (i - 1 + items.length) % items.length), [items.length])
  const lbNext = useCallback(() => setLightboxIndex((i) => (i + 1) % items.length), [items.length])
  const lbPrev = useCallback(() => setLightboxIndex((i) => (i - 1 + items.length) % items.length), [items.length])

  useEffect(() => {
    if (items.length <= 1 || lightboxOpen) return
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [next, items.length, lightboxOpen])

  useEffect(() => {
    if (!lightboxOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false)
      if (e.key === 'ArrowRight') lbNext()
      if (e.key === 'ArrowLeft') lbPrev()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [lightboxOpen, lbNext, lbPrev])

  const openLightbox = () => {
    setLightboxIndex(current)
    setLightboxOpen(true)
  }

  const item = items[current]
  const lbItem = items[lightboxIndex]

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.55, ease: 'easeOut', delay }}
        className="bg-background rounded-2xl overflow-hidden border border-border flex flex-col h-full"
      >
        {/* Thumbnail carousel */}
        <div
          className="relative aspect-square bg-surface cursor-pointer group overflow-hidden"
          onClick={openLightbox}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0"
            >
              {item.type === 'video' ? (
                <>
                  {item.poster && (
                    <Image
                      src={item.poster}
                      alt={item.alt}
                      fill
                      className="object-contain"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  )}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-foreground/60 backdrop-blur-sm flex items-center justify-center">
                      <Play size={18} className="text-background ml-0.5" fill="currentColor" />
                    </div>
                  </div>
                </>
              ) : (
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300" />

          {/* Arrows — only if multiple items */}
          {items.length > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); prev() }}
                className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-foreground/50 backdrop-blur-sm flex items-center justify-center text-background opacity-0 group-hover:opacity-100 transition-opacity z-10"
                aria-label="Anterior"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); next() }}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-foreground/50 backdrop-blur-sm flex items-center justify-center text-background opacity-0 group-hover:opacity-100 transition-opacity z-10"
                aria-label="Siguiente"
              >
                <ChevronRight size={16} />
              </button>

              {/* Dots */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                {items.map((_, i) => (
                  <button
                    key={i}
                    onClick={(e) => { e.stopPropagation(); setCurrent(i) }}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === current ? 'w-4 bg-white' : 'w-1.5 bg-white/50'
                    }`}
                    aria-label={`Ir a imagen ${i + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="p-7">
          <h3
            className="text-xl text-foreground mb-2"
            style={{ fontFamily: 'var(--font-fraunces-var), serif' }}
          >
            {title}
          </h3>
          <p className="text-sm text-muted leading-relaxed">{description}</p>
        </div>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/95 backdrop-blur-sm p-4"
            onClick={() => setLightboxOpen(false)}
          >
            {/* Close */}
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full bg-background/10 hover:bg-background/20 text-background transition-colors z-10"
              aria-label="Cerrar"
            >
              <X size={22} />
            </button>

            {/* Counter */}
            {items.length > 1 && (
              <div className="absolute top-5 left-1/2 -translate-x-1/2 text-background/60 text-sm tabular-nums">
                {lightboxIndex + 1} / {items.length}
              </div>
            )}

            {/* Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className="relative flex items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                {lbItem.type === 'video' ? (
                  <video
                    key={lbItem.src}
                    src={lbItem.src}
                    poster={lbItem.poster}
                    controls
                    autoPlay
                    className="rounded-xl max-h-[85vh]"
                    style={{ maxWidth: '420px', width: '100%' }}
                  />
                ) : (
                  <div className="relative rounded-xl overflow-hidden" style={{ width: 'min(90vw, 800px)', height: 'min(85vh, 800px)' }}>
                    <Image
                      src={lbItem.src}
                      alt={lbItem.alt}
                      fill
                      className="object-contain"
                      sizes="100vw"
                    />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Navigation arrows */}
            {items.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); lbPrev() }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-background/10 hover:bg-background/20 flex items-center justify-center text-background transition-colors"
                  aria-label="Anterior"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); lbNext() }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-background/10 hover:bg-background/20 flex items-center justify-center text-background transition-colors"
                  aria-label="Siguiente"
                >
                  <ChevronRight size={22} />
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
