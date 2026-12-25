// Ficha de Celta Fortuna (LALIGA HYPERMOTION). Modelo completo: sevilla.ts.
// Estado: pendiente → en-revision → completa. Lo que está comentado aún no se ha verificado; la página lo muestra como «pendiente».
import type { FichaClub } from './tipos';

const ficha: FichaClub = {
  estado: 'en-revision',
  // frase: { texto: '', fuente: '' },   // opcional y desactivada por ahora: todas las cabeceras muestran la línea de liga y temporada
  nombreOficial: 'Real Club Celta Fortuna',
  fundacion: '1927',
  ciudad: 'Vigo',
  estadio: {
    nombre: 'Campo municipal de Barreiro', capacidad: 4500,
    foto: { base: 'fotos/celta-fortuna/estadio-panoramica', anchos: [1280, 1920], alt: 'Estadio Campo municipal de Barreiro', foco: '50% 55%' },
  },
  presidente: 'Marián Mouriño Terrazo',
  entrenador: { nombre: 'Fredi Álvarez' },
  apodos: ['A Canteira'],

  // plantilla: [], cedidos: [], notaPlantilla: '',   // pendiente: se rellenará con la API de datos
  palmares: [
    { id: 'liga', nombre: 'Liga nacional', competiciones: [
      { nombre: 'Tercera División', titulos: 3, temporadas: ['1957-58', '1999-00', '2000-01'], nota: 'Subcampeón en 1955-56, 1956-57, 1958-59, 1991-92, 1998-99 y 2012-13.' },
    ] },
    { id: 'copas', nombre: 'Copas nacionales', competiciones: [
      { nombre: 'Copa Federación', titulos: 1, temporadas: ['2001-02'] },
    ] },
    { id: 'otros', nombre: 'Otros títulos oficiales', competiciones: [
      { nombre: 'Fase Autonómica Gallega de la Copa RFEF', titulos: 4, temporadas: ['2001-02', '2003-04', '2004-05', '2006-07'] },
    ] },
  ],

  notaClub: 'Datos institucionales, palmarés y goleadores tomados de Wikipedia (es), versión del 9 de noviembre de 2026, y entrenador de la tabla de equipos de la competición 2026-27 (7 de diciembre de 2026). Pendientes de contrastar con la web oficial del club. La plantilla se publicará al conectar la fuente de datos.',
  actualizado: '2026-12-07',
  fuentes: [
    { nombre: 'Wikipedia (es): Real Club Celta de Vigo Fortuna', url: 'https://es.wikipedia.org/wiki/Real_Club_Celta_de_Vigo_Fortuna', usado: 'datos institucionales, presidente, director deportivo y palmarés (versión del 9 de noviembre de 2026)' },
    { nombre: 'Wikipedia (es): Segunda División de España 2026-27', url: 'https://es.wikipedia.org/wiki/Segunda_Divisi%C3%B3n_de_Espa%C3%B1a_2026-27', usado: 'entrenador actual y cambios de entrenador de la temporada (versión del 7 de diciembre de 2026)' },
    { nombre: 'Wikipedia (en): Municipal de Barreiro', url: 'https://en.wikipedia.org/wiki/Municipal_de_Barreiro', usado: 'aforo de 4.500 espectadores (consultada el 7 de diciembre de 2026; otras fuentes dan 3.000)' },
  ],
};

export default ficha;
