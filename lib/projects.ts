export interface Resultado {
  numero: string
  descripcion: string
}

export interface Pieza {
  src: string
  alt: string
  type?: 'image' | 'video'
  poster?: string
}

export interface CaseStudyData {
  slug: string
  title: string
  rubro: string
  metrica: string
  heroImage: string
  heroVideo?: string
  href: string
  cliente: string
  rol: string
  periodo: string
  plataformas: string[]
  contexto: string
  estrategia: string
  piezas: Pieza[]
  carouselGroups?: Pieza[][]
  resultados: Resultado[]
  nextProject?: { title: string; href: string }
}

export const projects: CaseStudyData[] = [
  {
    slug: 'v-lion',
    title: 'V-Lion Automotores',
    rubro: 'Automotor',
    metrica: '+8K seguidores en 3 meses',
    heroImage: '/images/v-lion/hero.png',
    href: '/proyectos/v-lion',
    cliente: 'V-Lion Automotores',
    rol: 'Content Creator y Social Media Manager',
    periodo: 'Enero 2025 – Julio 2025',
    plataformas: ['Instagram', 'TikTok'],
    contexto:
      'V-Lion es una concesionaria de autos que, como muchas marcas del rubro automotor, tenía un problema de frialdad comunicacional. Las redes mostraban autos, precios y promociones, pero no había una marca con personalidad detrás. Me sumé al proyecto para construir una identidad digital que humanizara el negocio y atrajera a un público más joven sin perder seriedad comercial.',
    estrategia:
      'Propusimos crear un personaje: León, una mascota generada con inteligencia artificial que se transformó en la cara visible de la marca en redes. León protagoniza piezas, reels y carruseles, y le da un tono cercano a una marca que vende un producto caro y a veces intimidante. Esta decisión nos permitió diferenciarnos del resto de las concesionarias de la zona, que comunicaban todas igual. En paralelo trabajé estrategia de contenido, calendario editorial, edición de video en CapCut y diseño de piezas en Canva y Photoshop.',
    piezas: [
      { src: '/images/v-lion/hero.png', alt: 'Portada V-Lion' },
      { src: '/images/v-lion/pieza-1.png', alt: 'Pieza del feed V-Lion' },
      { src: '/images/v-lion/pieza-2.jpg', alt: 'Mascota León - identidad de marca' },
      { src: '/images/v-lion/pieza-3.png', alt: 'Carrusel V-Lion' },
      { src: '/images/v-lion/pieza-4.jpg', alt: 'Tendencia 1' },
      { src: '/images/v-lion/pieza-5.png', alt: 'Tendencia 2' },
      { src: '/images/v-lion/pieza-6.png', alt: 'Tendencia 3' },
    ],
    resultados: [
      { numero: '+8.000', descripcion: 'Nuevos seguidores en Instagram en 3 meses (de 20K a 28K)' },
      { numero: '1er', descripcion: 'Concesionaria de la zona con mascota IA propia como identidad de marca' },
      { numero: '↑', descripcion: 'Identidad de marca diferencial en un rubro saturado de comunicación genérica' },
    ],
    nextProject: { title: 'Secretaría de Juventud', href: '/proyectos/almirante-brown' },
  },
  {
    slug: 'almirante-brown',
    title: 'Secretaría de Juventud, Almirante Brown',
    rubro: 'Sector público',
    metrica: 'Rediseño de identidad visual',
    heroImage: '/images/almirante-brown/hero.png',
    href: '/proyectos/almirante-brown',
    cliente: 'Secretaría de Juventud, Municipalidad de Almirante Brown',
    rol: 'Diseño de identidad visual y consultoría creativa',
    periodo: 'Diciembre 2024',
    plataformas: ['Instagram', 'Sistema gráfico integral'],
    contexto:
      'La Secretaría de Juventud de la Municipalidad de Almirante Brown necesitaba renovar su imagen digital. La comunicación pública tiene un desafío muy concreto: tiene que sentirse cercana y joven para conectar con la audiencia objetivo, pero al mismo tiempo mantener la formalidad y seriedad que exige una institución estatal. La identidad anterior se sentía rígida y poco atractiva para el público joven.',
    estrategia:
      'Trabajé un rebranding visual completo del feed de Instagram. Definí una nueva paleta, un sistema tipográfico, plantillas para distintos tipos de comunicación (efemérides, programas, eventos, comunicados) y un tono visual que equilibra lo institucional con lo juvenil. Entregué el sistema completo y el equipo de la Secretaría lo implementó internamente. El trabajo fue de consultoría y diseño, no de gestión continua de redes.',
    piezas: [
      { src: '/images/almirante-brown/hero.png', alt: 'Portada Secretaría de Juventud' },
      { src: '/images/almirante-brown/post-1.png', alt: 'Flyer Taller Mi Primer CV' },
      { src: '/images/almirante-brown/post-2.png', alt: 'Flyer Mi Barrio Mi Crew - Competencia de Freestyle' },
      { src: '/images/almirante-brown/post-3.png', alt: 'Flyer Festival de la Juventud' },
      { src: '/images/almirante-brown/post-4.png', alt: 'Post Primeras Olimpiadas de Matemática en Alte. Brown' },
      { src: '/images/almirante-brown/post-5.png', alt: 'Flyer Expo Videojuegos y Arte Digital' },
    ],
    resultados: [
      { numero: '1', descripcion: 'Sistema visual completo entregado y adoptado por el equipo interno' },
      { numero: '✓', descripcion: 'Equilibrio logrado entre institucionalidad y cercanía juvenil' },
      { numero: '✓', descripcion: 'Experiencia en sector público con manejo de stakeholders complejos' },
    ],
    nextProject: { title: 'Gengar Home', href: '/proyectos/gengar-home' },
  },
  {
    slug: 'gengar-home',
    title: 'Gengar Home',
    rubro: 'E-commerce',
    metrica: '+1M ARS en ventas el primer mes',
    heroImage: '/images/gengar-home/hero.png',
    href: '/proyectos/gengar-home',
    cliente: 'Gengar Home',
    rol: 'Content Creator, cara visible de la marca, Community Manager',
    periodo: 'Agosto 2025 – Febrero 2026',
    plataformas: ['Instagram', 'TikTok'],
    contexto:
      'Gengar Home arrancó desde cero en un nicho que parece chico pero tiene una comunidad muy apasionada: coleccionistas de anime y cartas Pokémon en Argentina. El desafío era doble: construir presencia digital desde literalmente cero seguidores, y convertir ese seguimiento en ventas reales en un rubro donde la confianza es todo.',
    estrategia:
      'Apliqué una estrategia de contenido reactivo a tendencias del nicho, mezclando carruseles educativos sobre coleccionismo con reels donde apareció yo misma como cara visible de la marca. Esto fue clave porque humanizó un e-commerce que de otra manera sería solo un catálogo. Construí comunidad respondiendo cada DM y comentario, generando conversación constante. El contenido UGC propio demostró ser lo que más enganchaba.',
    piezas: [
      { src: '/videos/gengar-home-1.mp4', alt: 'Reel Gengar Home', type: 'video', poster: '/images/gengar-home/poster-1.jpg' },
      { src: '/videos/gengar-home-2.mp4', alt: 'Reel Gengar Home 2', type: 'video', poster: '/images/gengar-home/poster-2.jpg' },
      { src: '/images/gengar-home/single-1.png', alt: 'Gengar Home - post' },
      { src: '/images/gengar-home/single-2.png', alt: 'Gengar Home - post 2' },
      { src: '/images/gengar-home/single-s1.jpg', alt: 'Gengar Home - single 1' },
      { src: '/images/gengar-home/single-s2.jpg', alt: 'Gengar Home - single 2' },
    ],
    carouselGroups: [
      [
        { src: '/images/gengar-home/c1-1.png', alt: 'Carrusel 1 - slide 1' },
        { src: '/images/gengar-home/c1-2.png', alt: 'Carrusel 1 - slide 2' },
        { src: '/images/gengar-home/c1-3.png', alt: 'Carrusel 1 - slide 3' },
        { src: '/images/gengar-home/c1-4.png', alt: 'Carrusel 1 - slide 4' },
        { src: '/images/gengar-home/c1-5.png', alt: 'Carrusel 1 - slide 5' },
        { src: '/images/gengar-home/c1-6.png', alt: 'Carrusel 1 - slide 6' },
        { src: '/images/gengar-home/c1-7.png', alt: 'Carrusel 1 - slide 7' },
      ],
      [
        { src: '/images/gengar-home/c2-1.png', alt: 'Carrusel 2 - slide 1' },
        { src: '/images/gengar-home/c2-2.png', alt: 'Carrusel 2 - slide 2' },
        { src: '/images/gengar-home/c2-3.png', alt: 'Carrusel 2 - slide 3' },
        { src: '/images/gengar-home/c2-4.png', alt: 'Carrusel 2 - slide 4' },
        { src: '/images/gengar-home/c2-5.png', alt: 'Carrusel 2 - slide 5' },
        { src: '/images/gengar-home/c2-6.png', alt: 'Carrusel 2 - slide 6' },
        { src: '/images/gengar-home/c2-7.png', alt: 'Carrusel 2 - slide 7' },
      ],
      [
        { src: '/images/gengar-home/c3-1.png', alt: 'Carrusel 3 - slide 1' },
        { src: '/images/gengar-home/c3-2.png', alt: 'Carrusel 3 - slide 2' },
        { src: '/images/gengar-home/c3-3.png', alt: 'Carrusel 3 - slide 3' },
        { src: '/images/gengar-home/c3-4.png', alt: 'Carrusel 3 - slide 4' },
        { src: '/images/gengar-home/c3-5.png', alt: 'Carrusel 3 - slide 5' },
      ],
    ],
    resultados: [
      { numero: '+$1M', descripcion: 'ARS en ventas generadas durante el primer mes de operación' },
      { numero: '700', descripcion: 'Seguidores conseguidos desde cero en el primer mes' },
      { numero: '↑', descripcion: 'Comunidad activa con altas tasas de respuesta y engagement' },
    ],
    nextProject: { title: 'La Rumbera', href: '/proyectos/la-rumbera' },
  },
  {
    slug: 'la-rumbera',
    title: 'La Rumbera',
    rubro: 'Música',
    metrica: 'De 3K a 7.5K seguidores en 2 meses',
    heroImage: '/images/la-rumbera/foto-show-3.webp',
    href: '/proyectos/la-rumbera',
    cliente: 'La Rumbera (banda de música)',
    rol: 'Content Creator, fotógrafa en vivo, editora audiovisual',
    periodo: 'Enero 2025 – Julio 2025',
    plataformas: ['Instagram', 'YouTube'],
    contexto:
      'La Rumbera es una banda de música que necesitaba crecer su presencia digital para acompañar el crecimiento de la propuesta artística en vivo. El desafío del contenido musical es que tenés que capturar algo que sucede en tiempo real —la energía de un show, el momento exacto de una canción— y convertirlo en piezas que funcionen en redes donde la atención dura segundos.',
    estrategia:
      'Combiné tres roles que normalmente están separados: fotógrafa en vivo durante shows, editora de videos musicales para Reels y YouTube, y estratega de contenido para Instagram. La clave estuvo en la edición rítmica de los videos musicales (cortar al beat, sincronizar transiciones con la música) y en capturar fotos que transmitieran la energía del momento sin posar.',
    piezas: [
      { src: '/videos/la-rumbera-1.mp4', alt: 'Video musical La Rumbera', type: 'video', poster: '/images/la-rumbera/foto-show-3.webp' },
      { src: '/images/la-rumbera/foto-show-1.webp', alt: 'Fotografía en vivo durante show' },
      { src: '/images/la-rumbera/foto-show-2.webp', alt: 'Fotografía en vivo - detalle' },
      { src: '/images/la-rumbera/foto-show-3.webp', alt: 'Fotografía en vivo - show 3' },
      { src: '/images/la-rumbera/foto-show-4.webp', alt: 'Fotografía en vivo - show 4' },
    ],
    resultados: [
      { numero: '3K→7.5K', descripcion: 'Seguidores en Instagram en solo 2 meses' },
      { numero: '↑', descripcion: 'Canal de YouTube activo con contenido musical editado' },
      { numero: '↑', descripcion: 'Fotografía en vivo capturando la energía de los shows' },
    ],
    nextProject: { title: 'Gol Gana', href: '/proyectos/gol-gana' },
  },
  {
    slug: 'gol-gana',
    title: 'Gol Gana',
    rubro: 'Indumentaria deportiva',
    metrica: 'Construcción de marca desde cero',
    heroImage: '/images/gol-gana/hero.png',
    href: '/proyectos/gol-gana',
    cliente: 'Gol Gana (proyecto propio)',
    rol: 'Fundadora, Content Creator, Community Manager',
    periodo: 'Julio 2023 – Diciembre 2024',
    plataformas: ['Instagram'],
    contexto:
      'Gol Gana fue mi primer emprendimiento propio: una marca de venta de camisetas de fútbol. Como proyecto fundado por mí, manejé absolutamente todo: producto, marca, contenido, comunidad y ventas. Es donde aprendí en la práctica que construir una marca desde cero requiere tanta consistencia visual como narrativa.',
    estrategia:
      'Construí la identidad de marca completa, definí la voz, armé el calendario de contenido y produje todas las piezas. Al ser un proyecto propio tuve libertad total para experimentar con formatos, lo que me permitió probar qué funcionaba en un nicho con mucha competencia (indumentaria deportiva).',
    piezas: [
      { src: '/images/gol-gana/hero.png', alt: 'Portada Gol Gana' },
      { src: '/images/gol-gana/pieza-1.png', alt: 'Pieza visual del feed' },
      { src: '/images/gol-gana/pieza-2.png', alt: 'Efemérides' },
      { src: '/images/gol-gana/pieza-3.png', alt: 'Historia de la marca' },
      { src: '/images/gol-gana/pieza-4.png', alt: 'Historia 2' },
      { src: '/images/gol-gana/pieza-5.png', alt: 'Historia 3' },
      { src: '/images/gol-gana/pieza-6.png', alt: 'Tendencia' },
    ],
    resultados: [
      { numero: '1', descripcion: 'Marca construida desde cero con identidad visual propia' },
      { numero: '↑', descripcion: 'Aprendizaje integral sobre branding, contenido y ventas en redes' },
      { numero: '↑', descripcion: 'Experiencia como emprendedora manejando un negocio completo' },
    ],
    nextProject: { title: 'V-Lion Automotores', href: '/proyectos/v-lion' },
  },
]

export function getProject(slug: string): CaseStudyData | undefined {
  return projects.find((p) => p.slug === slug)
}
