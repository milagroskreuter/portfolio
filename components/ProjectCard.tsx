'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

interface ProjectCardProps {
  title: string
  rubro: string
  metrica: string
  heroImage: string
  href: string
  index: number
}

export function ProjectCard({ title, rubro, metrica, heroImage, href, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, ease: 'easeOut', delay: index * 0.1 }}
    >
      <Link href={href} className="group block rounded-2xl overflow-hidden bg-surface border border-border hover:border-accent/30 transition-all duration-300">
        <div className="relative aspect-[4/5] overflow-hidden bg-border">
          <Image
            src={heroImage}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
        <div className="p-6">
          <span className="text-xs text-muted uppercase tracking-wider font-medium">{rubro}</span>
          <h3
            className="text-xl text-foreground mt-2 mb-3"
            style={{ fontFamily: 'var(--font-fraunces-var), serif' }}
          >
            {title}
          </h3>
          <p className="text-sm font-semibold text-accent mb-4">{metrica}</p>
          <span className="inline-flex items-center gap-1.5 text-sm text-foreground font-medium group-hover:text-accent transition-colors">
            Ver caso
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </span>
        </div>
      </Link>
    </motion.div>
  )
}
