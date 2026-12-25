// Ficha de Granada CF (LALIGA HYPERMOTION). Modelo completo: sevilla.ts.
// Estado: pendiente → en-revision → completa. Lo que está comentado aún no se ha verificado; la página lo muestra como «pendiente».
import type { FichaClub } from './tipos';

const ficha: FichaClub = {
  estado: 'en-revision',
  // frase: { texto: '', fuente: '' },   // opcional y desactivada por ahora: todas las cabeceras muestran la línea de liga y temporada
  nombreOficial: 'Granada Club de Fútbol, S. A. D.',
  fundacion: '1931-04-06',
  ciudad: 'Granada',
  estadio: {
    nombre: 'Nuevo Estadio de Los Cármenes', capacidad: 22524, inauguracion: '1995-05-16',
    foto: { base: 'fotos/granada/estadio-panoramica', anchos: [1280, 1920, 2560], alt: 'Estadio Nuevo Estadio de Los Cármenes', foco: '50% 55%' },
  },
  presidente: 'Sophia Yang e Ignacio Beristain (copresidentes)',
  entrenador: { nombre: 'José Rojo «Pacheta»' },
  apodos: ['Granadinistas', 'Nazaríes', 'Rojiblancos', 'Filipinos'],

  // plantilla: [], cedidos: [], notaPlantilla: '',   // pendiente: se rellenará con la API de datos
  palmares: [
    { id: 'liga', nombre: 'Liga nacional', competiciones: [
      { nombre: 'Segunda División', titulos: 4, temporadas: ['1940-41', '1956-57', '1967-68', '2022-23'], nota: 'Subcampeón en 1965-66 y 2018-19.' },
      { nombre: 'Segunda División B', titulos: 3, temporadas: ['1982-83', '1999-00', '2009-10'], nota: 'Subcampeón en 1995-96.' },
      { nombre: 'Tercera División', titulos: 2, temporadas: ['2003-04', '2005-06'] },
    ] },
    { id: 'copas', nombre: 'Copas nacionales', competiciones: [
      { nombre: 'Copa de Campeón de Segunda B', titulos: 1, temporadas: ['2009-10'] },
    ] },
    { id: 'otros', nombre: 'Otros títulos oficiales', competiciones: [
      { nombre: 'Fase autonómica Copa Federación de Andalucía Oriental', titulos: 1, temporadas: ['2003-04'] },
    ] },
  ],

  notaClub: 'Datos institucionales, palmarés y goleadores tomados de Wikipedia (es), versión del 5 de diciembre de 2026, y entrenador de la tabla de equipos de la competición 2026-27 (7 de diciembre de 2026). Pendientes de contrastar con la web oficial del club. La plantilla se publicará al conectar la fuente de datos.',
  equipaciones: [
    {
      tipo: 'local', temporada: '2026/27', fabricante: 'Adidas', colores: ['Rojo', 'Blanco', 'Azul'],
      descripcion: 'Franjas horizontales rojas y blancas, más anchas que en temporadas recientes, con cuello polo azul real, las tres bandas y los detalles de marca en azul, pantalón azul y medias blancas.',
      dibujo: { base: '#c8102e', patron: 'rayas-horizontales', color2: '#ffffff', rayas: 5, remate: '#1a45c4' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/7637338626/granada-cf-26-27-home-kit-released.html' }],
      nota: 'Presentada el 29 de julio de 2026. Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
    {
      tipo: 'visitante', temporada: '2026/27', fabricante: 'Adidas', colores: ['Azul marino', 'Naranja'],
      descripcion: 'Base azul oscuro con un tenue dibujo tono sobre tono de camuflaje y acentos naranja vivo en el cuello en V y las bandas de los hombros.',
      dibujo: { base: '#14264f', remate: '#f07d1a' },
      fuentes: [{ nombre: 'Football Kit Archive', url: 'https://www.footballkitarchive.com/granada-cf-2026-27-away-kit-503560/' }],
      nota: 'Descripción de Football Kit Archive (ficha del 6 de agosto de 2026), que no indica si es oficial. Pendiente de contrastar con la web oficial del club.',
    },
    {
      tipo: 'tercera', temporada: '2026/27', fabricante: 'Adidas', colores: ['Blanco', 'Dorado', 'Granate'],
      descripcion: 'Camiseta blanca con trazos abstractos dorados a modo de pincelada y ribete granate en el cuello y los puños.',
      dibujo: { base: '#ffffff', remate: '#c9a227' },
      fuentes: [{ nombre: 'Football Kit Archive', url: 'https://www.footballkitarchive.com/granada-cf-2026-27-third-kit-503338/' }],
      nota: 'Descripción de Football Kit Archive; la ficha da dos fechas (29 de julio y 11 de agosto de 2026) y no indica si es oficial. Pendiente de contrastar con la web oficial del club.',
    },
  ],
  records: [
    { titulo: 'Jugador con más partidos', valor: '371 · Manuel Molina «Lina»', detalle: 'El que más veces ha vestido la camiseta del club, según Wikipedia.' },
    { titulo: 'Máximo goleador histórico', valor: '97 · Rafael Delgado «Rafa»', detalle: 'Más goles en la historia del club según Wikipedia; la fuente no precisa las competiciones.' },
    { titulo: 'Máximo goleador en Primera División', valor: '44 · Youssef El-Arabi', detalle: 'Máximo goleador del club en Primera según Wikipedia.' },
    { titulo: 'Mayor goleada a favor', valor: 'Granada 11-0 Xerez', detalle: 'Mayor goleada de la historia del club según Wikipedia; la fuente no indica la temporada.' },
    { titulo: 'Mayor goleada a favor en Primera', valor: 'Granada 8-0 Real Oviedo', detalle: 'Temporada 1941-42, según Wikipedia.' },
    { titulo: 'Mayor goleada en contra en Primera', valor: 'Real Madrid 9-1 Granada', detalle: 'Temporada 2014-15, según Wikipedia.' },
  ],
  actualizado: '2026-12-13',
  fuentes: [
    { nombre: 'Wikipedia (es): Granada Club de Fútbol', url: 'https://es.wikipedia.org/wiki/Granada_Club_de_F%C3%BAtbol', usado: 'datos institucionales, presidente, director deportivo y palmarés (versión del 5 de diciembre de 2026)' },
    { nombre: 'Wikipedia (es): Segunda División de España 2026-27', url: 'https://es.wikipedia.org/wiki/Segunda_Divisi%C3%B3n_de_Espa%C3%B1a_2026-27', usado: 'entrenador actual y cambios de entrenador de la temporada (versión del 7 de diciembre de 2026)' },
  ],
};

export default ficha;
