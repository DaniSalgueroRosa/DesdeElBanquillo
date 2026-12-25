// Las dos competiciones. Colores tomados de la web oficial de LALIGA
// (Primera: #FF4B44, Segunda: #00D4D6, tinta: #00001B). Logos oficiales en public/ligas/.
export const COMPETICIONES = [
  {
    slug: 'laliga',
    nombre: 'LALIGA EA SPORTS',
    lema: 'La Primera División del fútbol español',
    logo: '/ligas/laliga-ea-sports.svg',
    color: '#ff4b44',
    plazas: 20,
    jornadas: 38,
  },
  {
    slug: 'hypermotion',
    nombre: 'LALIGA HYPERMOTION',
    lema: 'La Segunda División del fútbol español',
    logo: '/ligas/laliga-hypermotion.svg',
    color: '#00d4d6',
    plazas: 22,
    jornadas: 42,
  },
] as const;
export type CompeticionSlug = (typeof COMPETICIONES)[number]['slug'];
export const competicion = (slug: string) => COMPETICIONES.find((c) => c.slug === slug);
