// Ficha de AD Ceuta FC (LALIGA HYPERMOTION). Modelo completo: sevilla.ts.
// Estado: pendiente → en-revision → completa. Lo que está comentado aún no se ha verificado; la página lo muestra como «pendiente».
import type { FichaClub } from './tipos';

const ficha: FichaClub = {
  estado: 'en-revision',
  // frase: { texto: '', fuente: '' },   // opcional y desactivada por ahora: todas las cabeceras muestran la línea de liga y temporada
  nombreOficial: 'Agrupación Deportiva Ceuta Fútbol Club',
  fundacion: '1956-07-09',
  ciudad: 'Ceuta',
  estadio: {
    nombre: 'Municipal Alfonso Murube', capacidad: 5500, inauguracion: '1997-10-08',
    foto: { base: 'fotos/ceuta/estadio-panoramica', anchos: [1280, 1600], alt: 'Estadio Municipal Alfonso Murube', foco: '50% 55%' },
  },
  presidente: 'Luhay Hamido',
  directorDeportivo: 'Edu Villegas',
  entrenador: { nombre: 'Sergio Lobera', nota: 'En el cargo desde el 8 de noviembre de 2026' },
  apodos: ['Caballas'],

  // plantilla: [], cedidos: [], notaPlantilla: '',   // pendiente: se rellenará con la API de datos
  palmares: [
    { id: 'liga', nombre: 'Liga nacional', competiciones: [
      { nombre: 'Primera Federación', titulos: 1, temporadas: ['2024-25'] },
      { nombre: 'Segunda División B', titulos: 1, temporadas: ['1962-63'] },
    ] },
    { id: 'otros', nombre: 'Otros títulos oficiales', competiciones: [
      { nombre: 'Preferente de Ceuta', titulos: 7, temporadas: ['1976-77', '1981-82', '1984-85', '1988-89', '1990-91', '1992-93', '2005-06'], nota: 'Subcampeón en 1972-73, 1975-76, 1980-81, 1998-99, 1999-00, 2004-05 y 2011-12.' },
    ] },
  ],

  notaClub: 'Datos institucionales, palmarés y goleadores tomados de Wikipedia (es), versión del 3 de diciembre de 2026, y entrenador de la tabla de equipos de la competición 2026-27 (7 de diciembre de 2026). Pendientes de contrastar con la web oficial del club. La plantilla se publicará al conectar la fuente de datos.',
  equipaciones: [
    {
      tipo: 'local', temporada: '2026/27', fabricante: 'Macron', colores: ['Blanco', 'Rojo', 'Negro'],
      descripcion: 'Camiseta mayormente blanca con un relieve por todo el cuerpo en el que se alternan la palabra «CEUTA» y el año de fundación, 1933. Cuello mao con detalles rojos y negros, logotipo negro de Macron y el escudo del club en el pecho.',
      dibujo: { base: '#ffffff', remate: '#c8102e' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/6797375772/ad-ceuta-26-27-home-away-kits-released.html' }],
      nota: 'Presentada el 27 de julio de 2026. Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
    {
      tipo: 'visitante', temporada: '2026/27', fabricante: 'Macron', colores: ['Morado'],
      descripcion: 'Tres tonos de morado, con el cuerpo dividido en dos mitades verticales de distinto tono y finas rayas verticales apenas visibles. Cuello en V y mangas en un morado más vivo y escudo y logotipo en morado claro.',
      dibujo: { base: '#6a2c91', patron: 'mitades', color2: '#b69ad6', remate: '#b69ad6' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/6797375772/ad-ceuta-26-27-home-away-kits-released.html' }],
      nota: 'Presentada el 27 de julio de 2026. Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
    {
      tipo: 'tercera', temporada: '2026/27', fabricante: 'Macron', colores: ['Celeste', 'Azul marino'],
      descripcion: 'Base celeste con finas rayas verticales apenas visibles y ribete azul oscuro en el cuello, los puños y el vivo de los hombros; el patrocinador ocupa un lugar destacado en el pecho.',
      dibujo: { base: '#7fb8e6', remate: '#14264f' },
      fuentes: [{ nombre: 'Football Kit Archive', url: 'https://www.footballkitarchive.com/ad-ceuta-2026-27-third-kit-498015/' }],
      nota: 'Descripción de una ficha de Football Kit Archive enviada por usuarios (21 de julio de 2026); no indica si es oficial. Pendiente de contrastar con la web oficial del club.',
    },
  ],
  actualizado: '2026-12-13',
  fuentes: [
    { nombre: 'Wikipedia (es): Agrupación Deportiva Ceuta Fútbol Club', url: 'https://es.wikipedia.org/wiki/Agrupaci%C3%B3n_Deportiva_Ceuta_F%C3%BAtbol_Club', usado: 'datos institucionales, presidente, director deportivo y palmarés (versión del 3 de diciembre de 2026)' },
    { nombre: 'Wikipedia (es): Segunda División de España 2026-27', url: 'https://es.wikipedia.org/wiki/Segunda_Divisi%C3%B3n_de_Espa%C3%B1a_2026-27', usado: 'entrenador actual y cambios de entrenador de la temporada (versión del 7 de diciembre de 2026)' },
  ],
};

export default ficha;
