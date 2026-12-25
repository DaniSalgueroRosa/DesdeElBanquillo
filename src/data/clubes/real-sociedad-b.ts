// Ficha de Real Sociedad B (LALIGA HYPERMOTION). Modelo completo: sevilla.ts.
// Estado: pendiente → en-revision → completa. Lo que está comentado aún no se ha verificado; la página lo muestra como «pendiente».
import type { FichaClub } from './tipos';

const ficha: FichaClub = {
  estado: 'en-revision',
  // frase: { texto: '', fuente: '' },   // opcional y desactivada por ahora: todas las cabeceras muestran la línea de liga y temporada
  nombreOficial: 'Real Sociedad de Fútbol "B"',
  fundacion: '1955',
  ciudad: 'San Sebastián',
  estadio: {
    nombre: 'Estadio de Zubieta', capacidad: 4000, inauguracion: '2025-09-13',
    foto: { base: 'fotos/real-sociedad-b/estadio-panoramica', anchos: [1280, 1920, 2560], alt: 'Estadio Estadio de Zubieta', foco: '50% 55%' },
  },
  presidente: 'Jokin Aperribay',
  entrenador: { nombre: 'Ion Ansotegi' },
  apodos: ['Sanse', 'Potrillos'],

  // plantilla: [], cedidos: [], notaPlantilla: '',   // pendiente: se rellenará con la API de datos
  palmares: [
    { id: 'liga', nombre: 'Liga nacional', competiciones: [
      { nombre: 'Segunda División B', titulos: 1, temporadas: ['2020-21'] },
      { nombre: 'Tercera División', titulos: 5, temporadas: ['1959-60', '1979-80', '1998-99', '1999-00', '2009-10'] },
    ] },
  ],

  notaClub: 'Datos institucionales, palmarés y goleadores tomados de Wikipedia (es), versión del 6 de diciembre de 2026, y entrenador de la tabla de equipos de la competición 2026-27 (7 de diciembre de 2026). Pendientes de contrastar con la web oficial del club. La plantilla se publicará al conectar la fuente de datos.',
  actualizado: '2026-12-07',
  fuentes: [
    { nombre: 'Wikipedia (es): Real Sociedad de Fútbol "B"', url: 'https://es.wikipedia.org/wiki/Real_Sociedad_de_F%C3%BAtbol_%22B%22', usado: 'datos institucionales, presidente, director deportivo y palmarés (versión del 6 de diciembre de 2026)' },
    { nombre: 'Wikipedia (es): Segunda División de España 2026-27', url: 'https://es.wikipedia.org/wiki/Segunda_Divisi%C3%B3n_de_Espa%C3%B1a_2026-27', usado: 'entrenador actual y cambios de entrenador de la temporada (versión del 7 de diciembre de 2026)' },
  ],
};

export default ficha;
