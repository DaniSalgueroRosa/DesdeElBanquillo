// Ficha de Burgos CF (LALIGA HYPERMOTION). Modelo completo: sevilla.ts.
// Estado: pendiente → en-revision → completa. Lo que está comentado aún no se ha verificado; la página lo muestra como «pendiente».
import type { FichaClub } from './tipos';

const ficha: FichaClub = {
  estado: 'en-revision',
  // frase: { texto: '', fuente: '' },   // opcional y desactivada por ahora: todas las cabeceras muestran la línea de liga y temporada
  nombreOficial: 'Burgos Club de Fútbol, SAD',
  fundacion: '1985-08-13',
  ciudad: 'Burgos',
  estadio: {
    nombre: 'Municipal de El Plantío', capacidad: 11380, inauguracion: '1964-09-13',
    foto: { base: 'fotos/burgos/estadio-panoramica', anchos: [1280], alt: 'Estadio Municipal de El Plantío', foco: '50% 55%' },
  },
  presidente: 'Marcelo Figoli',
  entrenador: { nombre: 'Sergio Francisco', nota: 'En el cargo desde el 16 de junio de 2026' },
  apodos: ['Burgaleses', 'Blanquinegros', 'Hijos del Frío'],

  // plantilla: [], cedidos: [], notaPlantilla: '',   // pendiente: se rellenará con la API de datos
  palmares: [
    { id: 'copas', nombre: 'Copas nacionales', competiciones: [
      { nombre: 'Copa RFEF', titulos: 1, temporadas: ['1996-97'] },
      { nombre: 'Copa Federación (España) Fase Castilla', titulos: 5, temporadas: ['1997', '1999', '2009', '2013', '2018'] },
    ] },
  ],

  notaClub: 'Datos institucionales, palmarés y goleadores tomados de Wikipedia (es), versión del 6 de diciembre de 2026, y entrenador de la tabla de equipos de la competición 2026-27 (7 de diciembre de 2026). Pendientes de contrastar con la web oficial del club. La plantilla se publicará al conectar la fuente de datos.',
  equipaciones: [
    {
      tipo: 'visitante', temporada: '2026/27', fabricante: 'Macron', colores: ['Negro', 'Dorado'],
      descripcion: 'Base negra con detalles dorados, un sutil motivo de corona que alude a la tradición del club y el lema honorífico de la ciudad impreso en la nuca. Fabricada en poliéster reciclado con tejido microperforado.',
      dibujo: { base: '#111111', remate: '#c9a227' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/team/Burgos%20CF' }],
      nota: 'Presentada el 22 de junio de 2026. Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
    {
      tipo: 'tercera', temporada: '2026/27', fabricante: 'Macron', colores: ['Morado', 'Negro', 'Blanco'],
      descripcion: 'Mayormente morada, con un tenue dibujo geométrico en el pecho y las mangas y ribete negro y blanco en el cuello en V y los puños. El patrocinador principal es DIGI.',
      dibujo: { base: '#6a2c91', remate: '#111111' },
      fuentes: [{ nombre: 'Football Kit Archive', url: 'https://www.footballkitarchive.com/burgos-cf-2026-27-third-kit-490130/' }],
      nota: 'Descripción de Football Kit Archive (ficha del 23 de junio de 2026), que no indica si es oficial. Pendiente de contrastar con la web oficial del club.',
    },
  ],
  actualizado: '2026-12-13',
  fuentes: [
    { nombre: 'Wikipedia (es): Burgos Club de Fútbol (1985)', url: 'https://es.wikipedia.org/wiki/Burgos_Club_de_F%C3%BAtbol_(1985)', usado: 'datos institucionales, presidente, director deportivo y palmarés (versión del 6 de diciembre de 2026)' },
    { nombre: 'Wikipedia (es): Segunda División de España 2026-27', url: 'https://es.wikipedia.org/wiki/Segunda_Divisi%C3%B3n_de_Espa%C3%B1a_2026-27', usado: 'entrenador actual y cambios de entrenador de la temporada (versión del 7 de diciembre de 2026)' },
  ],
};

export default ficha;
