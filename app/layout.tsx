import type { Metadata } from 'next'
import { Fraunces, Inter } from 'next/font/google'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces-var',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter-var',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Milagros Kreuter - Content Creator & Social Media',
  description:
    'Content Creator y Social Media Manager. Creo contenido que conecta marcas con su audiencia. Estrategia, video, diseño y comunidad.',
  openGraph: {
    title: 'Milagros Kreuter - Content Creator',
    description: 'Portfolio de content creation y social media management.',
    images: ['/images/hero.png'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="bg-background text-foreground antialiased">{children}</body>
    </html>
  )
}
