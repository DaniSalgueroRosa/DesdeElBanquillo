// Ficha de Real Sociedad (LALIGA EA SPORTS). Modelo completo: sevilla.ts.
// Estado: pendiente → en-revision → completa. Lo que está comentado aún no se ha verificado; la página lo muestra como «pendiente».
import type { FichaClub, Jugador } from './tipos';

const J = (nombre: string, dorsal: number | null, posicion: Jugador['posicion'], nacionalidad: string, nacimiento: string, extra: Partial<Jugador> = {}): Jugador =>
  ({ nombre, dorsal, posicion, nacionalidad, nacimiento, ...extra });

const ficha: FichaClub = {
  estado: 'en-revision',
  // frase: { texto: '', fuente: '' },   // opcional y desactivada por ahora: todas las cabeceras muestran la línea de liga y temporada
  nombreOficial: 'Real Sociedad de Fútbol, S. A. D.',
  fundacion: '1909-09-07',
  ciudad: 'San Sebastián',
  estadio: {
    nombre: 'Estadio de Anoeta', capacidad: 42300, inauguracion: '1993-08-13',
    foto: { base: 'fotos/real-sociedad/estadio-panoramica', anchos: [1280, 1920, 2560], alt: 'Estadio Estadio de Anoeta', foco: '50% 55%' },
  },
  presidente: 'Jokin Aperribay',
  entrenador: { nombre: 'Pellegrino Matarazzo' },
  apodos: ['Txuri-Urdinak', 'Reala/Erreala'],

  notaPlantilla: 'Plantilla 2026/27: nombre, fecha de nacimiento y nacionalidad según football-data.org (descargada el 7 de diciembre de 2026), contrastados el 7 de diciembre de 2026 con la lista de jugadores de la web oficial de Real Sociedad, de donde salen los dorsales y la posición. No incluye contratos ni capitán. Capitán: Mikel Oyarzabal (web oficial del club y declaraciones de la dirección deportiva recogidas por Comuniate). Contratos y canteranos: pendientes de fuente.',
  plantilla: [
    J('Álex Remiro', 1, 'POR', 'ESP', '1995-03-24'),
    J('Unai Marrero', 13, 'POR', 'ESP', '2001-10-09'),
    J('Aihen Muñoz', 3, 'DEF', 'ESP', '1997-08-16'),
    J('Álvaro Odriozola', 20, 'DEF', 'ESP', '1995-12-14'),
    J('Héctor Fort', 22, 'DEF', 'ESP', '2006-08-02'),
    J('Igor Zubeldía', 5, 'DEF', 'ESP', '1997-03-30'),
    J('Jon Aramburu', 2, 'DEF', 'VEN', '2002-07-23'),
    J('Jon Martín', 6, 'DEF', 'ESP', '2006-04-23'),
    J('Jon Pacheco', 16, 'DEF', 'ESP', '2001-01-08'),
    J('Mamadou Sarr', 19, 'DEF', 'SEN', '2005-08-29'),
    J('Sergio Gómez', 17, 'DEF', 'ESP', '2000-09-04'),
    J('Arsen Zakharyan', 23, 'MED', 'RUS', '2003-05-26'),
    J('Beñat Turrientes', 8, 'MED', 'ESP', '2002-01-31'),
    J('Carlos Soler', 18, 'MED', 'ESP', '1997-01-02'),
    J('Jon Gorrotxategi', 4, 'MED', 'ESP', '2002-02-02'),
    J('Luka Sučić', 24, 'MED', 'CRO', '2002-09-08'),
    J('Pablo Marin', 15, 'MED', 'ESP', '2003-07-03'),
    J('Yangel Herrera', 21, 'MED', 'VEN', '1998-01-07'),
    J('Ander Barrenetxea', 7, 'DEL', 'ESP', '2001-12-27'),
    J('Gonçalo Guedes', 11, 'DEL', 'POR', '1996-11-29'),
    J('Mikel Oyarzabal', 10, 'DEL', 'ESP', '1997-04-21', { capitan: true }),
    J('Ochieng', 12, 'DEL', 'KEN', '2003-01-17'),
    J('Orri Steinn Óskarsson', 9, 'DEL', 'ISL', '2004-08-29'),
    J('Takefusa Kubo', 14, 'DEL', 'JPN', '2001-06-04'),
  ],
  cedidos: [],
  palmares: [
    { id: 'liga', nombre: 'Liga nacional', competiciones: [
      { nombre: 'Primera División', titulos: 2, temporadas: ['1981', '1982'], cuenta: true, nota: 'Subcampeón en 1980, 1988 y 2003.' },
      { nombre: 'Segunda División', titulos: 3, temporadas: ['1949', '1967', '2010'], nota: 'Subcampeón en 1941 y 1943.' },
    ] },
    { id: 'copas', nombre: 'Copas nacionales', competiciones: [
      { nombre: 'Copa del Rey', titulos: 4, temporadas: ['1909', '1987', '2020', '2026'], cuenta: true, nota: 'Subcampeón en 1910, 1913, 1928, 1951 y 1988.' },
    ] },
    { id: 'supercopas', nombre: 'Supercopas nacionales', competiciones: [
      { nombre: 'Supercopa de España', titulos: 1, temporadas: ['1982'], cuenta: true },
    ] },
    { id: 'otros', nombre: 'Otros títulos oficiales', competiciones: [
      { nombre: 'Campeonato de Guipúzcoa', titulos: 5, temporadas: ['1919', '1922-23', '1925', '1927', '1929'], nota: 'Subcampeón en 1920, 1921, 1922, 1924, 1926, 1928 y 1939.' },
      { nombre: 'Trofeo Mancomunado', titulos: 2, temporadas: ['1932', '1933'], nota: 'Subcampeón en 1930 y 1934.' },
    ] },
  ],
  notaGoleadores: 'Goles con el primer equipo según el anexo de Wikipedia (es) «Anexo:Estadísticas de la Real Sociedad de Fútbol», versión del 25 de mayo de 2026; el criterio de competiciones lo fija la propia fuente. Las cifras de jugadores aún en activo pueden haber cambiado. Pendiente de contrastar con la web oficial del club.',
  goleadores: [
    { nombre: 'Jesús María Satrústegui', nacionalidad: 'ESP', temporadas: '1973-86 (13)', goles: 162, liga: 131, copa: 21, europa: 10, otros: 0 },
    { nombre: 'Mikel Oyarzabal', nacionalidad: 'ESP', temporadas: '2015-presente (11)', goles: 133, liga: 100, copa: 20, europa: 12, otros: 1 },
    { nombre: 'Roberto López Ufarte', nacionalidad: 'ESP', temporadas: '1975-87 (12)', goles: 129, liga: 102, copa: 24, europa: 1, otros: 2 },
    { nombre: 'Ignacio Alcorta Cholín', nacionalidad: 'ESP', temporadas: '1927-40 (13)', goles: 127, liga: 60, copa: 26, europa: 0, otros: 41 },
    { nombre: 'Sebastián Ontoria', nacionalidad: 'ESP', temporadas: '1941-55 (14)', goles: 114, liga: 96, copa: 11, europa: 0, otros: 7 },
    { nombre: 'Paco Bienzobas', nacionalidad: 'ESP', temporadas: '1926-42 (9)', goles: 107, liga: 52, copa: 18, europa: 0, otros: 37 },
    { nombre: 'Darko Kovačević', nacionalidad: 'SRB', temporadas: '1996-07 (9)', goles: 107, liga: 92, copa: 5, europa: 10, otros: 0 },
    { nombre: 'Peio Uralde', nacionalidad: 'ESP', temporadas: '1978-86 (8)', goles: 100, liga: 61, copa: 20, europa: 5, otros: 14 },
    { nombre: 'José Mari Bakero', nacionalidad: 'ESP', temporadas: '1980-88 (8)', goles: 91, liga: 67, copa: 22, europa: 1, otros: 1 },
    { nombre: 'José Mari Pérez', nacionalidad: 'ESP', temporadas: '1942-55 (13)', goles: 84, liga: 69, copa: 15, europa: 0, otros: 0 },
    { nombre: 'Epi Fernández', nacionalidad: 'ESP', temporadas: '1935-55 (9)', goles: 81, liga: 58, copa: 5, europa: 0, otros: 18 },
    { nombre: 'Meho Kodro', nacionalidad: 'BIH', temporadas: '1991-95 (4)', goles: 81, liga: 73, copa: 8, europa: 0, otros: 0 },
    { nombre: 'Jesús Mari Zamora', nacionalidad: 'ESP', temporadas: '1974-89 (15)', goles: 79, liga: 64, copa: 12, europa: 2, otros: 1 },
    { nombre: 'Dionisio Urreisti', nacionalidad: 'ESP', temporadas: '1962-77 (15)', goles: 78, liga: 62, copa: 15, europa: 1, otros: 0 },
    { nombre: 'Imanol Agirretxe', nacionalidad: 'ESP', temporadas: '2004-18 (14)', goles: 75, liga: 71, copa: 4, europa: 0, otros: 0 },
  ],
  records: [
    { titulo: 'Máximo goleador histórico', valor: 'Jesús María Satrústegui', detalle: '162 goles con el club, 1973-86 (según el anexo de Wikipedia).' },
    { titulo: 'Jugador con más partidos', valor: '599 · Alberto Górriz Bixio', detalle: '1978-93 (15). Todas las competiciones oficiales según el anexo de Wikipedia (versión del 25 de mayo de 2026).' },
  ],

  notaClub: 'Datos institucionales, palmarés y goleadores tomados de Wikipedia (es), versión del 6 de diciembre de 2026, y entrenador de la tabla de equipos de la competición 2026-27 (7 de diciembre de 2026). Pendientes de contrastar con la web oficial del club.',
  equipaciones: [
    {
      tipo: 'local', temporada: '2026/27', fabricante: 'Joma', colores: ['Azul', 'Blanco', 'Dorado'],
      descripcion: 'Camiseta clásica de rayas verticales blanquiazules con detalles dorados en los logotipos. Lleva el lema «Aurrera txuri-urdinak!» en el interior del cuello. Primera camiseta del club con Joma, que sustituye a Macron en un contrato de cinco años.',
      dibujo: { base: '#1d4fa3', patron: 'rayas-verticales', color2: '#ffffff', rayas: 6, remate: '#c9a227' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/8267800034/no-more-macron-real-sociedad-26-27-home-kit-released-first-by-joma.html' }, { nombre: 'Joma: Real Sociedad 2026/27 home kit', url: 'https://www.joma-sport.com/blog/en/?p=126554' }, { nombre: 'Real Sociedad: «We were, we are, we will always be»', url: 'https://www.realsociedad.eus/en/news/details/we-were-we-are-we-will-always-be' }],
      nota: 'Presentada el 30 de junio de 2026. El artículo de Footy Headlines nombra a veces a Macron por error; el fabricante, según Joma y el propio club, es Joma.',
    },
    {
      tipo: 'visitante', temporada: '2026/27', fabricante: 'Joma', colores: ['Negro', 'Blanco'],
      descripcion: 'Negro intenso con una textura diagonal y el escudo y los logotipos en blanco, en tejido de punto. Devuelve al club una camiseta alternativa negra que no se veía desde 2003-04. El lema de la presentación es «Identidad. Autenticidad. Elegancia».',
      dibujo: { base: '#111111', remate: '#ffffff' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/0929880080/joma-real-sociedad-26-27-away-kit-released-no-more-macron.html' }, { nombre: 'Joma: camiseta visitante de la Real Sociedad 2026/27', url: 'https://www.joma-sport.com/en_CA/shirt-short-sleeve-away-kit-real-sociedad-de-futbol-2627/UX10601D0102.html' }],
      nota: 'Presentada el 8 de julio de 2026. Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
    {
      tipo: 'tercera', temporada: '2026/27', fabricante: 'Joma', nombreDiseno: 'Nuestra sangre, nuestra tierra', colores: ['Rojo oscuro', 'Blanco', 'Verde'], disponible: 'A la venta desde el 11 de julio de 2026',
      descripcion: 'Base roja intensa con ribete blanco y verde en el cuello redondo y los puños. En el interior del cuello lleva una frase en euskera y, en la nuca, una pequeña bandera blanquiazul de San Sebastián. Campaña «Nuestra sangre, nuestra tierra».',
      dibujo: { base: '#8f1230', remate: '#ffffff' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/2761063721/no-more-macron-joma-real-sociedad-26-27-third-kit-released.html' }],
      nota: 'Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
  ],
  mercado: {
    altas: [
      { nombre: 'Pacheco', club: 'Alavés', detalle: 'regresa de cesión' },
      { nombre: 'Goti', club: 'Córdoba', detalle: 'regresa de cesión' },
      { nombre: 'Javi López', club: 'Oviedo', detalle: 'regresa de cesión' },
      { nombre: 'Carlos Fernández', club: 'Mirandés', detalle: 'regresa de cesión' },
      { nombre: 'Mamadou Sarr', club: 'Chelsea', detalle: 'cedido' },
      { nombre: 'Héctor Fort', club: 'Barcelona' },
    ],
    bajas: [
      { nombre: 'Elustondo', club: 'PAOK' },
      { nombre: 'Brais Méndez', club: 'Columbus' },
      { nombre: 'Carlos Fernández', club: 'Oviedo' },
      { nombre: 'Caleta-Car', club: 'Lyon', detalle: 'fin de cesión' },
      { nombre: 'Wesley', club: 'Al Nassr', detalle: 'fin de cesión' },
      { nombre: 'Javi López', club: 'Feyenoord', detalle: 'cedido' },
      { nombre: 'Mikel Goti', club: 'Oviedo', detalle: 'cedido' },
    ],
    fuente: 'Mercado de verano 2026 (cerrado el 1 de septiembre), según la prensa deportiva: Flashscore, «Los fichajes de LaLiga 26/27: altas y bajas de los clubes de Primera». Incluye regresos y finales de cesión; la fuente da a veces solo el apellido y no siempre indica el destino. Pendiente de contrastar con la web oficial del club.',
    actualizado: '2026-12-13',
  },
  actualizado: '2026-12-13',
  fuentes: [
    { nombre: 'Wikipedia (es): Estadio de Anoeta', url: 'https://es.wikipedia.org/wiki/Estadio_de_Anoeta', usado: 'fecha de inauguración del estadio (consultada el 25 de diciembre de 2026)' },
    { nombre: 'Real Sociedad: Oyarzabal, «More than a legend»', url: 'https://www.realsociedad.eus/en/news/details/more-than-a-legend', usado: 'capitán' },
    { nombre: 'football-data.org: LaLiga 2026-27 (equipos y plantillas)', url: 'https://www.football-data.org/', usado: 'plantilla: nombre, posición, fecha de nacimiento y nacionalidad (descargada el 7 de diciembre de 2026)' },
    { nombre: 'Web oficial de Real Sociedad: plantilla', url: 'https://www.realsociedad.eus/', usado: 'dorsales, posiciones y nombres contrastados el 7 de diciembre de 2026' },
    { nombre: 'Wikipedia (es): Real Sociedad de Fútbol', url: 'https://es.wikipedia.org/wiki/Real_Sociedad_de_F%C3%BAtbol', usado: 'datos institucionales, presidente, director deportivo y palmarés (versión del 6 de diciembre de 2026)' },
    { nombre: 'Wikipedia (es): Primera División de España 2026-27', url: 'https://es.wikipedia.org/wiki/Primera_Divisi%C3%B3n_de_Espa%C3%B1a_2026-27', usado: 'entrenador actual y cambios de entrenador de la temporada (versión del 7 de diciembre de 2026)' },
    { nombre: 'Wikipedia (es): Anexo:Estadísticas de la Real Sociedad de Fútbol', url: 'https://es.wikipedia.org/wiki/Anexo:Estad%C3%ADsticas_de_la_Real_Sociedad_de_F%C3%BAtbol', usado: 'goleadores históricos (versión del 25 de mayo de 2026)' },
    { nombre: 'Wikipedia (es): Anexo:Estadísticas de la Real Sociedad de Fútbol', url: 'https://es.wikipedia.org/wiki/Anexo:Estad%C3%ADsticas_de_la_Real_Sociedad_de_F%C3%BAtbol', usado: 'Récords de partidos y goles (versión del 25 de mayo de 2026)' },
    { nombre: 'Flashscore: altas y bajas de los clubes de LaLiga 26/27', url: 'https://www.flashscore.es/noticias/futbol-laliga-ea-sports-los-fichajes-de-laliga-26-27-altas-y-bajas-de-los-clubes-de-primera/Qs0dtkMc/', usado: 'altas y bajas del mercado de verano 2026 (consultado el 13 de diciembre de 2026)' },
  ],
};

export default ficha;
