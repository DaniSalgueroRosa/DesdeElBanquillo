// Ficha de CD Leganés (LALIGA HYPERMOTION). Modelo completo: sevilla.ts.
// Estado: pendiente → en-revision → completa. Lo que está comentado aún no se ha verificado; la página lo muestra como «pendiente».
import type { FichaClub } from './tipos';

const ficha: FichaClub = {
  estado: 'en-revision',
  // frase: { texto: '', fuente: '' },   // opcional y desactivada por ahora: todas las cabeceras muestran la línea de liga y temporada
  nombreOficial: 'Club Deportivo Leganés, S. A. D.',
  fundacion: '1928-06-23',
  ciudad: 'Leganés',
  estadio: {
    nombre: 'Municipal de Butarque', capacidad: 14422, inauguracion: '1998-02-14',
    foto: { base: 'fotos/leganes/estadio-panoramica', anchos: [1280, 1920, 2560], alt: 'Estadio Municipal de Butarque', foco: '50% 55%' },
  },
  presidente: 'Eduardo Cosín',
  entrenador: { nombre: 'Luis Carrión', nota: 'En el cargo desde el 18 de octubre de 2026' },
  apodos: ['Pepineros'],

  // plantilla: [], cedidos: [], notaPlantilla: '',   // pendiente: se rellenará con la API de datos
  palmares: [
    { id: 'liga', nombre: 'Liga nacional', competiciones: [
      { nombre: 'Segunda División', titulos: 1, temporadas: ['2023-24'], nota: 'Subcampeón en 2015-16.' },
      { nombre: 'Segunda División B', titulos: 1, temporadas: ['1992-93'], nota: 'Subcampeón en 2012-13 y 2013-14.' },
      { nombre: 'Tercera División', titulos: 1, temporadas: ['1985-86'] },
    ] },
    { id: 'otros', nombre: 'Otros títulos oficiales', competiciones: [
      { nombre: 'Preferente Madrid', titulos: 3, temporadas: ['1949-50', '1953-54', '1976-77'] },
    ] },
  ],

  notaClub: 'Datos institucionales, palmarés y goleadores tomados de Wikipedia (es), versión del 3 de diciembre de 2026, y entrenador de la tabla de equipos de la competición 2026-27 (7 de diciembre de 2026). Pendientes de contrastar con la web oficial del club. La plantilla se publicará al conectar la fuente de datos.',
  equipaciones: [
    {
      tipo: 'local', temporada: '2026/27', fabricante: 'Puma', colores: ['Azul', 'Blanco', 'Dorado'], disponible: 'A la venta desde el 1 de julio de 2026', precio: '79,99 €',
      descripcion: 'Revisión de los colores tradicionales azul y blanco: un bloque vertical azul real recorre el centro de la camiseta, flanqueado por paneles laterales blancos, con detalles dorados y un cuello tipo abuelo (henley) azul. En la presentación participó Martín Mantovani, excapitán del ascenso de hace diez años. Primera camiseta del club con Puma tras Joma.',
      dibujo: { base: '#1d4fa3', remate: '#ffffff' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/4630577409/puma-leganes-26-27-home-kit-released-no-more-joma.html' }, { nombre: 'CD Leganés: nueva camiseta local Puma 2026/27', url: 'https://fundacion.cdleganes.com/en/new-puma-home-kit-cd-leganes-2026-2027' }, { nombre: 'Tienda oficial del CD Leganés', url: 'https://store.cdleganes.com/en/products/matchwear-cd-leganes-home-kit-jersey-adult' }],
      nota: 'Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
    {
      tipo: 'visitante', temporada: '2026/27', fabricante: 'Puma', colores: ['Negro', 'Azul', 'Blanco'],
      descripcion: 'Mayormente negra, con detalles mitad azules mitad blancos, escudo monocromo blanco y patrocinadores en blanco. Según el club, combina por primera vez en su historia la elegancia de una camiseta negra con los detalles azules y blancos originales.',
      dibujo: { base: '#111111', remate: '#1d4fa3' },
      fuentes: [{ nombre: 'cdleganes.com', url: 'https://www.cdleganes.com/en/new-puma-away-kit-leganes-2026-2027' }, { nombre: 'Footy Headlines: Puma Leganés 26-27 Away Kit Released', url: 'https://www.footyheadlines.com/9205144930/puma-leganes-26-27-away-kit-released-no-more-joma.html' }],
      nota: 'Presentada el 15 de julio de 2026.',
    },
    {
      tipo: 'tercera', temporada: '2026/27', fabricante: 'Puma', nombreDiseno: 'El Lega en rosa', colores: ['Rosa', 'Verde menta'],
      descripcion: 'Base rosa intensa con dibujos verticales a modo de pinceladas. El escudo, el felino de Puma, los paneles laterales y las rayas del cuello y los puños van en un verde menta eléctrico («Electric Peppermint»). Campaña «El Lega en rosa».',
      dibujo: { base: '#e65a9c', remate: '#a5e3c9' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/4932224710/leganes-26-27-third-kit-released.html' }],
      nota: 'Presentada el 19 de agosto de 2026. Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
  ],
  notaGoleadores: 'Goles con el primer equipo según Wikipedia (es), «Club Deportivo Leganés», versión del 3 de diciembre de 2026; el ranking incluye solo a los jugadores de los que la fuente tiene registros estadísticos (la fuente cuenta desde el debut del club en Segunda División B, en 1987-88). Las cifras de jugadores aún en activo pueden haber cambiado. Pendiente de contrastar con la web oficial del club.',
  goleadores: [
    { nombre: 'Miguel Ángel', nacionalidad: '', temporadas: '', goles: 65 },
    { nombre: 'Luis Soler', nacionalidad: '', temporadas: '', goles: 41 },
    { nombre: '«Quini» Álvarez', nacionalidad: '', temporadas: '', goles: 39 },
    { nombre: 'Miguel Peces', nacionalidad: '', temporadas: '', goles: 24 },
  ],
  records: [
    { titulo: 'Máximo goleador histórico', valor: 'Miguel Ángel', detalle: '65 goles con el club (según Wikipedia).' },
    { titulo: 'Jugador con más partidos', valor: '283 · Miguel Ángel', detalle: 'Según el artículo de Wikipedia (versión del 3 de diciembre de 2026).' },
  ],
  actualizado: '2026-12-13',
  fuentes: [
    { nombre: 'Wikipedia (es): Club Deportivo Leganés', url: 'https://es.wikipedia.org/wiki/Club_Deportivo_Legan%C3%A9s', usado: 'datos institucionales, presidente, director deportivo y palmarés (versión del 3 de diciembre de 2026)' },
    { nombre: 'Wikipedia (es): Segunda División de España 2026-27', url: 'https://es.wikipedia.org/wiki/Segunda_Divisi%C3%B3n_de_Espa%C3%B1a_2026-27', usado: 'entrenador actual y cambios de entrenador de la temporada (versión del 7 de diciembre de 2026)' },
  ],
};

export default ficha;
