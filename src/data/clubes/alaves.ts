// Ficha de Deportivo Alavés (LALIGA EA SPORTS). Modelo completo: sevilla.ts.
// Estado: pendiente → en-revision → completa. Lo que está comentado aún no se ha verificado; la página lo muestra como «pendiente».
import type { FichaClub, Jugador } from './tipos';

const J = (nombre: string, dorsal: number | null, posicion: Jugador['posicion'], nacionalidad: string, nacimiento: string, extra: Partial<Jugador> = {}): Jugador =>
  ({ nombre, dorsal, posicion, nacionalidad, nacimiento, ...extra });

const ficha: FichaClub = {
  estado: 'en-revision',
  // frase: { texto: '', fuente: '' },   // opcional y desactivada por ahora: todas las cabeceras muestran la línea de liga y temporada
  nombreOficial: 'Deportivo Alavés, S. A. D.',
  fundacion: '1921-01-23',
  ciudad: 'Vitoria',
  estadio: {
    nombre: 'Mendizorroza', capacidad: 19840, inauguracion: '1924-04-27',
    foto: { base: 'fotos/alaves/estadio-panoramica', anchos: [1280, 1920, 2560], alt: 'Estadio Mendizorroza', foco: '50% 55%' },
  },
  presidente: 'Alfonso Fernández de Trocóniz',
  entrenador: { nombre: 'Quique Sánchez Flores' },
  apodos: ['Glorioso', 'Alavesistas', 'Babazorros'],

  notaPlantilla: 'Plantilla 2026/27: nombre, fecha de nacimiento y nacionalidad según football-data.org (descargada el 7 de diciembre de 2026), contrastados el 7 de diciembre de 2026 con la lista de jugadores de la web oficial de Deportivo Alavés, de donde salen los dorsales y la posición. Se ha retirado a Tomas Mendes, que no figura en la lista del primer equipo de la web oficial. Puede faltar algún jugador de la lista oficial (filial o recién llegado) cuya fecha de nacimiento no se ha podido verificar todavía. No incluye contratos ni capitán.',
  plantilla: [
    J('Adrian Rodriguez', 13, 'POR', 'ARG', '2000-12-12'),
    J('Sivera', 1, 'POR', 'ESP', '1996-08-11'),
    J('Facundo Garcés', 5, 'DEF', 'MAS', '1999-09-05'),
    J('Hugo Novoa', 12, 'DEF', 'ESP', '2003-01-24'),
    J('Jonny Otto', 17, 'DEF', 'ESP', '1994-03-03'),
    J('Nahuel Tenaglia', 14, 'DEF', 'ARG', '1996-02-21'),
    J('Nicolas Valentini', 2, 'DEF', 'ARG', '2001-04-06'),
    J('Ville Koski', 16, 'DEF', 'FIN', '2002-01-27'),
    J('Yusi', 3, 'DEF', 'ESP', '2005-10-07'),
    J('Aleñà', 10, 'MED', 'ESP', '1998-01-05'),
    J('Ander Guevara', 6, 'MED', 'ESP', '1997-07-07'),
    J('Antonio Blanco', 8, 'MED', 'ESP', '2000-07-23'),
    J('Carlos Benavídez', 23, 'MED', 'URU', '1998-03-30'),
    J('Denís Suárez', 4, 'MED', 'ESP', '1994-01-06'),
    J('Mikel Rodríguez', 18, 'MED', 'ESP', '2002-04-03'),
    J('Pablo Ibáñez Tébar', 19, 'MED', 'ESP', '1998-09-20'),
    J('Selu Diallo', 24, 'MED', 'ESP', '2003-10-01'),
    J('Abde Rebbach', 21, 'MED', 'ALG', '1998-08-11'),
    J('Aitor Mañas', 20, 'DEL', 'ESP', '2003-01-05'),
    J('Ángel Pérez', 7, 'MED', 'ESP', '2002-06-08'),
    J('Lucas Boyé', 15, 'DEL', 'ARG', '1996-02-28'),
    J('Mariano Díaz', 9, 'DEL', 'DOM', '1993-08-01'),
    J('Miguel Rodríguez', 22, 'MED', 'ESP', '2003-04-29'),
    J('Toni Martínez', 11, 'DEL', 'ESP', '1997-06-30'),
  ],
  cedidos: [],
  palmares: [
    { id: 'liga', nombre: 'Liga nacional', competiciones: [
      { nombre: 'Segunda División', titulos: 4, temporadas: ['1929-30', '1953-54', '1997-98', '2015-16'] },
      { nombre: 'Segunda División B', titulos: 1, temporadas: ['2012-13'] },
    ] },
    { id: 'copas', nombre: 'Copas nacionales', competiciones: [
      { nombre: 'Copa Federación', titulos: 1, temporadas: ['1946'] },
    ] },
    { id: 'otros', nombre: 'Otros títulos oficiales', competiciones: [
      { nombre: 'Campeonato de Vizcaya', titulos: 1, temporadas: ['1929-30'], nota: 'Subcampeón en 1927-28.' },
      { nombre: 'Campeonato de Guipúzcoa', titulos: 1, temporadas: ['1938-39'] },
      { nombre: 'Copa Brigadas de Navarra', titulos: 1, temporadas: ['1937-38'] },
    ] },
  ],
  notaGoleadores: 'Goles con el primer equipo según el anexo de Wikipedia (es) «Deportivo Alavés», versión del 4 de diciembre de 2026; el criterio de competiciones lo fija la propia fuente. Las cifras de jugadores aún en activo pueden haber cambiado. Pendiente de contrastar con la web oficial del club.',
  goleadores: [
    { nombre: 'Julio Remacha', nacionalidad: 'ESP', temporadas: '', goles: 59, liga: 48, copa: 11 },
    { nombre: 'Vicente Echeandía', nacionalidad: 'ESP', temporadas: '', goles: 56, liga: 54, copa: 2 },
    { nombre: 'Rubén Navarro', nacionalidad: 'ESP', temporadas: '', goles: 52, liga: 43, copa: 8, nota: 'El desglose de la fuente suma 51; la fuente da 52 en total.' },
    { nombre: 'Olivares', nacionalidad: 'ESP', temporadas: '', goles: 50, liga: 43, copa: 7 },
    { nombre: 'Manuel Serrano', nacionalidad: 'ESP', temporadas: '', goles: 48, liga: 45, copa: 3 },
    { nombre: 'Eliseo Salamanca', nacionalidad: 'ESP', temporadas: '', goles: 44, liga: 34, copa: 10 },
    { nombre: 'José Antonio Hormaeche', nacionalidad: 'ESP', temporadas: '', goles: 40, liga: 38, copa: 2 },
    { nombre: 'Javi Moreno', nacionalidad: 'ESP', temporadas: '', goles: 39, nota: 'La fuente no detalla todo el desglose (suma 33 de 39 goles).' },
    { nombre: 'Baltasar Albéniz', nacionalidad: 'ESP', temporadas: '', goles: 38, liga: 28, copa: 10 },
    { nombre: 'Joselu', nacionalidad: 'ESP', temporadas: '', goles: 36, liga: 36, copa: 0 },
    { nombre: 'Pablo Gómez', nacionalidad: 'ESP', temporadas: '', goles: 33, liga: 28, copa: 5 },
  ],
  records: [
    { titulo: 'Máximo goleador histórico', valor: 'Julio Remacha', detalle: '59 goles con el club (según el anexo de Wikipedia).' },
  ],

  notaClub: 'Datos institucionales, palmarés y goleadores tomados de Wikipedia (es), versión del 4 de diciembre de 2026, y entrenador de la tabla de equipos de la competición 2026-27 (7 de diciembre de 2026). Pendientes de contrastar con la web oficial del club.',
  equipaciones: [
    {
      tipo: 'local', temporada: '2026/27', fabricante: 'Macron', colores: ['Azul', 'Blanco'], disponible: 'A la venta desde el 1 de julio de 2026',
      descripcion: 'Rayas verticales azul real y blanco, con un gráfico de la afición tejido tono sobre tono entre las rayas. En la parte baja delantera lleva un parche termoadhesivo con el logotipo de la Copa del Rey, el número 10, los nombres de los dos clubes y la fecha 27.5.2017, en recuerdo de la final de Copa ante el Barcelona.',
      dibujo: { base: '#1d4fa3', patron: 'rayas-verticales', color2: '#ffffff', rayas: 6, remate: '#14264f' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/6501635260/no-more-puma-macron-alaves-26-27-home-kit-released.html' }],
      nota: 'Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
    {
      tipo: 'visitante', temporada: '2026/27', fabricante: 'Macron', nombreDiseno: 'Homenaje a la Rioja Alavesa', colores: ['Negro', 'Rosa pastel'], disponible: 'A la venta desde el 2 de julio de 2026',
      descripcion: 'Base negra con detalles en rosa pastel en el cuello redondo, los puños y el escudo; los logotipos de los patrocinadores también van en rosa monocromo. Un estampado tonal abstracto evoca las colinas y viñedos de la Rioja Alavesa.',
      dibujo: { base: '#111111', remate: '#f2c4d4' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/1496805770/no-more-puma-macron-alaves-26-27-away-kit-released-tribute-to-rioja-alavesa.html' }],
      nota: 'Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
    {
      tipo: 'tercera', temporada: '2026/27', fabricante: 'Macron', colores: ['Turquesa'],
      descripcion: 'Base turquesa con un sutil estampado floral por toda la camiseta. Refleja los valores de Vitoria-Gasteiz y su condición de Capital Verde Europea.',
      dibujo: { base: '#1fa9a0' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/0661671633/no-more-puma-macron-alaves-26-27-third-kit-released.html' }],
      nota: 'Presentada el 3 de julio de 2026. Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
  ],
  mercado: {
    altas: [
      { nombre: 'Mikel Rodríguez', club: 'Real Sociedad B' },
      { nombre: 'Miguel Rodríguez', club: 'Utrecht' },
      { nombre: 'Koski', club: 'NK Istra' },
      { nombre: 'Owono', club: 'Andorra', detalle: 'regresa de cesión' },
      { nombre: 'Diarra', club: 'Anderlecht', detalle: 'regresa de cesión' },
      { nombre: 'Maras', club: 'Mirandés', detalle: 'regresa de cesión' },
      { nombre: 'Novoa', club: 'Mirandés', detalle: 'regresa de cesión' },
      { nombre: 'Picas', club: 'Mirandés', detalle: 'regresa de cesión' },
      { nombre: 'Ropero', club: 'Hércules', detalle: 'regresa de cesión' },
      { nombre: 'Diallo', club: 'Cultural', detalle: 'regresa de cesión' },
      { nombre: 'Mendes', club: 'Alvarça', detalle: 'regresa de cesión' },
      { nombre: 'Albarracín', club: 'NK Istra', detalle: 'regresa de cesión' },
      { nombre: 'Adrián Rodríguez', club: 'Zaragoza', detalle: 'regresa de cesión' },
      { nombre: 'Villalibre', club: 'Racing de Santander', detalle: 'regresa de cesión' },
      { nombre: 'Valentini', club: 'Fiorentina' },
    ],
    bajas: [
      { nombre: 'Guridi', club: 'Sevilla' },
      { nombre: 'Raúl Fernández', club: 'Leganés' },
      { nombre: 'Pacheco', club: 'Real Sociedad', detalle: 'fin de cesión' },
      { nombre: 'Calebe', club: 'Fortaleza', detalle: 'fin de cesión' },
      { nombre: 'Diabaté', club: 'GAIS' },
      { nombre: 'Villalibre', club: 'Racing de Santander' },
      { nombre: 'Maras', club: 'Destino no indicado' },
      { nombre: 'Moussa Diarra', club: 'Al Wahda FC' },
      { nombre: 'Jesús Owono', club: 'Andorra' },
    ],
    fuente: 'Mercado de verano 2026 (cerrado el 1 de septiembre), según la prensa deportiva: Flashscore, «Los fichajes de LaLiga 26/27: altas y bajas de los clubes de Primera». Incluye regresos y finales de cesión; la fuente da a veces solo el apellido y no siempre indica el destino. Pendiente de contrastar con la web oficial del club.',
    actualizado: '2026-12-13',
  },
  actualizado: '2026-12-13',
  fuentes: [
    { nombre: 'football-data.org: LaLiga 2026-27 (equipos y plantillas)', url: 'https://www.football-data.org/', usado: 'plantilla: nombre, posición, fecha de nacimiento y nacionalidad (descargada el 7 de diciembre de 2026)' },
    { nombre: 'Web oficial de Deportivo Alavés: plantilla', url: 'https://www.deportivoalaves.com/', usado: 'dorsales, posiciones y nombres contrastados el 7 de diciembre de 2026' },
    { nombre: 'Wikipedia (es): Deportivo Alavés', url: 'https://es.wikipedia.org/wiki/Deportivo_Alav%C3%A9s', usado: 'datos institucionales, presidente, director deportivo y palmarés (versión del 4 de diciembre de 2026)' },
    { nombre: 'Wikipedia (es): Primera División de España 2026-27', url: 'https://es.wikipedia.org/wiki/Primera_Divisi%C3%B3n_de_Espa%C3%B1a_2026-27', usado: 'entrenador actual y cambios de entrenador de la temporada (versión del 7 de diciembre de 2026)' },
    { nombre: 'Flashscore: altas y bajas de los clubes de LaLiga 26/27', url: 'https://www.flashscore.es/noticias/futbol-laliga-ea-sports-los-fichajes-de-laliga-26-27-altas-y-bajas-de-los-clubes-de-primera/Qs0dtkMc/', usado: 'altas y bajas del mercado de verano 2026 (consultado el 13 de diciembre de 2026)' },
  ],
};

export default ficha;
