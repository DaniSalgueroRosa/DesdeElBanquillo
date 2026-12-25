// Ficha de Atlético de Madrid (LALIGA EA SPORTS). Modelo completo: sevilla.ts.
// Cada dato sale de las fuentes de `fuentes`; lo que no se ha podido verificar queda fuera o con nota. No se inventa ninguna cifra.
// Estado: en revisión; pendiente de noticias y de revisar la lista oficial de la primera plantilla cuando la web del club responda.
import type { FichaClub, Jugador } from './tipos';

const J = (nombre: string, dorsal: number | null, posicion: Jugador['posicion'], nacionalidad: string, nacimiento: string, extra: Partial<Jugador> = {}): Jugador =>
  ({ nombre, dorsal, posicion, nacionalidad, nacimiento, ...extra });

const ficha: FichaClub = {
  estado: 'en-revision',
  // Sin frase por ahora (decisión de Dani, 6-dic-2026): la cabecera muestra «LALIGA EA SPORTS · Temporada 2026-27».
  nombreOficial: 'Club Atlético de Madrid, S. A. D.',
  fundacion: '1903-04-26',
  ciudad: 'Madrid',
  estadio: {
    nombre: 'Riyadh Air Metropolitano', capacidad: 70692, inauguracion: '2017-09-16',
    foto: { base: 'fotos/atletico/estadio-panoramica', anchos: [1280, 1920, 2560], alt: 'Estadio Riyadh Air Metropolitano', foco: '50% 55%' },
  },
  presidente: 'Enrique Cerezo',
  directorDeportivo: 'Mateu Alemany',
  entrenador: { nombre: 'Diego Pablo Simeone' },
  apodos: ['Atléticos', 'Colchoneros', 'Indios', 'Rojiblancos'],
  rival: 'real-madrid',

  notaPlantilla: 'Plantilla 2026/27 según Wikipedia (revisión del 30 de noviembre de 2026): dorsales, contratos y procedencias salen de ahí. Se han corregido cuatro fechas de nacimiento con las fichas oficiales del club y de LALIGA: Arnau Ortiz (la plantilla de Wikipedia traía una fecha imposible), Johnny Cardoso, Alexander Sørloth y Julián Álvarez; la de Rodrigo Mendoza coincide con LALIGA. Contratos de Julián Álvarez (2030) y de Koke (2027) confirmados por la web del club. Jonathan David está cedido por la Juventus hasta final de temporada, según el club (la opción de compra de 25 millones que cuenta la prensa no figura en su comunicado). Posiciones según Wikipedia, salvo Arnau Ortiz, que para el club y LALIGA es centrocampista. Las cesiones a Eyüpspor, Benfica, Elche (confirmada por AFP), Deportivo y Hajduk Split son las que da Wikipedia. No se ha podido abrir la lista oficial de la primera plantilla en la web del club.',
  plantilla: [
    J('Juan Musso', 1, 'POR', 'ARG', '1994-05-06', { procedencia: 'Atalanta', contrato: 2028 }),
    J('Jan Oblak', 13, 'POR', 'SVN', '1993-01-07', { procedencia: 'Benfica', contrato: 2028 }),
    J('Salvador Esquivel', 25, 'POR', 'ESP', '2005-09-30', { canterano: true, contrato: 2029 }),
    J('Marcos Llorente', 14, 'DEF', 'ESP', '1995-01-30', { procedencia: 'Real Madrid', contrato: 2027 }),
    J('Dávid Hancko', 17, 'DEF', 'SVK', '1997-12-13', { procedencia: 'Feyenoord', contrato: 2030 }),
    J('Marc Pubill', 18, 'DEF', 'ESP', '2003-06-20', { procedencia: 'Almería', contrato: 2030 }),
    J('Cuti Romero', 21, 'DEF', 'ARG', '1998-04-27', { procedencia: 'Tottenham Hotspur', contrato: 2031 }),
    J('Alejandro Grimaldo', 22, 'DEF', 'ESP', '1995-09-20', { procedencia: 'Bayer Leverkusen', contrato: 2030 }),
    J('Robin Le Normand', 24, 'DEF', 'ESP', '1996-11-11', { procedencia: 'Real Sociedad', contrato: 2029 }),
    J('Dani Martínez', 30, 'DEF', 'ESP', '2004-05-05', { canterano: true, contrato: 2030 }),
    J('Obed Vargas', 3, 'MED', 'MEX', '2005-08-05', { procedencia: 'Seattle Sounders', contrato: 2030 }),
    J('Rodrigo Mendoza', 4, 'MED', 'ESP', '2005-03-15', { procedencia: 'Elche', contrato: 2031 }),
    J('Johnny Cardoso', 5, 'MED', 'USA', '2001-09-20', { procedencia: 'Real Betis', contrato: 2030 }),
    J('Koke', 6, 'MED', 'ESP', '1992-01-08', { capitan: true, canterano: true, contrato: 2027 }),
    J('Lee Kang-in', 7, 'MED', 'KOR', '2001-02-19', { procedencia: 'Paris Saint-Germain', contrato: 2031 }),
    J('Pablo Barrios', 8, 'MED', 'ESP', '2003-06-15', { canterano: true, contrato: 2028 }),
    J('Álex Baena', 10, 'MED', 'ESP', '2001-07-20', { procedencia: 'Villarreal', contrato: 2030 }),
    J('Morten Hjulmand', 23, 'MED', 'DEN', '1999-06-25', { procedencia: 'Sporting CP', contrato: 2031 }),
    J('Arnau Ortiz', 16, 'MED', 'ESP', '2001-10-29', { canterano: true, contrato: 2028 }),
    J('Alexander Sørloth', 9, 'DEL', 'NOR', '1995-12-05', { procedencia: 'Villarreal', contrato: 2029 }),
    J('Ademola Lookman', 11, 'DEL', 'NGA', '1997-10-20', { procedencia: 'Atalanta', contrato: 2030 }),
    J('Jonathan David', 15, 'DEL', 'CAN', '2000-01-14', { cedidoDe: 'Juventus' }),
    J('Julián Álvarez', 19, 'DEL', 'ARG', '2000-01-31', { procedencia: 'Manchester City', contrato: 2030 }),
    J('Giuliano Simeone', 20, 'DEL', 'ARG', '2002-12-18', { canterano: true, contrato: 2028 }),
  ],
  cedidos: [
    J('Horațiu Moldovan', null, 'POR', 'ROU', '1998-01-20', { cedidoA: 'Eyüpspor' }),
    J('Clément Lenglet', null, 'DEF', 'FRA', '1995-06-17', { cedidoA: 'Benfica' }),
    J('José María Giménez', null, 'DEF', 'URU', '1995-01-20', { cedidoA: 'RC Deportivo' }),
    J('Thomas Lemar', null, 'MED', 'FRA', '1995-11-12', { cedidoA: 'Elche' }),
    J('Carlos Martín', null, 'DEL', 'ESP', '2002-04-22', { cedidoA: 'Hajduk Split' }),
  ],

  palmares: [
    { id: 'liga', nombre: 'Liga nacional', competiciones: [
      { nombre: 'Primera División', titulos: 11, temporadas: ['1939-40', '1940-41', '1949-50', '1950-51', '1965-66', '1969-70', '1972-73', '1976-77', '1995-96', '2013-14', '2020-21'], cuenta: true, nota: 'Subcampeón diez veces; la última, en 2018-19' },
      { nombre: 'Segunda División', titulos: 1, temporadas: ['2001-02'], nota: 'Campeón de Segunda' },
    ] },
    { id: 'copas', nombre: 'Copas nacionales', competiciones: [
      { nombre: 'Copa del Rey', titulos: 10, temporadas: ['1959-60', '1960-61', '1964-65', '1971-72', '1975-76', '1984-85', '1990-91', '1991-92', '1995-96', '2012-13'], cuenta: true, nota: 'Subcampeón diez veces; la última final perdida es la de 2026' },
    ] },
    { id: 'supercopas', nombre: 'Supercopas nacionales', competiciones: [
      { nombre: 'Supercopa de España', titulos: 2, temporadas: ['1985', '2014'], cuenta: true, nota: 'Subcampeón en 1991, 1992, 1996, 2013 y 2020' },
      { nombre: 'Copa Eva Duarte', titulos: 1, temporadas: ['1951'], nota: 'Torneo predecesor de la Supercopa de España; no suma en el total del resumen' },
      { nombre: 'Copa Presidente de la Federación', titulos: 1, temporadas: ['1941-47'], nota: 'Torneo predecesor de la Supercopa de España; no suma en el total del resumen' },
    ] },
    { id: 'europa', nombre: 'Competiciones europeas', competiciones: [
      { nombre: 'UEFA Europa League (Copa de la UEFA)', titulos: 3, temporadas: ['2009-10', '2011-12', '2017-18'], cuenta: true },
      { nombre: 'Supercopa de Europa', titulos: 3, temporadas: ['2010', '2012', '2018'], cuenta: true },
      { nombre: 'Recopa de Europa', titulos: 1, temporadas: ['1961-62'], cuenta: true, nota: 'Subcampeón en 1962-63 y 1985-86' },
    ] },
    { id: 'internacional', nombre: 'Competiciones internacionales', competiciones: [
      { nombre: 'Copa Intercontinental', titulos: 1, temporadas: ['1974'], nota: 'La jugó como representante de Europa porque el campeón, el Bayern, declinó. No suma en el total del resumen, que cuenta solo Liga, Copa, Supercopa y competiciones europeas' },
    ] },
    { id: 'otros', nombre: 'Otros títulos oficiales', competiciones: [
      { nombre: 'Campeonato Regional Centro / Campeonato de Madrid', titulos: 4, temporadas: ['1921', '1925', '1928', '1940'], nota: 'Subcampeón trece veces' },
      { nombre: 'Copa Federación Centro', titulos: 1, temporadas: ['1941'], nota: 'Subcampeón cuatro veces' },
    ] },
  ],

  notaGoleadores: 'Goles oficiales con el primer equipo en todas las competiciones, sin amistosos. Datos del anexo de Wikipedia (revisión del 4 de noviembre de 2026); las columnas suman el total de cada jugador. El artículo principal del club en Wikipedia aún da cifras anteriores para Griezmann.',
  goleadores: [
    { nombre: 'Antoine Griezmann', nacionalidad: 'FRA', temporadas: '2014-26 (10)', goles: 212, liga: 143, copa: 21, europa: 46, otros: 2, partidos: 501, nota: 'Superó a Luis Aragonés como máximo goleador histórico el 10 de enero de 2024. El artículo principal de Wikipedia aún da 200 goles en 490 partidos. Se despidió del Metropolitano en mayo de 2026.' },
    { nombre: 'Luis Aragonés', nacionalidad: 'ESP', temporadas: '1964-74 (10)', goles: 172, liga: 123, copa: 22, europa: 19, otros: 8, partidos: 368 },
    { nombre: 'Adrián Escudero', nacionalidad: 'ESP', temporadas: '1945-58 (13)', goles: 169, liga: 150, copa: 17, otros: 2, partidos: 330 },
    { nombre: 'Paco Campos', nacionalidad: 'ESP', temporadas: '1939-48 (9)', goles: 154, liga: 120, copa: 24, otros: 10, partidos: 248, nota: 'En «otros» se incluyen 9 goles del Campeonato Regional y 1 de la Copa Presidente.' },
    { nombre: 'José Eulogio Gárate', nacionalidad: 'ESP', temporadas: '1966-77 (11)', goles: 134, liga: 109, copa: 14, europa: 6, otros: 5, partidos: 325, nota: 'El anexo le marca con una bandera mixta hispano-argentina.' },
    { nombre: 'Fernando Torres', nacionalidad: 'ESP', temporadas: '2000-18 (11)', goles: 129, liga: 109, copa: 14, europa: 4, otros: 2, partidos: 404, nota: 'En Liga se incluyen 7 goles en Segunda División.' },
    { nombre: 'Joaquín Peiró', nacionalidad: 'ESP', temporadas: '1955-63 (8)', goles: 128, liga: 95, copa: 21, europa: 12, partidos: 219 },
    { nombre: 'Adelardo Rodríguez', nacionalidad: 'ESP', temporadas: '1959-76 (17)', goles: 112, liga: 73, copa: 25, europa: 9, otros: 5, partidos: 550, nota: 'Algunas fuentes le dan un gol más. El artículo principal de Wikipedia habla de 553 partidos.' },
    { nombre: 'Julio Elícegui', nacionalidad: 'ESP', temporadas: '1933-40 (4)', goles: 110, liga: 56, copa: 10, otros: 44, partidos: 129, nota: 'En Liga se incluyen 15 goles en Segunda División; los 44 de «otros» son del Campeonato Regional.' },
    { nombre: 'Enrique Collar', nacionalidad: 'ESP', temporadas: '1953-69 (16)', goles: 105, liga: 71, copa: 22, europa: 12, partidos: 468 },
  ],

  records: [
    { titulo: 'Máximo goleador histórico', valor: 'Antoine Griezmann · 212', detalle: 'Goles en 501 partidos oficiales entre 2014 y 2026, según el anexo de Wikipedia de noviembre de 2026.', nota: 'El artículo principal de Wikipedia da 200 goles; se usa la cifra del anexo, más reciente.' },
    { titulo: 'Jugador con más partidos', valor: 'Koke · más de 740', detalle: 'Capitán y canterano; renovó hasta el 30 de junio de 2027 para afrontar su decimoctava temporada en el primer equipo. Flashscore daba 740 partidos al renovar, en julio de 2026.', nota: 'La web del club no publica la cifra actualizada en lo que se ha podido consultar.' },
    { titulo: 'Más títulos como jugador', valor: 'Adelardo Rodríguez · 10', detalle: 'Según la web oficial del club, Koke se sitúa solo por detrás de Adelardo en títulos con el Atlético. Adelardo jugó 17 temporadas (1959-76).' },
    { titulo: 'Récord de asistencia al estadio', valor: '70.514 espectadores', detalle: 'En el Riyadh Air Metropolitano, según la web oficial del club (sin fecha ni partido indicados en la fuente).' },
    { titulo: 'Finales de la Copa de Europa / Champions League', valor: '3, todas perdidas', detalle: 'Subcampeón en 1974, 2014 y 2016.' },
    { titulo: 'Clasificación histórica de Primera División', valor: '3.º', detalle: 'Tercer puesto desde 2016, tras recuperarlo (lo había perdido en 2001), según el artículo de Wikipedia.', nota: 'El artículo no indica la fecha de ese dato.' },
  ],
  noticias: [],

  equipaciones: [
    {
      tipo: 'local', temporada: '2026/27', fabricante: 'Nike', colores: ['Blanco', 'Rojo', 'Azul oscuro'],
      descripcion: 'Las clásicas rayas rojiblancas, que el club presenta como un homenaje a sus rayas icónicas llevadas «un paso más allá». Añade detalles en azul oscuro. Según Footy Headlines, se inspira en la Fuente de Neptuno de Madrid y se completa con pantalón y medias azules.',
      disponible: 'Desde el 29 de junio de 2026',
      dibujo: { base: '#ffffff', patron: 'rayas-verticales', color2: '#c8102e', rayas: 5, remate: '#1c3f94' },
      fuentes: [
        { nombre: 'Atlético de Madrid', url: 'https://www.atleticodemadrid.com/noticias/primera-equipacion-del-atletico-de-madrid-temporada-2026-27' },
        { nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/es/se-produce-la-filtracion-de-los-colores-de-la-camiseta-local-del-atletico-de-madrid-26-27.html' },
      ],
    },
    {
      tipo: 'visitante', temporada: '2026/27', fabricante: 'Nike', nombreDiseno: 'El latido de Madrid', colores: ['Negro', 'Verde Volt'],
      descripcion: 'Camiseta negra con detalles en verde fluorescente (Volt) en el escudo, los dorsales, el logotipo de Nike y las líneas de las mangas, y un sutil estampado geométrico. Nace bajo el concepto «El latido de Madrid», un homenaje a la noche de la ciudad. Se estrenó el 24 de mayo de 2026 ante el Villarreal, en el último partido liguero de la temporada 2025/26.',
      disponible: 'Desde el 18 de mayo de 2026',
      dibujo: { base: '#111111', remate: '#c6ff1a' },
      fuentes: [
        { nombre: 'Atlético de Madrid', url: 'https://www.atleticodemadrid.com/noticias/presentamos-nuestra-segunda-equipacion-de-la-temporada-2026-27' },
        { nombre: 'El Gol Digital', url: 'https://www.elgoldigital.com/futbol/atletico-de-madrid/segunda-camiseta-negra-volt-2026-27/' },
        { nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/es/exclusiva-la-camiseta-visitante-del-atletico-de-madrid-26-27-sera-negra-y-volt.html' },
      ],
    },
    {
      tipo: 'tercera', temporada: '2026/27', fabricante: 'Nike', colores: ['Gris', 'Rojo', 'Azul'],
      descripcion: 'Camiseta gris con seis franjas horizontales en rojo y azul; el pantalón y las medias también son grises, según el club. Footy Headlines la describe como un diseño de inspiración noventera sobre un gris apagado («Light Pumice»). Se estrenó el 5 de septiembre de 2026 en San Mamés, contra el Athletic Club.',
      nota: 'La ilustración no reproduce las seis franjas rojas y azules.',
      dibujo: { base: '#c9c9c3', remate: '#c8102e' },
      fuentes: [
        { nombre: 'Atlético de Madrid', url: 'https://www.atleticodemadrid.com/noticias/presentamos-nuestra-tercera-equipacion-de-la-temporada-2026-27' },
        { nombre: 'El Gol Digital', url: 'https://www.elgoldigital.com/futbol/atletico-de-madrid/atletico-madrid-tercera-equipacion-gris-athletic-san-mames-laliga-2026/' },
        { nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/es/7044/presentada-la-tercera-camiseta-pre-partido-del-atletico-de-madrid-para-la-temporada-26-27.html' },
      ],
    },
  ],

  notaClub: 'Nombre, año de fundación, aforo, presidente (Enrique Cerezo) y entrenador (Diego Pablo Simeone) contrastados con la web oficial del club y con LALIGA. La fecha exacta de fundación, el 26 de abril de 1903, sale de Wikipedia. Mateu Alemany es, según el club, director de Fútbol Profesional Masculino desde el 7 de octubre de 2025, dentro del equipo de Carlos Bucero, director general de Fútbol. El club ha publicado aforos distintos en varias noticias (70.460, 70.692 y 70.813); aquí se usa 70.692, el de su web del estadio. Las fotos de los jugadores están pendientes. Directiva y cuerpo técnico: datos de la web oficial del club (13 de diciembre de 2026); la lista oficial puede no incluir a todo el personal.',
  mercado: {
    altas: [
      { nombre: 'Cuti Romero', club: 'Tottenham' },
      { nombre: 'Grimaldo', club: 'Bayer Leverkusen' },
      { nombre: 'Hjulmand', club: 'Sporting de Lisboa' },
      { nombre: 'Kang-in Lee', club: 'PSG' },
      { nombre: 'Carlos Martín', club: 'Rayo', detalle: 'regresa de cesión' },
      { nombre: 'Moldovan', club: 'Oviedo', detalle: 'regresa de cesión' },
      { nombre: 'Lemar', club: 'Girona', detalle: 'regresa de cesión' },
      { nombre: 'Arnau Ortiz', club: 'Atlético de Madrid B' },
      { nombre: 'Jonathan David', club: 'Juventus', detalle: 'cedido' },
      { nombre: 'Esquivel', club: 'Atlético de Madrid B' },
      { nombre: 'Dani Martínez', club: 'Atlético de Madrid B' },
    ],
    bajas: [
      { nombre: 'Griezmann', club: 'Orlando' },
      { nombre: 'Lenglet', club: 'Benfica' },
      { nombre: 'Julio Díaz', club: 'Sevilla' },
      { nombre: 'Nico González', club: 'Juventus', detalle: 'fin de cesión' },
      { nombre: 'Moldovan', club: 'Eyüpspor', detalle: 'cedido' },
      { nombre: 'Javi Morcillo', club: 'Elche' },
      { nombre: 'Nahuel Molina', club: 'Roma' },
      { nombre: 'Matteo Ruggeri', club: 'Aston Villa' },
      { nombre: 'Boñar', club: 'Girona' },
      { nombre: 'Iker Luque', club: 'Racing de Santander' },
      { nombre: 'Lemar', club: 'Elche', detalle: 'cedido' },
    ],
    fuente: 'Mercado de verano 2026 (cerrado el 1 de septiembre), según la prensa deportiva: Flashscore, «Los fichajes de LaLiga 26/27: altas y bajas de los clubes de Primera». Incluye regresos y finales de cesión; la fuente da a veces solo el apellido y no siempre indica el destino. Pendiente de contrastar con la web oficial del club.',
    actualizado: '2026-12-13',
  },
  directiva: [
    { nombre: 'Miguel Ángel Gil', cargo: 'Consejero delegado' },
    { nombre: 'Antoine Bonnier', cargo: 'Consejero' },
    { nombre: 'Robert Givone', cargo: 'Consejero' },
    { nombre: 'Tristram Leach', cargo: 'Consejero' },
    { nombre: 'Jim Miller', cargo: 'Consejero' },
    { nombre: 'Sam Porter', cargo: 'Consejero' },
    { nombre: 'Amit Singh', cargo: 'Consejero' },
    { nombre: 'Javier Valle', cargo: 'Consejero' },
    { nombre: 'Antonio Vázquez-Guillén', cargo: 'Consejero' },
    { nombre: 'David Villa', cargo: 'Consejero' },
    { nombre: 'Pablo Jiménez de Parga', cargo: 'Secretario del Consejo' },
  ],
  actualizado: '2026-12-07',
  fuentes: [
    { nombre: 'Wikipedia (es): Club Atlético de Madrid', url: 'https://es.wikipedia.org/wiki/Club_Atl%C3%A9tico_de_Madrid', usado: 'Plantilla 2026-27, cedidos, palmarés y datos del club (revisión del 30 de noviembre de 2026)' },
    { nombre: 'Wikipedia (es): Máximos goleadores del Club Atlético de Madrid', url: 'https://es.wikipedia.org/wiki/Anexo:M%C3%A1ximos_goleadores_del_Club_Atl%C3%A9tico_de_Madrid', usado: 'Ranking de goleadores con desglose por competición y partidos (revisión del 4 de noviembre de 2026)' },
    { nombre: 'Atlético de Madrid: foto oficial 2026/27', url: 'https://www.atleticodemadrid.com/noticias/atleti-2026-27-2', usado: 'Enrique Cerezo como presidente y Diego Pablo Simeone como entrenador' },
    { nombre: 'Atlético de Madrid: así han comenzado la temporada nuestros nuevos jugadores', url: 'https://www.atleticodemadrid.com/noticias/asi-han-comenzado-la-temporada-nuestros-nuevos-jugadores', usado: 'Altas del verano de 2026 y jugadores de la Academia con ficha del primer equipo' },
    { nombre: 'Atlético de Madrid: ficha de Arnau Ortiz', url: 'https://www.atleticodemadrid.com/jugadores/arnau-ortiz-sanchez-2026-2027', usado: 'Fecha de nacimiento (29-10-2001), dorsal 16 y demarcación' },
    { nombre: 'Atlético de Madrid: ficha de Johnny Cardoso', url: 'https://www.atleticodemadrid.com/jugadores/jo-o-lucas-de-souza-cardoso-2026-2027', usado: 'Fecha de nacimiento (20-09-2001)' },
    { nombre: 'LALIGA: ficha de Rodrigo Mendoza', url: 'https://www.laliga.com/jugador/rodrigo-mendoza', usado: 'Fecha de nacimiento (15-03-2005)' },
    { nombre: 'LALIGA: ficha de Alexander Sørloth', url: 'https://www.laliga.com/jugador/alexander-sorloth', usado: 'Fecha de nacimiento (05-12-1995)' },
    { nombre: 'LALIGA: ficha de Julián Álvarez', url: 'https://www.laliga.com/jugador/julian-alvarez', usado: 'Fecha de nacimiento (31-01-2000)' },
    { nombre: 'Atlético de Madrid: Bienvenido, Julián Alvarez', url: 'https://www.atleticodemadrid.com/noticias/bienvenido-julian-alvarez', usado: 'Contrato hasta 2030' },
    { nombre: 'Atlético de Madrid: Bienvenido, Jonathan David', url: 'https://www.atleticodemadrid.com/noticias/bienvenido-jonathan-david', usado: 'Cesión desde la Juventus para la temporada 2026/27' },
    { nombre: 'Atlético de Madrid: Koke seguirá defendiendo los colores', url: 'https://www.atleticodemadrid.com/noticias/koke-seguira-defendiendo-los-colores-del-atletico-de-madrid-la-proxima-temporada', usado: 'Renovación de Koke hasta el 30 de junio de 2027 y su decimoctava temporada' },
    { nombre: 'Atlético de Madrid: Mateu Alemany, nuevo director de Fútbol Profesional Masculino', url: 'https://www.atleticodemadrid.com/noticias/mateu-alemany-nuevo-director-de-futbol-profesional-masculino', usado: 'Cargo de Mateu Alemany (7 de octubre de 2025)' },
    { nombre: 'Atlético de Madrid: el estadio', url: 'https://www.atleticodemadrid.com/atm/proyecto', usado: 'Aforo de 70.692 espectadores' },
    { nombre: 'Atlético de Madrid: récord de asistencia', url: 'https://www.atleticodemadrid.com/civitasmetropolitano', usado: 'Récord de asistencia al estadio (70.514 espectadores)' },
    { nombre: 'Flashscore: Koke renueva con el Atlético', url: 'https://www.flashscore.es/noticias/futbol-laliga-ea-sports-oficial-koke-renueva-con-el-atletico-de-madrid/6aIvAqtT/', usado: 'Partidos de Koke al renovar (740)' },
    { nombre: 'AFP (vía SuperSport): el Atlético cede a Lemar al Elche', url: 'https://supersport.com/football/news/c36f3f10-ed13-4dee-aeec-6f2a5c6c9c16/atletico-loan-david-from-juve-send-lemar-to-elche', usado: 'Cesión de Thomas Lemar al Elche' },
    { nombre: 'UEFA: plantilla del Atlético de Madrid', url: 'https://www.uefa.com/uefachampionsleague/clubs/50124--atletico-madrid/squad/', usado: 'Diego Simeone como entrenador; porteros (Musso, Oblak y Esquivel)' },
    { nombre: 'Flashscore: altas y bajas de los clubes de LaLiga 26/27', url: 'https://www.flashscore.es/noticias/futbol-laliga-ea-sports-los-fichajes-de-laliga-26-27-altas-y-bajas-de-los-clubes-de-primera/Qs0dtkMc/', usado: 'altas y bajas del mercado de verano 2026 (consultado el 13 de diciembre de 2026)' },
    { nombre: 'Web oficial del Atlético de Madrid: Consejo de Administración', url: 'https://www.atleticodemadrid.com/atm/consejo-de-administracion', usado: 'consejo de administración (13 de diciembre de 2026)' },
  ],
};

export default ficha;
