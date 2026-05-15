'use client'

import { motion } from 'framer-motion'
import {
  SiCanva, SiFigma, SiAnthropic, SiOpenai,
  SiGooglegemini, SiInstagram, SiTiktok, SiYoutube,
} from 'react-icons/si'

const tools = [
  {
    name: 'CapCut',
    bg: '#000000',
    icon: (
      <svg viewBox="0 0 24 24" fill="white" width="32" height="32">
        <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm-1.5 14.5v-9l7 4.5-7 4.5z"/>
      </svg>
    ),
  },
  {
    name: 'Premiere',
    bg: '#9999FF',
    icon: (
      <svg viewBox="0 0 24 24" fill="white" width="32" height="32">
        <text x="3" y="17" fontSize="13" fontWeight="bold" fontFamily="serif">Pr</text>
      </svg>
    ),
  },
  { name: 'Canva',      bg: '#00C4CC', icon: <SiCanva size={32} color="white" /> },
  { name: 'Photoshop',  bg: '#31A8FF', icon: (
      <svg viewBox="0 0 24 24" fill="white" width="32" height="32">
        <text x="2" y="17" fontSize="13" fontWeight="bold" fontFamily="serif">Ps</text>
      </svg>
    ),
  },
  { name: 'Figma',      bg: '#F24E1E', icon: <SiFigma size={32} color="white" /> },
  { name: 'Claude',     bg: '#D97706', icon: <SiAnthropic size={32} color="white" /> },
  { name: 'Gemini',     bg: '#4285F4', icon: <SiGooglegemini size={32} color="white" /> },
  { name: 'ChatGPT',    bg: '#10A37F', icon: <SiOpenai size={32} color="white" /> },
  { name: 'Instagram',  bg: '#E1306C', icon: <SiInstagram size={32} color="white" /> },
  { name: 'TikTok',     bg: '#010101', icon: <SiTiktok size={32} color="white" /> },
  { name: 'YouTube',    bg: '#FF0000', icon: <SiYoutube size={32} color="white" /> },
]

export function Stack() {
  return (
    <section id="stack" className="py-16 lg:py-20">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-12"
        >
          <h2
            className="text-4xl lg:text-5xl text-foreground"
            style={{ fontFamily: 'var(--font-fraunces-var), serif' }}
          >
            Mi stack
          </h2>
          <p className="text-muted mt-4 text-base">Herramientas que uso todos los días.</p>
          <div className="w-12 h-0.5 bg-accent mt-4" />
        </motion.div>

        <div className="grid gap-6" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))' }}>
          {tools.map((tool, i) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, ease: 'easeOut', delay: i * 0.04 }}
              whileHover={{ scale: 1.1, y: -4 }}
              className="flex flex-col items-center gap-2 cursor-default"
            >
              <div
                className="w-full aspect-square rounded-2xl flex items-center justify-center shadow-sm"
                style={{ backgroundColor: tool.bg }}
              >
                {tool.icon}
              </div>
              <span className="text-xs text-muted text-center leading-tight">
                {tool.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
