// Ficha de Real Sporting (LALIGA HYPERMOTION). Modelo completo: sevilla.ts.
// Estado: pendiente → en-revision → completa. Lo que está comentado aún no se ha verificado; la página lo muestra como «pendiente».
import type { FichaClub } from './tipos';

const ficha: FichaClub = {
  estado: 'en-revision',
  // frase: { texto: '', fuente: '' },   // opcional y desactivada por ahora: todas las cabeceras muestran la línea de liga y temporada
  nombreOficial: 'Real Sporting de Gijón, S. A. D.',
  fundacion: '1905',
  ciudad: 'Gijón',
  estadio: {
    nombre: 'Estadio El Molinón', capacidad: 29371, inauguracion: '1908',
    foto: { base: 'fotos/sporting/estadio-panoramica', anchos: [1280, 1920, 2560], alt: 'Estadio Estadio El Molinón', foco: '50% 55%' },
  },
  presidente: 'Alejandro Irarragorri',
  directorDeportivo: 'Fabián Villaseñor',
  entrenador: { nombre: 'Nicolás Larcamón', nota: 'En el cargo desde el 1 de junio de 2026' },
  apodos: ['Sportinguistas', 'Rojiblancos', 'Gijoneses'],
  rival: 'oviedo',

  // plantilla: [], cedidos: [], notaPlantilla: '',   // pendiente: se rellenará con la API de datos
  palmares: [
    { id: 'liga', nombre: 'Liga nacional', competiciones: [
      { nombre: 'Segunda División', titulos: 5, temporadas: ['1943-44', '1950-51', '1956-57', '1969-70', '1976-77'], nota: 'Subcampeón en 1929-30, 1963-64, 1966-67 y 2014-15.' },
    ] },
    { id: 'copas', nombre: 'Copas nacionales', competiciones: [
      { nombre: 'Copa de la Liga de España de Segunda División B', titulos: 1, temporadas: ['1983'] },
    ] },
    { id: 'otros', nombre: 'Otros títulos oficiales', competiciones: [
      { nombre: 'Campeonato Regional de Asturias', titulos: 13, temporadas: ['1917', '1918', '1919', '1920', '1921', '1922', '1923', '1924', '1926', '1927', '1930', '1931', '1940'] },
      { nombre: 'Copa Stadium', titulos: 2, temporadas: ['1979', '1981'] },
    ] },
  ],

  notaClub: 'Datos institucionales, palmarés y goleadores tomados de Wikipedia (es), versión del 26 de octubre de 2026, y entrenador de la tabla de equipos de la competición 2026-27 (7 de diciembre de 2026). Pendientes de contrastar con la web oficial del club. La plantilla se publicará al conectar la fuente de datos.',
  equipaciones: [
    {
      tipo: 'local', temporada: '2026/27', fabricante: 'Siroko', nombreDiseno: 'El Club de nuestras vidas', colores: ['Rojo', 'Blanco', 'Dorado'],
      descripcion: 'Camiseta de rayas rojas y blancas con detalles dorados y amarillos en homenaje a la historia del club y a la Cruz de la Victoria, bajo el lema «El Club de nuestras vidas». Siroko, marca local de Gijón, sustituye a Puma y es también el patrocinador principal.',
      dibujo: { base: '#c8102e', patron: 'rayas-verticales', color2: '#ffffff', rayas: 6, remate: '#c9a227' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/team/Sporting%20Gijon' }],
      nota: 'Presentada el 4 de julio de 2026. Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
    {
      tipo: 'tercera', temporada: '2026/27', fabricante: 'Siroko', colores: ['Beige', 'Marrón'],
      descripcion: 'Camiseta beige claro con rayas verticales tono sobre tono y ribete marrón oscuro, con pantalón marrón oscuro y medias beige. Se inspira en el paisaje local y en el movimiento de aficionados La Mareona.',
      dibujo: { base: '#d9c9a3', remate: '#5a3a22' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/team/Sporting%20Gijon' }],
      nota: 'Presentada el 12 de agosto de 2026. Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
  ],
  actualizado: '2026-12-13',
  fuentes: [
    { nombre: 'Wikipedia (es): Derbi asturiano', url: 'https://es.wikipedia.org/wiki/Derbi_asturiano', usado: 'rival histórico (derbi entre los dos clubes)' },
    { nombre: 'Wikipedia (es): Real Sporting de Gijón', url: 'https://es.wikipedia.org/wiki/Real_Sporting_de_Gij%C3%B3n', usado: 'datos institucionales, presidente, director deportivo y palmarés (versión del 26 de octubre de 2026)' },
    { nombre: 'Wikipedia (es): Segunda División de España 2026-27', url: 'https://es.wikipedia.org/wiki/Segunda_Divisi%C3%B3n_de_Espa%C3%B1a_2026-27', usado: 'entrenador actual y cambios de entrenador de la temporada (versión del 7 de diciembre de 2026)' },
  ],
};

export default ficha;
