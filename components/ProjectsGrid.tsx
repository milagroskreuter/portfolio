'use client'

import { motion } from 'framer-motion'
import { projects } from '@/lib/projects'
import { ProjectCard } from './ProjectCard'

export function ProjectsGrid() {
  return (
    <section id="proyectos" className="py-16 lg:py-20">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-14"
        >
          <h2
            className="text-4xl lg:text-5xl text-foreground"
            style={{ fontFamily: 'var(--font-fraunces-var), serif' }}
          >
            Proyectos
          </h2>
          <p className="text-muted mt-4 text-base">
            Cinco proyectos, cinco rubros, una manera de trabajar.
          </p>
          <div className="w-12 h-0.5 bg-accent mt-4" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
          {projects.map((project, i) => (
            <div
              key={project.slug}
              className={i < 2
                ? 'col-span-2 md:col-span-3'
                : 'col-span-2 md:col-span-2'
              }
            >
              <ProjectCard
                title={project.title}
                rubro={project.rubro}
                metrica={project.metrica}
                heroImage={project.heroImage}
                href={project.href}
                index={i}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
