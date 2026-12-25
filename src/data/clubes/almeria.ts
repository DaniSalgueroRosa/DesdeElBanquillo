// Ficha de UD Almería (LALIGA HYPERMOTION). Modelo completo: sevilla.ts.
// Estado: pendiente → en-revision → completa. Lo que está comentado aún no se ha verificado; la página lo muestra como «pendiente».
import type { FichaClub } from './tipos';

const ficha: FichaClub = {
  estado: 'en-revision',
  // frase: { texto: '', fuente: '' },   // opcional y desactivada por ahora: todas las cabeceras muestran la línea de liga y temporada
  nombreOficial: 'Unión Deportiva Almería, S. A. D.',
  fundacion: '1989-07-26',
  ciudad: 'Almería',
  estadio: {
    nombre: 'U. D. Almería Stadium', capacidad: 18331, inauguracion: '2004-07-31',
    foto: { base: 'fotos/almeria/estadio-panoramica', anchos: [1280, 1920, 2560], alt: 'Estadio U. D. Almería Stadium', foco: '50% 55%' },
  },
  presidente: 'Mohamed Al-Khereiji',
  entrenador: { nombre: 'Xavi García Pimienta', nota: 'En el cargo desde el 1 de julio de 2026' },
  apodos: ['Almería', 'Indálicos', 'Almeriensistas', 'Unionistas', 'Hijos del desierto'],

  // plantilla: [], cedidos: [], notaPlantilla: '',   // pendiente: se rellenará con la API de datos
  palmares: [
    { id: 'liga', nombre: 'Liga nacional', competiciones: [
      { nombre: 'Segunda División', titulos: 1, temporadas: ['2021-22'], nota: 'Subcampeón en 2006-07.' },
    ] },
    { id: 'otros', nombre: 'Otros títulos oficiales', competiciones: [
      { nombre: 'Regional Preferente de Andalucía', titulos: 1, temporadas: ['1989-90'], nota: 'Subcampeón en 1991-92.' },
    ] },
  ],
  notaGoleadores: 'Goles con el primer equipo según el anexo de Wikipedia (es) «Unión Deportiva Almería», versión del 3 de diciembre de 2026; el criterio de competiciones lo fija la propia fuente. Las cifras de jugadores aún en activo pueden haber cambiado. Pendiente de contrastar con la web oficial del club.',
  goleadores: [
    { nombre: 'Raúl Sánchez', nacionalidad: 'ESP', temporadas: '', goles: 57 },
    { nombre: 'Leonardo Ulloa', nacionalidad: 'ARG', temporadas: '', goles: 48 },
    { nombre: 'José Ortiz', nacionalidad: 'ESP', temporadas: '', goles: 47 },
    { nombre: 'Fernando Soriano', nacionalidad: 'ESP', temporadas: '', goles: 46 },
    { nombre: 'Francisco Rodríguez', nacionalidad: 'ESP', temporadas: '', goles: 45 },
    { nombre: 'Kalu Uche', nacionalidad: '', temporadas: '', goles: 45 },
    { nombre: 'Umar Sadiq', nacionalidad: '', temporadas: '', goles: 42 },
    { nombre: 'Luis Suárez', nacionalidad: 'COL', temporadas: '', goles: 41 },
    { nombre: 'Paco Luna', nacionalidad: 'ESP', temporadas: '', goles: 39 },
    { nombre: 'Sousa', nacionalidad: 'ESP', temporadas: '', goles: 34 },
    { nombre: 'Albert Crusat', nacionalidad: 'ESP', temporadas: '', goles: 34 },
    { nombre: 'Enrique González', nacionalidad: 'ESP', temporadas: '', goles: 33 },
    { nombre: 'Álvaro Negredo', nacionalidad: 'ESP', temporadas: '', goles: 32 },
    { nombre: 'Charles Dias', nacionalidad: 'BRA', temporadas: '', goles: 32 },
    { nombre: 'Pablo Piatti', nacionalidad: 'ARG', temporadas: '', goles: 23 },
  ],
  records: [
    { titulo: 'Máximo goleador histórico', valor: 'Raúl Sánchez', detalle: '57 goles con el club (según el anexo de Wikipedia).' },
  ],

  notaClub: 'Datos institucionales, palmarés y goleadores tomados de Wikipedia (es), versión del 3 de diciembre de 2026, y entrenador de la tabla de equipos de la competición 2026-27 (7 de diciembre de 2026). Pendientes de contrastar con la web oficial del club. La plantilla se publicará al conectar la fuente de datos. Directiva y cuerpo técnico: datos de la web oficial del club (13 de diciembre de 2026); la lista oficial puede no incluir a todo el personal.',
  equipaciones: [
    {
      tipo: 'local', temporada: '2026/27', fabricante: 'Macron', colores: ['Rojo', 'Blanco'],
      descripcion: 'Mantiene las rayas verticales rojiblancas del club, reinterpretadas con un gráfico sublimado irregular que imita pinceladas pintadas a mano, inspirado en las pinturas rupestres de la Cueva de los Letreros, donde se descubrió el Indalo. El símbolo del Indalo se repite por el pecho, las mangas y la espalda; pantalón rojo con ribete blanco y medias blancas.',
      dibujo: { base: '#c8102e', patron: 'rayas-verticales', color2: '#ffffff', rayas: 6, remate: '#ffffff' },
      fuentes: [{ nombre: 'Macron', url: 'https://about.macron.com/en/news/kit-launches/ud-almeria-new-home-kit-2026-27/' }, { nombre: 'UD Almería: el Indalo, protagonista de la primera equipación', url: 'https://www.udalmeriasad.com/en/news/el-indalo-protagonista-de-primera-equipacion-de-la-2627' }],
      nota: 'Presentada el 23 de julio de 2026.',
    },
    {
      tipo: 'visitante', temporada: '2026/27', fabricante: 'Macron', colores: ['Blanco roto', 'Verde'],
      descripcion: 'Camiseta blanco roto con un dibujo geométrico en diagonal, cuello y puños verde oscuro, ribete verde en los laterales y el símbolo del Indalo. Según Footy Headlines, se inspira en la paleta de colores de la Alcazaba.',
      dibujo: { base: '#efe9d9', remate: '#12843a' },
      fuentes: [{ nombre: 'Macron', url: 'https://about.macron.com/en/news/kit-launches/ud-almeria-new-away-kit-2026-27/' }, { nombre: 'Footy Headlines: Almería 26-27 Away Kit Released', url: 'https://www.footyheadlines.com/3134960535/almeria-26-27-away-kit-released.html' }, { nombre: 'Football Kit Archive: UD Almería 2026-27 visitante', url: 'https://www.footballkitarchive.com/ud-almeria-2026-27-away-kit-504739/' }],
      nota: 'Presentada el 6 de agosto de 2026. Los colores y el dibujo proceden de la ficha de Football Kit Archive; la presentación oficial es de Macron (6 de agosto de 2026).',
    },
    {
      tipo: 'tercera', temporada: '2026/27', fabricante: 'Macron', colores: ['Morado claro', 'Blanco', 'Negro'],
      descripcion: 'Base morado claro con un sutil gráfico blanco de efecto mármol y ribete negro en el cuello y los puños. Escudo monocromo recoloreado y patrocinadores en negro; en el interior del cuello lleva una cinta con «UD ALMERIA» en blanco sobre rojo.',
      dibujo: { base: '#b69ad6', remate: '#ffffff' },
      fuentes: [{ nombre: 'Macron', url: 'https://about.macron.com/en/news/kit-launches/ud-almeria-unveil-third-kit-2026-27/' }, { nombre: 'Football Kit Archive: UD Almería 2026-27 tercera', url: 'https://www.footballkitarchive.com/ud-almeria-2026-27-third-kit-500093/' }],
      nota: 'Presentada el 26 de julio de 2026. Los colores proceden de la ficha de Football Kit Archive; la presentación oficial es de Macron y Footy Headlines (26 de julio de 2026).',
    },
  ],
  directiva: [
    { nombre: 'Mohamed El Assy', cargo: 'Director general (CEO)' },
  ],
  actualizado: '2026-12-13',
  fuentes: [
    { nombre: 'Wikipedia (es): Unión Deportiva Almería', url: 'https://es.wikipedia.org/wiki/Uni%C3%B3n_Deportiva_Almer%C3%ADa', usado: 'datos institucionales, presidente, director deportivo y palmarés (versión del 3 de diciembre de 2026)' },
    { nombre: 'Wikipedia (es): Segunda División de España 2026-27', url: 'https://es.wikipedia.org/wiki/Segunda_Divisi%C3%B3n_de_Espa%C3%B1a_2026-27', usado: 'entrenador actual y cambios de entrenador de la temporada (versión del 7 de diciembre de 2026)' },
    { nombre: 'Web oficial de la UD Almería: Organigrama', url: 'https://www.udalmeriasad.com/organigrama', usado: 'dirección general (13 de diciembre de 2026)' },
  ],
};

export default ficha;
