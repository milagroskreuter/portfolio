'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { Pieza } from '@/lib/projects'

export function CaseCarousel({ items }: { items: Pieza[] }) {
  const [current, setCurrent] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const next = useCallback(() => setCurrent(i => (i + 1) % items.length), [items.length])
  const prev = useCallback(() => setCurrent(i => (i - 1 + items.length) % items.length), [items.length])

  useEffect(() => {
    if (items.length <= 1 || lightboxOpen) return
    const t = setInterval(next, 5000)
    return () => clearInterval(t)
  }, [next, items.length, lightboxOpen])

  useEffect(() => {
    if (!lightboxOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false)
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [lightboxOpen, next, prev])

  return (
    <>
      <div
        className="relative aspect-square bg-surface rounded-xl overflow-hidden group cursor-zoom-in"
        onClick={() => setLightboxOpen(true)}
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
            <Image
              src={items[current].src}
              alt={items[current].alt}
              fill
              className="object-contain"
              sizes="(max-width: 768px) 90vw, 30vw"
            />
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/8 transition-colors duration-300" />

        {items.length > 1 && (
          <>
            <button
              onClick={(e) => { e.stopPropagation(); prev() }}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-foreground/50 backdrop-blur-sm flex items-center justify-center text-background opacity-0 group-hover:opacity-100 transition-opacity z-10"
              aria-label="Anterior"
            >
              <ChevronLeft size={15} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); next() }}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-foreground/50 backdrop-blur-sm flex items-center justify-center text-background opacity-0 group-hover:opacity-100 transition-opacity z-10"
              aria-label="Siguiente"
            >
              <ChevronRight size={15} />
            </button>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
              {items.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => { e.stopPropagation(); setCurrent(i) }}
                  className={`h-1.5 rounded-full transition-all duration-300 ${i === current ? 'w-4 bg-white' : 'w-1.5 bg-white/50'}`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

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
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full bg-background/10 hover:bg-background/20 text-background transition-colors z-10"
              aria-label="Cerrar"
            >
              <X size={22} />
            </button>

            {items.length > 1 && (
              <div className="absolute top-5 left-1/2 -translate-x-1/2 text-background/60 text-sm tabular-nums">
                {current + 1} / {items.length}
              </div>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className="relative rounded-xl overflow-hidden"
                style={{ width: 'min(90vw, 600px)', height: 'min(85vh, 600px)' }}
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={items[current].src}
                  alt={items[current].alt}
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              </motion.div>
            </AnimatePresence>

            {items.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); prev() }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-background/10 hover:bg-background/20 flex items-center justify-center text-background transition-colors"
                  aria-label="Anterior"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); next() }}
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
