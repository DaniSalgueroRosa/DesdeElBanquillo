// Ficha de Málaga CF (LALIGA EA SPORTS). Modelo completo: sevilla.ts.
// Estado: pendiente → en-revision → completa. Lo que está comentado aún no se ha verificado; la página lo muestra como «pendiente».
import type { FichaClub, Jugador } from './tipos';

const J = (nombre: string, dorsal: number | null, posicion: Jugador['posicion'], nacionalidad: string, nacimiento: string, extra: Partial<Jugador> = {}): Jugador =>
  ({ nombre, dorsal, posicion, nacionalidad, nacimiento, ...extra });

const ficha: FichaClub = {
  estado: 'en-revision',
  // frase: { texto: '', fuente: '' },   // opcional y desactivada por ahora: todas las cabeceras muestran la línea de liga y temporada
  nombreOficial: 'Málaga Club de Fútbol, S. A. D.',
  fundacion: '1948-05-25',
  ciudad: 'Málaga',
  estadio: {
    nombre: 'La Rosaleda', capacidad: 30778, inauguracion: '1941-04-13',
    foto: { base: 'fotos/malaga/estadio-panoramica', anchos: [1280, 1920, 2560], alt: 'Estadio La Rosaleda', foco: '50% 55%' },
  },
  presidente: 'José María Muñoz (administrador judicial)',
  entrenador: { nombre: 'Juan Funes' },
  apodos: ['Malaguistas Boquerones', 'Albicelestes', 'Blanquiazules'],

  notaPlantilla: 'Plantilla 2026/27: nombre, fecha de nacimiento y nacionalidad según football-data.org (descargada el 7 de diciembre de 2026), contrastados el 7 de diciembre de 2026 con la lista de jugadores de la web oficial de Málaga CF, de donde salen los dorsales y la posición. No incluye contratos ni capitán.',
  plantilla: [
    J('Alfonso Herrero', 1, 'POR', 'ESP', '1994-04-21'),
    J('Lopez Nogueras', 13, 'POR', 'ESP', '2004-11-13'),
    J('Adam Aznou', 39, 'DEF', 'MAR', '2006-06-02'),
    J('Alex Pastor Carayol', 5, 'DEF', 'ESP', '1999-10-01'),
    J('Ángel Recio', 15, 'DEF', 'ESP', '2003-01-05'),
    J('Diego Murillo', 16, 'DEF', 'ESP', '2001-03-14'),
    J('Einar Galilea', 4, 'DEF', 'ESP', '1994-05-22'),
    J('Fernando Calero', 20, 'DEF', 'ESP', '1995-09-14'),
    J('José Salinas', 12, 'DEF', 'ESP', '2000-09-30'),
    J('Juan Berrocal', 25, 'DEF', 'ESP', '1999-02-05'),
    J('Puga', 3, 'DEF', 'ESP', '2000-11-26'),
    J('Rafa Garrido', 31, 'DEF', 'ESP', '2004-01-01'),
    J('Aarón Ochoa', 35, 'MED', 'IRL', '2007-04-18'),
    J('Carlos Dotor', 8, 'MED', 'ESP', '2001-03-15'),
    J('Dani Lorenzo', 22, 'MED', 'ESP', '2003-04-05'),
    J('Izan Merino', 23, 'MED', 'ESP', '2006-04-15'),
    J('Jens Cajuste', 2, 'MED', 'SWE', '1999-08-10'),
    J('Pablo Martínez', 18, 'MED', 'ESP', '1998-02-22'),
    J('Rafa Rodriguez', 14, 'MED', 'ESP', '2003-07-10'),
    J('Ramón Enríquez Rodríguez', 6, 'MED', 'ESP', '2001-04-19'),
    J('Adrián Niño', 21, 'DEL', 'ESP', '2004-06-19'),
    J('Chupete', 9, 'DEL', 'ESP', '2004-08-24'),
    J('David Larrubia', 10, 'MED', 'ESP', '2002-04-20'),
    J('Eneko Jauregi Escobar', 17, 'DEL', 'ESP', '1996-07-13'),
    J('Haitam Abaida', 7, 'DEL', 'MAR', '2002-06-01'),
    J('Joaquín Muñoz', 11, 'DEL', 'ESP', '1999-03-10'),
    J('Juan Cruz', 19, 'DEL', 'ESP', '2000-04-25'),
    J('Julen Lobete', 24, 'DEL', 'ESP', '2000-09-18'),
  ],
  cedidos: [],
  palmares: [
    { id: 'liga', nombre: 'Liga nacional', competiciones: [
      { nombre: 'Segunda División', titulos: 1, temporadas: ['1998-99'], nota: 'Subcampeón en 2007-08.' },
    ] },
    { id: 'supercopas', nombre: 'Supercopas nacionales', competiciones: [
      { nombre: 'Copa Presidente FEF', titulos: 1, temporadas: ['1940'] },
    ] },
    { id: 'europa', nombre: 'Competiciones europeas', competiciones: [
      { nombre: 'Copa Intertoto', titulos: 1, temporadas: ['2002'] },
    ] },
  ],

  notaClub: 'Datos institucionales, palmarés y goleadores tomados de Wikipedia (es), versión del 29 de noviembre de 2026, y entrenador de la tabla de equipos de la competición 2026-27 (7 de diciembre de 2026). Pendientes de contrastar con la web oficial del club.',
  equipaciones: [
    {
      tipo: 'local', temporada: '2026/27', fabricante: 'Hummel', colores: ['Celeste', 'Blanco', 'Azul marino'],
      descripcion: 'Rayas celestes y blancas con un sutil dibujo de olas en las franjas celestes. Cuello polo azul marino con inserto en V y ribete verde y morado en el cuello y los puños. Lleva el lema «Muy Noble» en el interior del cuello.',
      dibujo: { base: '#7fb8e6', patron: 'rayas-verticales', color2: '#ffffff', rayas: 6, remate: '#14264f' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/2026/05/new-malaga-26-27-home-kit.html' }],
      nota: 'Presentada el 24 de mayo de 2026. Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
    {
      tipo: 'visitante', temporada: '2026/27', fabricante: 'Hummel', colores: ['Rosa salmón', 'Crema', 'Granate'], disponible: 'A la venta desde el 6 de julio de 2026',
      descripcion: 'Base en rosa empolvado o salmón con mangas raglán crema y cuello en V con ribete granate. Los hombros llevan un mosaico geométrico en azul, naranja, rosa y blanco pastel. Rinde homenaje a la iglesia de San Juan Bautista con la inscripción «Muy Leal» en el interior del cuello.',
      dibujo: { base: '#f2a09a', remate: '#efe6cd' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/9248553487/malaga-26-27-la-liga-away-kit-released-tribute-to-church-of-san-juan-bautista.html' }],
      nota: 'Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
    {
      tipo: 'tercera', temporada: '2026/27', fabricante: 'Hummel', colores: ['Negro', 'Rosa'], disponible: 'A la venta desde el 3 de agosto de 2026 en la tienda oficial y en puntos de venta',
      descripcion: 'Mayormente negra con acentos rosa intenso en el escudo, el logotipo del pecho, los galones de los hombros y los gráficos del patrocinador. Un tenue estampado de texto recoge los nombres de los 103 municipios de la provincia de Málaga.',
      dibujo: { base: '#111111', remate: '#e65a9c' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/8761294181/malaga-cf-26-27-third-kit-released.html' }],
      nota: 'Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
  ],
  records: [
    { titulo: 'Jugador con más partidos', valor: '405 · Migueli', detalle: '13 temporadas en el club, según el anexo de Wikipedia (versión del 8 de enero de 2025).' },
    { titulo: 'Máximo goleador del Málaga CF', valor: 'Catanha', detalle: '53 goles (26 en Segunda y 24 en Primera) según El Español, 13 de mayo de 2026. No incluye la etapa del CD Málaga.' },
  ],
  notaGoleadores: 'Solo goles con el Málaga CF actual, creado tras la desaparición del CD Málaga: no se cuentan los de las etapas del Atlético Malagueño ni del CD Málaga. Cifras publicadas por El Español el 13 de mayo de 2026; la fuente no indica las competiciones que incluye cada una. Pendiente de contrastar con la web oficial del club.',
  goleadores: [
    { nombre: 'Catanha', nacionalidad: '', temporadas: '', goles: 53, nota: 'Dos temporadas: 26 goles en Segunda y 24 en Primera.' },
    { nombre: 'Salva Ballesta', nacionalidad: '', temporadas: '', goles: 50, nota: 'Tres temporadas y media.' },
    { nombre: 'Julio Dely Valdés', nacionalidad: '', temporadas: '', goles: 48, nota: 'Liga, Intertoto y Copa de la UEFA en tres temporadas.' },
    { nombre: 'Duda', nacionalidad: '', temporadas: '', goles: 38 },
    { nombre: 'Darío Silva', nacionalidad: '', temporadas: '', goles: 37 },
    { nombre: 'Basti', nacionalidad: '', temporadas: '', goles: 34, nota: 'Todos con el Málaga CF en Segunda B y Segunda; ninguno en Primera.' },
    { nombre: 'Antonio Hidalgo', nacionalidad: '', temporadas: '', goles: 29 },
    { nombre: 'Eliseu', nacionalidad: '', temporadas: '', goles: 27 },
    { nombre: 'Santa Cruz', nacionalidad: '', temporadas: '', goles: 27 },
    { nombre: 'Salomón Rondón', nacionalidad: '', temporadas: '', goles: 27 },
  ],
  mercado: {
    altas: [
      { nombre: 'Calero', club: 'Espanyol' },
      { nombre: 'Juan Cruz', club: 'Leganés', detalle: 'cedido' },
      { nombre: 'Carlos Dotor', club: 'Celta', detalle: 'cedido' },
      { nombre: 'Salinas', club: 'Espanyol', detalle: 'cedido' },
      { nombre: 'Arriaza', club: 'Málaga B' },
      { nombre: 'Pablo Martínez', club: 'Levante' },
      { nombre: 'Aznou', club: 'Everton', detalle: 'cedido' },
      { nombre: 'Berrocal', club: 'Getafe' },
      { nombre: 'Cajuste', club: 'Nápoles', detalle: 'cedido' },
    ],
    bajas: [
      { nombre: 'Víctor García', club: 'Ibiza' },
      { nombre: 'Gabilondo', club: 'Zaragoza' },
      { nombre: 'Brasanac', club: 'Destino no indicado' },
      { nombre: 'Luismi Sánchez', club: 'Retirado' },
      { nombre: 'Dorrio', club: 'Mirandés' },
      { nombre: 'Javi Montero', club: 'Leganés' },
      { nombre: 'Carlos Dotor', club: 'Celta', detalle: 'fin de cesión' },
      { nombre: 'Juanpe', club: 'Gamba Osaka' },
      { nombre: 'Dani Sánchez', club: 'Destino no indicado' },
      { nombre: 'Arriaza', club: 'Estepona', detalle: 'cedido' },
    ],
    fuente: 'Mercado de verano 2026 (cerrado el 1 de septiembre), según la prensa deportiva: Flashscore, «Los fichajes de LaLiga 26/27: altas y bajas de los clubes de Primera». Incluye regresos y finales de cesión; la fuente da a veces solo el apellido y no siempre indica el destino. Pendiente de contrastar con la web oficial del club.',
    actualizado: '2026-12-13',
  },
  actualizado: '2026-12-13',
  fuentes: [
    { nombre: 'football-data.org: LaLiga 2026-27 (equipos y plantillas)', url: 'https://www.football-data.org/', usado: 'plantilla: nombre, posición, fecha de nacimiento y nacionalidad (descargada el 7 de diciembre de 2026)' },
    { nombre: 'Web oficial de Málaga CF: plantilla', url: 'https://www.malagacf.com/', usado: 'dorsales, posiciones y nombres contrastados el 7 de diciembre de 2026' },
    { nombre: 'Wikipedia (es): Málaga Club de Fútbol', url: 'https://es.wikipedia.org/wiki/M%C3%A1laga_Club_de_F%C3%BAtbol', usado: 'datos institucionales, presidente, director deportivo y palmarés (versión del 29 de noviembre de 2026)' },
    { nombre: 'Wikipedia (es): Primera División de España 2026-27', url: 'https://es.wikipedia.org/wiki/Primera_Divisi%C3%B3n_de_Espa%C3%B1a_2026-27', usado: 'entrenador actual y cambios de entrenador de la temporada (versión del 7 de diciembre de 2026)' },
    { nombre: 'Wikipedia (es): Anexo:Estadísticas del Málaga Club de Fútbol', url: 'https://es.wikipedia.org/wiki/Anexo:Estad%C3%ADsticas_del_M%C3%A1laga_Club_de_F%C3%BAtbol', usado: 'Récords de partidos y goles (versión del 8 de enero de 2025)' },
    { nombre: 'El Español: La nómina histórica en la que se cuela Chupete con sus 24 goles con el Málaga CF', url: 'https://www.elespanol.com/malaga/deporte/malaga-c-f/20260513/nomina-historica-cuela-chupete-goles-malaga-cf/1003744242915_0.html', usado: 'Ranking de goleadores del Málaga CF (13 de mayo de 2026)' },
    { nombre: 'Flashscore: altas y bajas de los clubes de LaLiga 26/27', url: 'https://www.flashscore.es/noticias/futbol-laliga-ea-sports-los-fichajes-de-laliga-26-27-altas-y-bajas-de-los-clubes-de-primera/Qs0dtkMc/', usado: 'altas y bajas del mercado de verano 2026 (consultado el 13 de diciembre de 2026)' },
  ],
};

export default ficha;
