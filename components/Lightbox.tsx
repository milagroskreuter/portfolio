'use client'

import { useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import type { Pieza } from '@/lib/projects'

interface LightboxProps {
  items: Pieza[]
  index: number
  onClose: () => void
  onNavigate: (index: number) => void
}

export function Lightbox({ items, index, onClose, onNavigate }: LightboxProps) {
  const prev = useCallback(() => onNavigate((index - 1 + items.length) % items.length), [index, items.length, onNavigate])
  const next = useCallback(() => onNavigate((index + 1) % items.length), [index, items.length, onNavigate])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose, prev, next])

  const item = items[index]

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/90 backdrop-blur-sm p-4"
        onClick={onClose}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-background/10 hover:bg-background/20 text-background transition-colors z-10"
          aria-label="Cerrar"
        >
          <X size={22} />
        </button>

        {items.length > 1 && (
          <div className="absolute top-5 left-1/2 -translate-x-1/2 text-background/60 text-sm tabular-nums z-10">
            {index + 1} / {items.length}
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="relative flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {item.type === 'video' ? (
              <video
                key={item.src}
                src={item.src}
                poster={item.poster}
                controls
                autoPlay
                className="rounded-xl max-h-[85vh]"
                style={{ maxWidth: '420px', width: '100%' }}
              />
            ) : (
              <div className="relative rounded-xl overflow-hidden" style={{ width: 'min(90vw, 800px)', height: 'min(85vh, 800px)' }}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              </div>
            )}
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
    </AnimatePresence>
  )
}
