// Ficha de Córdoba CF (LALIGA HYPERMOTION). Modelo completo: sevilla.ts.
// Estado: pendiente → en-revision → completa. Lo que está comentado aún no se ha verificado; la página lo muestra como «pendiente».
import type { FichaClub } from './tipos';

const ficha: FichaClub = {
  estado: 'en-revision',
  // frase: { texto: '', fuente: '' },   // opcional y desactivada por ahora: todas las cabeceras muestran la línea de liga y temporada
  nombreOficial: 'Córdoba Club de Fútbol S.A.D.',
  fundacion: '1954',
  ciudad: 'Córdoba',
  estadio: {
    nombre: 'Nuevo Arcángel', capacidad: 21650, inauguracion: '1993-11-07',
    foto: { base: 'fotos/cordoba/estadio-panoramica', anchos: [1280, 1920, 2560], alt: 'Estadio Nuevo Arcángel', foco: '50% 55%' },
  },
  presidente: 'Abdulla Al-Zain',
  directorDeportivo: 'Juan Gutiérrez Moreno',
  entrenador: { nombre: 'Iván Ania' },
  apodos: ['Cordobesistas', 'Blanquiverdes y "Califas"'],
  colores: 'Blanco y Verde',

  // plantilla: [], cedidos: [], notaPlantilla: '',   // pendiente: se rellenará con la API de datos
  palmares: [
    { id: 'liga', nombre: 'Liga nacional', competiciones: [
      { nombre: 'Segunda División', titulos: 1, temporadas: ['1961-62'], nota: 'Subcampeón en 1959-60.' },
      { nombre: 'Segunda División B', titulos: 2, temporadas: ['1994-95', '1996-97'], nota: 'Subcampeón en 1980-81.' },
      { nombre: 'Segunda División RFEF', titulos: 1, temporadas: ['2021-22'] },
      { nombre: 'Tercera División', titulos: 1, temporadas: ['1955-56'], nota: 'Subcampeón en 1984-85.' },
    ] },
    { id: 'copas', nombre: 'Copas nacionales', competiciones: [
      { nombre: 'Copa Real Federación Española de Fútbol', titulos: 1, temporadas: ['2021'] },
    ] },
  ],

  notaClub: 'Datos institucionales, palmarés y goleadores tomados de Wikipedia (es), versión del 10 de noviembre de 2026, y entrenador de la tabla de equipos de la competición 2026-27 (7 de diciembre de 2026). Pendientes de contrastar con la web oficial del club. La plantilla se publicará al conectar la fuente de datos.',
  equipaciones: [
    {
      tipo: 'local', temporada: '2026/27', fabricante: 'Joma', colores: ['Verde', 'Blanco'],
      descripcion: 'Mantiene la identidad del club con su clásico diseño de rayas verticales verdes y blancas y un cuello polo de canalé; el escudo, en silicona, y el logotipo de Joma, bordado.',
      dibujo: { base: '#12843a', patron: 'rayas-verticales', color2: '#ffffff', rayas: 6, remate: '#12843a' },
      fuentes: [{ nombre: 'Joma (tienda oficial del fabricante)', url: 'https://www.joma-sport.com/en_CA/shirt-short-sleeve-home-kit-cordoba-cf-2627/T410601D0101.html' }],
    },
    {
      tipo: 'visitante', temporada: '2026/27', fabricante: 'Joma', colores: ['Negro', 'Dorado'],
      descripcion: 'Camiseta negra con detalles dorados que rinde homenaje a la ciudad con un mapa urbano de Córdoba sublimado en el pecho. Cuello redondo de canalé con detalle frontal, puños de canalé y tejido jacquard de poliéster 100 % reciclado.',
      dibujo: { base: '#111111', remate: '#c9a227' },
      fuentes: [{ nombre: 'Joma (tienda oficial del fabricante)', url: 'https://www.joma-sport.com/en_DK/shirt-short-sleeve-away-kit-cordoba-cf-2627/T410601D0102.html' }, { nombre: 'Footy Headlines: Córdoba CF 26-27 Away & Third Kits Revealed', url: 'https://www.footyheadlines.com/5515059765/cordoba-cf-26-27-away-third-kits-revealed.html' }],
      nota: 'Presentada el 2 de julio de 2026.',
    },
    {
      tipo: 'tercera', temporada: '2026/27', fabricante: 'Joma', nombreDiseno: 'Once Pilares', colores: ['Granate', 'Crudo'],
      descripcion: 'Diseño elegante en granate con detalles crudos, en homenaje a los Once Pilares, uno de los símbolos históricos más reconocibles de la ciudad.',
      dibujo: { base: '#7a1230', remate: '#ece4d0' },
      fuentes: [{ nombre: 'Joma (tienda oficial del fabricante)', url: 'https://www.joma-sport.com/en_AG/shirt-short-sleeve-3rd-kit-cordoba-cf-2627/T410601D0103.html' }, { nombre: 'Footy Headlines: Córdoba CF 26-27 Away & Third Kits Revealed', url: 'https://www.footyheadlines.com/5515059765/cordoba-cf-26-27-away-third-kits-revealed.html' }],
      nota: 'Presentada el 1 de julio de 2026.',
    },
  ],
  notaGoleadores: 'Goles con el primer equipo según Wikipedia (es), «Córdoba Club de Fútbol», versión del 10 de noviembre de 2026. Las cifras de jugadores aún en activo pueden haber cambiado. Pendiente de contrastar con la web oficial del club.',
  goleadores: [
    { nombre: '«Manolín» Cuesta', nacionalidad: '', temporadas: '', goles: 93 },
    { nombre: '«Juanín» García', nacionalidad: '', temporadas: '', goles: 76 },
    { nombre: 'José Luis Rodríguez «Loreto»', nacionalidad: '', temporadas: '', goles: 65 },
    { nombre: 'Antonio Burguete', nacionalidad: '', temporadas: '', goles: 61 },
    { nombre: '«Manolo» López', nacionalidad: '', temporadas: '', goles: 57 },
  ],
  records: [
    { titulo: 'Máximo goleador histórico', valor: '«Manolín» Cuesta', detalle: '93 goles con el club (según Wikipedia).' },
    { titulo: 'Jugador con más partidos', valor: '316 · Simeón Solerc «Simonet»', detalle: 'Según el artículo de Wikipedia (versión del 10 de noviembre de 2026).' },
  ],
  actualizado: '2026-12-13',
  fuentes: [
    { nombre: 'Wikipedia (es): Córdoba Club de Fútbol', url: 'https://es.wikipedia.org/wiki/C%C3%B3rdoba_Club_de_F%C3%BAtbol', usado: 'datos institucionales, presidente, director deportivo y palmarés (versión del 10 de noviembre de 2026)' },
    { nombre: 'Wikipedia (es): Segunda División de España 2026-27', url: 'https://es.wikipedia.org/wiki/Segunda_Divisi%C3%B3n_de_Espa%C3%B1a_2026-27', usado: 'entrenador actual y cambios de entrenador de la temporada (versión del 7 de diciembre de 2026)' },
  ],
};

export default ficha;
