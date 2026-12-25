// Ficha de CA Osasuna (LALIGA EA SPORTS). Modelo completo: sevilla.ts.
// Estado: pendiente → en-revision → completa. Lo que está comentado aún no se ha verificado; la página lo muestra como «pendiente».
import type { FichaClub, Jugador } from './tipos';

const J = (nombre: string, dorsal: number | null, posicion: Jugador['posicion'], nacionalidad: string, nacimiento: string, extra: Partial<Jugador> = {}): Jugador =>
  ({ nombre, dorsal, posicion, nacionalidad, nacimiento, ...extra });

const ficha: FichaClub = {
  estado: 'en-revision',
  // frase: { texto: '', fuente: '' },   // opcional y desactivada por ahora: todas las cabeceras muestran la línea de liga y temporada
  nombreOficial: 'Club Atlético Osasuna',
  fundacion: '1919-05-31',
  ciudad: 'Pamplona',
  estadio: {
    nombre: 'El Sadar', capacidad: 23576, inauguracion: '1967-09-02',
    foto: { base: 'fotos/osasuna/estadio-panoramica', anchos: [1280, 1920, 2560], alt: 'Estadio El Sadar', foco: '50% 55%' },
  },
  presidente: 'Luis Sabalza',
  directorDeportivo: 'José Antonio Prieto «Cata»',
  entrenador: { nombre: 'Jagoba Arrasate', nota: 'En el cargo desde el 12 de octubre de 2026' },
  apodos: ['Gorriak', 'Rojillos'],
  colores: 'Rojo y Azul marino',

  notaPlantilla: 'Plantilla 2026/27: nombre, fecha de nacimiento y nacionalidad según football-data.org (descargada el 7 de diciembre de 2026), contrastados el 7 de diciembre de 2026 con la lista de jugadores de la web oficial de CA Osasuna, de donde salen los dorsales y la posición. Puede faltar algún jugador de la lista oficial (filial o recién llegado) cuya fecha de nacimiento no se ha podido verificar todavía. No incluye contratos ni capitán. Kike Barja: canterano y contrato hasta 2027-28 (web oficial del club, 1 de junio de 2026). Capitán, resto de canteranos y contratos: pendientes de fuente. Capitán: Kike Barja, según la web del club (31 de mayo de 2026); el club puede tener otros capitanes que no constan aquí.',
  plantilla: [
    J('Aitor Fernández', 13, 'POR', 'ESP', '1991-05-03'),
    J('Sergio Herrera', 1, 'POR', 'ESP', '1993-06-05'),
    J('Abel Bretones', 23, 'DEF', 'ESP', '2000-08-21'),
    J('Catena', 24, 'DEF', 'ESP', '1994-10-28'),
    J('Diego Rico', 15, 'DEF', 'ESP', '1993-02-23'),
    J('Flavien Boyomo', 22, 'DEF', 'CMR', '2001-10-07'),
    J('Iñigo Arguibide', 27, 'DEF', 'ESP', '2005-04-19'),
    J('Jorge Herrando', 5, 'DEF', 'ESP', '2001-02-28'),
    J('Rockson Yeboah', 48, 'DEF', 'GHA', '2004-08-02'),
    J('Valentin Rosier', 19, 'DEF', 'FRA', '1996-08-19'),
    J('Aimar Oroz', 10, 'MED', 'ESP', '2001-11-27'),
    J('Asier Osambela', 29, 'MED', 'ESP', '2004-02-08'),
    J('Iker Munoz', 8, 'MED', 'ESP', '2002-11-05'),
    J('Jon Moncayola', 7, 'MED', 'ESP', '1998-05-13'),
    J('Lucas Torró', 6, 'MED', 'ESP', '1994-07-19'),
    J('Moi Gómez', 16, 'MED', 'ESP', '1994-06-23'),
    J('Ante Budimir', 17, 'DEL', 'CRO', '1991-07-22'),
    J('Jonathan Dubasin', 21, 'DEL', 'ESP', '2000-02-02'),
    J('Kike Barja', 11, 'DEL', 'ESP', '1997-04-04', { capitan: true, canterano: true, contrato: 2028 }),
    J('Raúl', 9, 'DEL', 'ESP', '2000-11-03'),
    J('Raúl Moro', 18, 'DEL', 'ESP', '2002-12-05'),
    J('Romain Del Castillo', 20, 'MED', 'FRA', '1996-03-29'),
    J('Rubén García', 14, 'MED', 'ESP', '1993-07-14'),
  ],
  cedidos: [],
  palmares: [
    { id: 'liga', nombre: 'Liga nacional', competiciones: [
      { nombre: 'Segunda División', titulos: 5, temporadas: ['1935', '1953', '1956', '1961', '2019'], nota: 'Subcampeón en 1940 y 2000. La tabla de palmarés de Wikipedia da 5 títulos (incluye 1935) y otras secciones del mismo artículo hablan de 4. Cifra pendiente de verificar.' },
      { nombre: 'Tercera División', titulos: 6, temporadas: ['1932', '1948', '1949', '1969', '1975', '1977'] },
    ] },
    { id: 'otros', nombre: 'Otros títulos oficiales', competiciones: [
      { nombre: 'Campeonato de Euskal Herria', titulos: 3, temporadas: ['2021', '2023', '2025'], nota: 'Subcampeón en 2020 y 2024.' },
      { nombre: 'Campeonato de Navarra', titulos: 2, temporadas: ['1929', '1939'] },
    ] },
  ],
  notaGoleadores: 'Goles con el primer equipo según el anexo de Wikipedia (es) «Anexo:Estadísticas del Club Atlético Osasuna», versión del 6 de diciembre de 2026; el criterio de competiciones lo fija la propia fuente. En algunos jugadores el desglose de la fuente no suma el total: se indica en cada caso. Las cifras de jugadores aún en activo pueden haber cambiado. Pendiente de contrastar con la web oficial del club.',
  goleadores: [
    { nombre: 'Julián Vergara', nacionalidad: 'ESP', temporadas: '1932-43 (8)', goles: 240, golesTexto: '187–240*', nota: 'La tabla del anexo de Wikipedia da 240 goles, pero su texto habla de «más de 187 goles» y el desglose por competiciones suma 187. Cifra pendiente de verificar.' },
    { nombre: 'Sabino Andonegui', nacionalidad: 'ESP', temporadas: '1953-64 (11)', goles: 127, liga: 116, copa: 6, europa: 0, otros: 5 },
    { nombre: 'José Manuel Echeverria', nacionalidad: 'ESP', temporadas: '1977-87 (10)', goles: 107, liga: 93, copa: 13, europa: 0, otros: 1 },
    { nombre: 'Patxi Iriguíbel', nacionalidad: 'ESP', temporadas: '1973-85 (9)', goles: 103, liga: 88, copa: 15, europa: 0, otros: 0 },
    { nombre: 'Ante Budimir', nacionalidad: 'CRO', temporadas: '2020-presente', goles: 99, liga: 91, copa: 7, europa: 1, otros: 0 },
    { nombre: 'José Ángel Ziganda', nacionalidad: 'ESP', temporadas: '1987-91 y 98-01 (5)', goles: 63, liga: 54, copa: 9, europa: 0, otros: 0 },
    { nombre: 'Roberto Torres', nacionalidad: 'ESP', temporadas: '2011-23 (12)', goles: 60, liga: 58, copa: 2, europa: 0, otros: 0 },
    { nombre: 'Martín Monreal', nacionalidad: 'ESP', temporadas: '1979-88 (9)', goles: 60, nota: 'La fuente no detalla todo el desglose (suma 34 de 60 goles).' },
    { nombre: 'Jan Urban', nacionalidad: 'POL', temporadas: '1989-94 (5)', goles: 58, nota: 'La fuente no detalla todo el desglose (suma 45 de 58 goles).' },
  ],
  records: [
    { titulo: 'Máximo goleador histórico', valor: 'Julián Vergara', detalle: 'La tabla del anexo de Wikipedia le da 240 goles (1932-43), pero su texto habla de «más de 187» y el desglose suma 187. Cifra pendiente de verificar.' },
    { titulo: 'Jugador con más partidos', valor: '513 · Patxi Puñal', detalle: '1997-2014 (15). Todas las competiciones oficiales según el anexo de Wikipedia (versión del 6 de diciembre de 2026).' },
  ],

  notaClub: 'Datos institucionales, palmarés y goleadores tomados de Wikipedia (es), versión del 6 de diciembre de 2026, y entrenador de la tabla de equipos de la competición 2026-27 (7 de diciembre de 2026). Pendientes de contrastar con la web oficial del club. Directiva y cuerpo técnico: datos de la web oficial del club (13 de diciembre de 2026); la lista oficial puede no incluir a todo el personal.',
  equipaciones: [
    {
      tipo: 'local', temporada: '2026/27', fabricante: 'Macron', colores: ['Rojo', 'Azul marino'],
      descripcion: 'Camiseta roja intensa con un relieve inspirado en un mosaico histórico, cuello polo y puños azul marino, pantalón azul marino y medias negras. Homenajea el mosaico que pavimentó la Plaza del Castillo de Pamplona entre 1946 y 2001.',
      dibujo: { base: '#c8102e', remate: '#14264f' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/9482991806/osasuna-26-27-home-kit-released.html' }],
      nota: 'Presentada el 3 de julio de 2026. Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
    {
      tipo: 'visitante', temporada: '2026/27', fabricante: 'Macron', colores: ['Blanco crema', 'Azul pastel', 'Azul marino'], disponible: 'A la venta desde el 16 de julio de 2026',
      descripcion: 'Camiseta blanco crema con una banda azul pastel en el pecho, cuello redondo azul marino y puños de dibujo geométrico. Lleva en relieve una estrella de varias puntas tomada del mosaico del suelo del quiosco de la Plaza del Castillo.',
      dibujo: { base: '#f1ead6', remate: '#a9c7ec' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/7133671010/osasuna-26-27-away-kit-released-tribute-to-plaza-del-castillo.html' }],
      nota: 'Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
    {
      tipo: 'tercera', temporada: '2026/27', fabricante: 'Macron', nombreDiseno: 'Homenaje a los orígenes del club', colores: ['Negro', 'Gris antracita'], disponible: 'A la venta desde el 21 de julio de 2026',
      descripcion: 'Camiseta mayormente negra con ribete gris antracita en el cuello, los hombros y las mangas, un relieve de cubos geométricos y arcos grises en los puños que aluden a los soportales de Pamplona. Homenaje a los orígenes del club, fundado en 1920.',
      dibujo: { base: '#111111', remate: '#3b3e44' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/1154762505/osasuna-26-27-third-kit-released-tribute-to-club-s-origins.html' }, { nombre: 'Football Kit Archive: CA Osasuna 2026-27 tercera', url: 'https://www.footballkitarchive.com/ca-osasuna-2026-27-third-kit-497822/' }],
      nota: 'Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
  ],
  mercado: {
    altas: [
      { nombre: 'Luis Miguel Ramis', club: 'Origen no indicado', detalle: 'entrenador; destituido el 12 de octubre de 2026' },
      { nombre: 'Dubasin', club: 'Sporting de Gijón' },
      { nombre: 'Sheraldo Becker', club: 'Mainz', detalle: 'regresa de cesión' },
      { nombre: 'Rockson Yeboah', club: 'Goteborg' },
      { nombre: 'Del Castillo', club: 'Brest' },
    ],
    bajas: [
      { nombre: 'Alessio Lisci', club: 'Destino no indicado', detalle: 'entrenador' },
      { nombre: 'Juan Cruz', club: 'Oviedo' },
      { nombre: 'Víctor Muñoz', club: 'Liverpool' },
      { nombre: 'Javi Galán', club: 'Celta' },
      { nombre: 'Sheraldo Becker', club: 'Mainz' },
      { nombre: 'Iker Benito', club: 'Querétaro' },
    ],
    fuente: 'Mercado de verano 2026 (cerrado el 1 de septiembre), según la prensa deportiva: Flashscore, «Los fichajes de LaLiga 26/27: altas y bajas de los clubes de Primera». Incluye regresos y finales de cesión; la fuente da a veces solo el apellido y no siempre indica el destino. Pendiente de contrastar con la web oficial del club.',
    actualizado: '2026-12-13',
  },
  directiva: [
    { nombre: 'César Muniáin Irurita', cargo: 'Vicepresidente primero' },
    { nombre: 'José Andrés Burguete Torres', cargo: 'Vicepresidente segundo' },
    { nombre: 'Josetxo Pérez de Zabalza Torrano', cargo: 'Tesorero' },
    { nombre: 'Miguel Salcedo Arrondo', cargo: 'Directivo' },
    { nombre: 'Ignacio Busto Basarte', cargo: 'Directivo' },
  ],
  cuerpoTecnico: [
    { nombre: 'Bittor Alkiza', cargo: 'Segundo entrenador' },
    { nombre: 'Darko Brasanac', cargo: 'Asistente' },
    { nombre: 'Iñaki Ibáñez', cargo: 'Delegado' },
    { nombre: 'Ramón Alturo', cargo: 'Analista' },
    { nombre: 'Jon Orradre', cargo: 'Analista auxiliar' },
  ],
  actualizado: '2026-12-13',
  fuentes: [
    { nombre: 'CA Osasuna: Kike Barja renueva hasta 2027-28', url: 'https://www.osasuna.es/en/pressconference-kikebarja', usado: 'canterano, capitán (el club lo llama «capitán» el 31-may-2026) y contrato hasta 2027-28' },
    { nombre: 'football-data.org: LaLiga 2026-27 (equipos y plantillas)', url: 'https://www.football-data.org/', usado: 'plantilla: nombre, posición, fecha de nacimiento y nacionalidad (descargada el 7 de diciembre de 2026)' },
    { nombre: 'Web oficial de CA Osasuna: plantilla', url: 'https://www.osasuna.es/', usado: 'dorsales, posiciones y nombres contrastados el 7 de diciembre de 2026' },
    { nombre: 'Wikipedia (es): Club Atlético Osasuna', url: 'https://es.wikipedia.org/wiki/Club_Atl%C3%A9tico_Osasuna', usado: 'datos institucionales, presidente, director deportivo y palmarés (versión del 6 de diciembre de 2026)' },
    { nombre: 'Wikipedia (es): Primera División de España 2026-27', url: 'https://es.wikipedia.org/wiki/Primera_Divisi%C3%B3n_de_Espa%C3%B1a_2026-27', usado: 'entrenador actual y cambios de entrenador de la temporada (versión del 7 de diciembre de 2026)' },
    { nombre: 'Wikipedia (es): Anexo:Estadísticas del Club Atlético Osasuna', url: 'https://es.wikipedia.org/wiki/Anexo:Estad%C3%ADsticas_del_Club_Atl%C3%A9tico_Osasuna', usado: 'goleadores históricos (versión del 6 de diciembre de 2026)' },
    { nombre: 'Comuniate: Osasuna destituye a Ramis y confirma a Jagoba Arrasate', url: 'https://www.comuniate.com/noticias/38397/osasuna-sacude-su-banquillo-destituye-a-ramis-y-confirma-el-esperado-regreso-de-jagoba-arrasate', usado: 'nombramiento del entrenador el 12 de octubre de 2026 y contrato hasta el 30 de junio de 2029' },
    { nombre: 'Wikipedia (es): Anexo:Estadísticas del Club Atlético Osasuna', url: 'https://es.wikipedia.org/wiki/Anexo:Estad%C3%ADsticas_del_Club_Atl%C3%A9tico_Osasuna', usado: 'Récords de partidos y goles (versión del 6 de diciembre de 2026)' },
    { nombre: 'Flashscore: altas y bajas de los clubes de LaLiga 26/27', url: 'https://www.flashscore.es/noticias/futbol-laliga-ea-sports-los-fichajes-de-laliga-26-27-altas-y-bajas-de-los-clubes-de-primera/Qs0dtkMc/', usado: 'altas y bajas del mercado de verano 2026 (consultado el 13 de diciembre de 2026)' },
    { nombre: 'Web oficial de CA Osasuna: Junta Directiva', url: 'https://www.osasuna.es/junta-directiva', usado: 'junta directiva (13 de diciembre de 2026)' },
    { nombre: 'Web oficial de CA Osasuna: Cuerpo técnico', url: 'https://www.osasuna.es/cuerpo-tecnico', usado: 'cuerpo técnico del primer equipo (13 de diciembre de 2026)' },
  ],
};

export default ficha;
