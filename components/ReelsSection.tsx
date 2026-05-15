'use client'

import { useRef, useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react'

interface Reel {
  src: string
  poster: string
  title: string
  project: string
}

const reels: Reel[] = [
  { src: '/videos/gengar-home-1.mp4', poster: '/images/gengar-home/poster-1.jpg', title: 'Reel 1', project: 'Gengar Home' },
  { src: '/videos/gengar-home-2.mp4', poster: '/images/gengar-home/poster-2.jpg', title: 'Reel 2', project: 'Gengar Home' },
  { src: '/videos/miko-studio-1.mp4', poster: '/images/miko-studio/poster-1.jpg', title: 'Reel 1', project: 'Miko Studio' },
  { src: '/videos/miko-studio-2.mp4', poster: '/images/miko-studio/poster-2.jpg', title: 'Reel 2', project: 'Miko Studio' },
  { src: '/videos/la-rumbera-1.mp4', poster: '/images/la-rumbera/foto-show-3.webp', title: 'Reel', project: 'La Rumbera' },
]

export function ReelsSection() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canLeft, setCanLeft] = useState(false)
  const [canRight, setCanRight] = useState(true)
  const [active, setActive] = useState<Reel | null>(null)

  const updateArrows = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    setCanLeft(el.scrollLeft > 4)
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }, [])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    updateArrows()
    el.addEventListener('scroll', updateArrows, { passive: true })
    return () => el.removeEventListener('scroll', updateArrows)
  }, [updateArrows])

  const scroll = (dir: 'left' | 'right') =>
    scrollRef.current?.scrollBy({ left: dir === 'left' ? -320 : 320, behavior: 'smooth' })

  useEffect(() => {
    if (!active) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setActive(null) }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [active])

  return (
    <section id="reels" className="py-16 lg:py-20 bg-background">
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
            Reels
          </h2>
          <p className="text-muted mt-3 text-sm">Contenido en video que produje y edité.</p>
          <div className="w-12 h-0.5 bg-accent mt-4" />
        </motion.div>

        <div className="relative">
          {/* Scroll container */}
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto pb-2"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {reels.map((reel, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="flex-1 min-w-36 cursor-pointer group"
                onClick={() => setActive(reel)}
              >
                <div className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden bg-surface">
                  {reel.poster && (
                    <Image
                      src={reel.poster}
                      alt={reel.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      sizes="176px"
                    />
                  )}
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200">
                      <Play size={18} className="text-foreground ml-0.5" fill="currentColor" />
                    </div>
                  </div>
                </div>
                <div className="mt-2.5 px-0.5">
                  <p className="text-xs font-medium text-accent">{reel.project}</p>
                  <p className="text-sm text-foreground">{reel.title}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Arrows */}
          {canLeft && (
            <button
              onClick={() => scroll('left')}
              className="absolute -left-5 top-[45%] -translate-y-1/2 w-10 h-10 rounded-full bg-background border border-border shadow-md flex items-center justify-center text-foreground hover:bg-surface transition-colors z-10"
              aria-label="Anterior"
            >
              <ChevronLeft size={18} />
            </button>
          )}
          {canRight && (
            <button
              onClick={() => scroll('right')}
              className="absolute -right-5 top-[45%] -translate-y-1/2 w-10 h-10 rounded-full bg-background border border-border shadow-md flex items-center justify-center text-foreground hover:bg-surface transition-colors z-10"
              aria-label="Siguiente"
            >
              <ChevronRight size={18} />
            </button>
          )}
        </div>
      </div>

      {/* Video lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/95 backdrop-blur-sm p-4"
            onClick={() => setActive(null)}
          >
            <button
              onClick={() => setActive(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-background/10 hover:bg-background/20 text-background transition-colors"
              aria-label="Cerrar"
            >
              <X size={22} />
            </button>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              <video
                key={active.src}
                src={active.src}
                poster={active.poster}
                controls
                autoPlay
                playsInline
                className="rounded-2xl"
                style={{ maxHeight: '85vh', maxWidth: 'min(420px, 90vw)' }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
