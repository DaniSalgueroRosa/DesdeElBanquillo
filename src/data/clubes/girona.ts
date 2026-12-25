// Ficha de Girona FC (LALIGA HYPERMOTION). Modelo completo: sevilla.ts.
// Estado: pendiente → en-revision → completa. Lo que está comentado aún no se ha verificado; la página lo muestra como «pendiente».
import type { FichaClub } from './tipos';

const ficha: FichaClub = {
  estado: 'en-revision',
  // frase: { texto: '', fuente: '' },   // opcional y desactivada por ahora: todas las cabeceras muestran la línea de liga y temporada
  nombreOficial: 'Girona Futbol Club, S. A. D.',
  fundacion: '1930-07-23',
  ciudad: 'Girona',
  estadio: {
    nombre: 'Municipal de Montilivi', capacidad: 14624, inauguracion: '1970-08-14',
    foto: { base: 'fotos/girona/estadio-panoramica', anchos: [1280, 1920, 2560], alt: 'Estadio Municipal de Montilivi', foco: '50% 55%' },
  },
  presidente: 'Delfí Geli',
  directorDeportivo: 'Quique Cárcel',
  entrenador: { nombre: 'Quique Álvarez', nota: 'En el cargo desde el 20 de junio de 2026' },
  apodos: ['Blanc-i-Vermells', 'Gironins', 'Tossuts'],
  colores: 'Blanco y Rojo',

  // plantilla: [], cedidos: [], notaPlantilla: '',   // pendiente: se rellenará con la API de datos
  notaGoleadores: 'Goles con el primer equipo según el anexo de Wikipedia (es) «Anexo:Máximos goleadores del Girona Fútbol Club», versión del 6 de diciembre de 2026; el criterio de competiciones lo fija la propia fuente. Las cifras de jugadores aún en activo pueden haber cambiado. Pendiente de contrastar con la web oficial del club.',
  goleadores: [
    { nombre: 'Cristhian Stuani', nacionalidad: 'URU', temporadas: '2017-presente (8)', goles: 147, liga: 135, copa: 8, europa: 0, otros: 4 },
    { nombre: 'Bartomeu Pagès Plana', nacionalidad: 'ESP', temporadas: '1976-1980 (4)', goles: 43, liga: 37, copa: 6, europa: 0, otros: 0 },
    { nombre: 'Cristian Portugués Manzanera', nacionalidad: 'ESP', temporadas: '2016-presente (5)', goles: 39, liga: 37, copa: 2, europa: 0, otros: 0 },
    { nombre: 'Alejandro Castro Fernández', nacionalidad: 'ESP', temporadas: '2010-2015 (5)', goles: 37, liga: 36, copa: 1, europa: 0, otros: 0 },
    { nombre: 'Felipe Sanchón', nacionalidad: 'ESP', temporadas: '2010-2015 (5)', goles: 35, liga: 34, copa: 1, europa: 0, otros: 0 },
    { nombre: 'Rafael Alonso Muñoz', nacionalidad: 'ESP', temporadas: '1990-1993 (3)', goles: 34, liga: 28, copa: 4, europa: 0, otros: 2 },
    { nombre: 'Pedro Medina Atenza', nacionalidad: 'ESP', temporadas: '1947-1950 (3)', goles: 29, liga: 23, copa: 6, europa: 0, otros: 0 },
    { nombre: 'Juan Trujillo Domínguez', nacionalidad: 'ESP', temporadas: '1935-1941 (3)', goles: 28, liga: 21, copa: 6, europa: 0, otros: 1 },
    { nombre: 'Martín Abad', nacionalidad: 'ESP', temporadas: '1976-1988 (4)', goles: 27, liga: 23, copa: 4, europa: 0, otros: 0 },
    { nombre: 'Ramón Espelt Auladell', nacionalidad: 'ESP', temporadas: '1953-1954 (4)', goles: 27, liga: 25, copa: 0, europa: 0, otros: 2 },
    { nombre: 'Manuel Doval Fernández', nacionalidad: 'ESP', temporadas: '1989-1995 (3)', goles: 26, liga: 24, copa: 2, europa: 0, otros: 0 },
    { nombre: 'Francisco Sandaza', nacionalidad: 'ESP', temporadas: '2014-2017 (2)', goles: 25, liga: 25, copa: 0, europa: 0, otros: 0 },
    { nombre: 'Miguel Xirau Borrell', nacionalidad: 'ESP', temporadas: '1949-1954 (3)', goles: 25, liga: 20, copa: 1, europa: 0, otros: 4 },
    { nombre: 'José Fontanet Peris', nacionalidad: 'ESP', temporadas: '1950-1951 (1)', goles: 25, liga: 24, copa: 1, europa: 0, otros: 0 },
    { nombre: 'Artem Dovbyk', nacionalidad: 'UKR', temporadas: '2023-2024 (1)', goles: 24, liga: 24, copa: 0, europa: 0, otros: 0 },
  ],
  records: [
    { titulo: 'Máximo goleador histórico', valor: 'Cristhian Stuani', detalle: '147 goles con el club, 2017-Act (según el anexo de Wikipedia).' },
  ],

  notaClub: 'Datos institucionales, palmarés y goleadores tomados de Wikipedia (es), versión del 4 de diciembre de 2026, y entrenador de la tabla de equipos de la competición 2026-27 (7 de diciembre de 2026). Pendientes de contrastar con la web oficial del club. La plantilla se publicará al conectar la fuente de datos. Palmarés según la Gran Enciclopèdia Catalana (Segunda B 2007-08, Trofeo Moscardó 1966 y 1971, Copa Catalunya 2019) y Goal (Tercera División, cinco veces primero de grupo). El club no ha ganado títulos de Primera, Copa ni competiciones europeas. Pendiente de contrastar con la web oficial del club (historia).',
  equipaciones: [
    {
      tipo: 'local', temporada: '2026/27', fabricante: 'Puma', colores: ['Rojo', 'Blanco', 'Azul'], disponible: 'A la venta desde el 22 de junio de 2026',
      descripcion: 'Rayas verticales rojas y blancas clásicas como base, con el azul como novedad destacada: vuelve a la paleta de la camiseta local del club.',
      dibujo: { base: '#ffffff', patron: 'rayas-verticales', color2: '#c8102e', rayas: 6, remate: '#c8102e' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/2026/05/new-girona-26-27-home-kit.html' }],
      nota: 'Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
    {
      tipo: 'visitante', temporada: '2026/27', fabricante: 'Puma', nombreDiseno: 'Playas de arena de noche', colores: ['Gris carbón', 'Negro', 'Rojo'], disponible: 'A la venta desde el 6 de julio de 2026',
      descripcion: 'Base gris carbón y negra con un dibujo ondulado abstracto por toda la camiseta, cuello redondo y puños rojos y la senyera en la nuca. Homenaje a la Costa Brava bajo el lema «playas de arena de noche».',
      dibujo: { base: '#3b3e44', remate: '#111111' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://footyheadlines.com/2026/05/girona-26-27-away-kit.html' }],
      nota: 'Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
    {
      tipo: 'tercera', temporada: '2026/27', fabricante: 'Puma', nombreDiseno: 'Green Hope', colores: ['Verde turquesa', 'Verde menta'], disponible: 'A la venta desde el 21 de julio de 2026',
      descripcion: 'Verde turquesa inspirado en las aguas cristalinas de las calas de la Costa Brava; Footy Headlines avanzó un degradado entre un verde intenso y un verde menta. Forma parte de la campaña «Todo empieza por creer».',
      dibujo: { base: '#16a99b', remate: '#a5e3c9' },
      fuentes: [{ nombre: 'Girona FC', url: 'https://www.gironafc.cat/en/news/girona-and-puma-present-the-third-kit-for-the-202627-season-hope-green' }],
    },
  ],
  palmares: [
    { id: 'liga', nombre: 'Liga nacional', competiciones: [
      { nombre: 'Segunda División B', titulos: 1, temporadas: ['2007-08'], nota: 'Campeón de su grupo y ascenso a Segunda División.' },
      { nombre: 'Tercera División', titulos: 5, temporadas: [], nota: 'Cinco veces primero de grupo según Goal; temporadas pendientes de verificar.' },
    ] },
    { id: 'otros', nombre: 'Otros títulos oficiales', competiciones: [
      { nombre: 'Trofeo Moscardó', titulos: 2, temporadas: ['1966', '1971'] },
      { nombre: 'Copa Catalunya', titulos: 1, temporadas: ['2019'] },
    ] },
  ],
  actualizado: '2026-12-13',
  fuentes: [
    { nombre: 'Goal: Palmarés del Girona', url: 'https://www.goal.com/es/noticias/palmares-del-girona-cuantos-titulos-gano-en-su-historia/blt8b80e75ede9abe80', usado: 'palmarés: Tercera División (cinco veces primero de grupo)' },
    { nombre: 'Gran Enciclopèdia Catalana: Girona Club de Futbol', url: 'https://www.enciclopedia.cat/esportpedia/girona-club-de-futbol', usado: 'palmarés: Segunda B 2007-08, Trofeo Moscardó 1966 y 1971, Copa Catalunya 2019' },
    { nombre: 'Wikipedia (es): Girona Fútbol Club', url: 'https://es.wikipedia.org/wiki/Girona_F%C3%BAtbol_Club', usado: 'datos institucionales, presidente, director deportivo y palmarés (versión del 4 de diciembre de 2026)' },
    { nombre: 'Wikipedia (es): Segunda División de España 2026-27', url: 'https://es.wikipedia.org/wiki/Segunda_Divisi%C3%B3n_de_Espa%C3%B1a_2026-27', usado: 'entrenador actual y cambios de entrenador de la temporada (versión del 7 de diciembre de 2026)' },
    { nombre: 'Wikipedia (es): Anexo:Máximos goleadores del Girona Fútbol Club', url: 'https://es.wikipedia.org/wiki/Anexo:M%C3%A1ximos_goleadores_del_Girona_F%C3%BAtbol_Club', usado: 'goleadores históricos (versión del 6 de diciembre de 2026)' },
  ],
};

export default ficha;
