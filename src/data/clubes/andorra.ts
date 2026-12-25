// Ficha de FC Andorra (LALIGA HYPERMOTION). Modelo completo: sevilla.ts.
// Estado: pendiente → en-revision → completa. Lo que está comentado aún no se ha verificado; la página lo muestra como «pendiente».
import type { FichaClub } from './tipos';

const ficha: FichaClub = {
  estado: 'en-revision',
  // frase: { texto: '', fuente: '' },   // opcional y desactivada por ahora: todas las cabeceras muestran la línea de liga y temporada
  nombreOficial: 'Futbol Club Andorra',
  fundacion: '1942-10-15',
  ciudad: 'Encamp',
  estadio: {
    nombre: 'Estadio de la FAF', capacidad: 5600, inauguracion: '2025-05-25',
    foto: { base: 'fotos/andorra/estadio-panoramica', anchos: [1280, 1920, 2560], alt: 'Estadio Estadio de la FAF', foco: '50% 55%' },
  },
  presidente: 'Ferran Vilaseca',
  entrenador: { nombre: 'Carles Manso' },
  apodos: ['Els Tricolors'],

  // plantilla: [], cedidos: [], notaPlantilla: '',   // pendiente: se rellenará con la API de datos
  palmares: [
    { id: 'liga', nombre: 'Liga nacional', competiciones: [
      { nombre: 'Tercera División', titulos: 1, temporadas: ['1979-80'] },
    ] },
    { id: 'otros', nombre: 'Otros títulos oficiales', competiciones: [
      { nombre: 'Copa Cataluña', titulos: 3, temporadas: ['1993-94', '2022-23', '2023-24'] },
      { nombre: 'Primera Catalana', titulos: 1, temporadas: ['2018-19'] },
      { nombre: 'Segunda Catalana', titulos: 2, temporadas: ['1970-71', '2014-15'], nota: 'Subcampeón en 2011-12.' },
    ] },
  ],

  notaClub: 'Datos institucionales, palmarés y goleadores tomados de Wikipedia (es), versión del 6 de noviembre de 2026, y entrenador de la tabla de equipos de la competición 2026-27 (7 de diciembre de 2026). Pendientes de contrastar con la web oficial del club. La plantilla se publicará al conectar la fuente de datos.',
  equipaciones: [
    {
      tipo: 'local', temporada: '2026/27', fabricante: 'Nike', colores: ['Azul marino', 'Amarillo', 'Rojo'],
      descripcion: 'Predominio del azul marino combinado con detalles amarillos y rojos, los colores de la bandera de Andorra.',
      dibujo: { base: '#14264f', remate: '#f5cf1c' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/5215318781/fc-andorra-26-27-home-kit-released.html' }, { nombre: 'Alto.ad: FC Andorra presenta su camiseta local 2026-27', url: 'https://www.alto.ad/sports/2026/07/fc-andorra-2026-27-home-kit-tricolour-updates' }],
      nota: 'La fuente solo resume los colores; sin precio ni fecha de venta. Pendiente de contrastar con la web oficial del club.',
    },
    {
      tipo: 'visitante', temporada: '2026/27', fabricante: 'Nike', colores: ['Blanco', 'Rojo', 'Azul'],
      descripcion: 'Base blanca con una banda diagonal roja y azul basada en la bandera de Andorra, cuello en V con ribete azul y el logotipo de Nike en rojo.',
      dibujo: { base: '#ffffff', remate: '#c8102e' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/8499666880/fc-andorra-26-27-away-kit-released.html' }],
      nota: 'Presentada el 10 de julio de 2026. Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
  ],
  actualizado: '2026-12-13',
  fuentes: [
    { nombre: 'Wikipedia (es): Futbol Club Andorra', url: 'https://es.wikipedia.org/wiki/Futbol_Club_Andorra', usado: 'datos institucionales, presidente, director deportivo y palmarés (versión del 6 de noviembre de 2026)' },
    { nombre: 'Wikipedia (es): Segunda División de España 2026-27', url: 'https://es.wikipedia.org/wiki/Segunda_Divisi%C3%B3n_de_Espa%C3%B1a_2026-27', usado: 'entrenador actual y cambios de entrenador de la temporada (versión del 7 de diciembre de 2026)' },
  ],
};

export default ficha;
