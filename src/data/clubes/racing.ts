// Ficha de Racing de Santander (LALIGA EA SPORTS). Modelo completo: sevilla.ts.
// Estado: pendiente → en-revision → completa. Lo que está comentado aún no se ha verificado; la página lo muestra como «pendiente».
import type { FichaClub, Jugador } from './tipos';

const J = (nombre: string, dorsal: number | null, posicion: Jugador['posicion'], nacionalidad: string, nacimiento: string, extra: Partial<Jugador> = {}): Jugador =>
  ({ nombre, dorsal, posicion, nacionalidad, nacimiento, ...extra });

const ficha: FichaClub = {
  estado: 'en-revision',
  // frase: { texto: '', fuente: '' },   // opcional y desactivada por ahora: todas las cabeceras muestran la línea de liga y temporada
  nombreOficial: 'Real Racing Club de Santander, S. A. D.',
  fundacion: '1913-02-23',
  ciudad: 'Santander',
  estadio: {
    nombre: 'El Sardinero', capacidad: 22934, inauguracion: '1988-08-20',
    foto: { base: 'fotos/racing/estadio-panoramica', anchos: [1280, 1920, 2560], alt: 'Estadio El Sardinero', foco: '50% 55%' },
  },
  presidente: 'Manolo Higuera',
  entrenador: { nombre: 'José Alberto López' },
  apodos: ['Racinguistas', 'Verdiblancos', 'Montañeses', 'El Representativo', 'El Rey en el Norte'],

  notaPlantilla: 'Plantilla 2026/27: nombre, fecha de nacimiento y nacionalidad según football-data.org (descargada el 7 de diciembre de 2026), contrastados el 7 de diciembre de 2026 con la lista de jugadores de la web oficial de Real Racing Club, de donde salen los dorsales y la posición. No incluye contratos ni capitán.',
  plantilla: [
    J('Julen Agirrezabala', 13, 'POR', 'ESP', '2000-12-26'),
    J('Simon Eriksson', 1, 'POR', 'SWE', '2006-04-24'),
    J('Aaron Martín', 3, 'DEF', 'ESP', '1997-04-22'),
    J('Álvaro Mantilla', 2, 'DEF', 'ESP', '2000-05-09'),
    J('Facundo González', 16, 'DEF', 'URU', '2003-06-06'),
    J('Jeanuel Belocian', 24, 'DEF', 'FRA', '2005-02-17'),
    J('Manu Hernando', 4, 'DEF', 'ESP', '1998-07-19'),
    J('Pablo García', 15, 'DEL', 'ESP', '2000-06-05'),
    J('Pablo Ramon', 5, 'DEF', 'ESP', '2001-06-30'),
    J('Pedro Felipe', 22, 'DEF', 'BRA', '2004-05-23'),
    J('Salinas', 17, 'DEF', 'ESP', '2007-04-03'),
    J('André Almeida', 8, 'MED', 'POR', '2000-05-30'),
    J('Canales', 20, 'MED', 'ESP', '1991-02-16'),
    J('Íñigo Sainz Maza', 6, 'MED', 'ESP', '1998-06-16'),
    J('Iván Martín', 23, 'MED', 'ESP', '1999-02-14'),
    J('Maguette Gueye', 14, 'MED', 'SEN', '2002-12-30'),
    J('Matteo Prati', 18, 'MED', 'ITA', '2003-12-28'),
    J('Andrés Martín', 11, 'DEL', 'ESP', '1999-07-11'),
    J('Arana', 9, 'DEL', 'ESP', '2000-02-08'),
    J('Asier Villalibre', 12, 'DEL', 'ESP', '1997-09-30'),
    J('Giorgi Guliashvili', 7, 'DEL', 'GEO', '2001-09-05'),
    J('Iker Luque', 19, 'DEL', 'ESP', '2005-06-05'),
    J('Iñigo Vicente', 10, 'DEL', 'ESP', '1998-01-06'),
    J('Yassir Zabiri', 21, 'DEL', 'MAR', '2005-02-23'),
  ],
  cedidos: [],
  palmares: [
    { id: 'liga', nombre: 'Liga nacional', competiciones: [
      { nombre: 'Segunda División', titulos: 3, temporadas: ['1949-50', '1959-60', '2025-26'], nota: 'Subcampeón en 1974-75 y 2001-02.' },
      { nombre: 'Primera Federación', titulos: 1, temporadas: ['2021-22'] },
      { nombre: 'Segunda División B', titulos: 4, temporadas: ['1990-91', '2013-14', '2015-16', '2018-19'], nota: 'Subcampeón en 2013-14, 2016-17 y 2018-19.' },
      { nombre: 'Tercera División', titulos: 3, temporadas: ['1943-44', '1947-48', '1969-70'], nota: 'Subcampeón en 1968-69.' },
    ] },
    { id: 'otros', nombre: 'Otros títulos oficiales', competiciones: [
      { nombre: 'Campeonato de Cantabria', titulos: 13, temporadas: ['1922-23', '1923-24', '1924-25', '1925-26', '1926-27', '1927-28', '1928-29', '1929-30', '1930-31', '1932-33', '1933-34', '1938-39', '1939-40'] },
      { nombre: 'Provincial de Cantabria', titulos: 4, temporadas: ['1914', '1915', '1916', '1917'] },
      { nombre: 'Mancomunado Castilla-Aragón', titulos: 5, temporadas: [], nota: 'Subcampeón en 1934-35. Número de títulos según la fuente; temporadas pendientes de verificar.' },
    ] },
  ],
  notaGoleadores: 'Goles con el primer equipo según el anexo de Wikipedia (es) «Anexo:Máximos goleadores del Real Racing Club de Santander», versión del 10 de enero de 2025; el criterio de competiciones lo fija la propia fuente. Las cifras de jugadores aún en activo pueden haber cambiado. Pendiente de contrastar con la web oficial del club.',
  goleadores: [
    { nombre: 'Óscar Rodríguez', nacionalidad: 'ESP', temporadas: '1920-40 (16)', goles: 96, liga: 39, copa: 35, europa: 0, otros: 22 },
    { nombre: 'José Saras', nacionalidad: 'ESP', temporadas: '1939-50 (11)', goles: 91, liga: 82, copa: 8, europa: 0, otros: 1 },
    { nombre: 'Quique Setién', nacionalidad: 'ESP', temporadas: '1977-96 (12)', goles: 78, liga: 68, copa: 10, europa: 0, otros: 0 },
    { nombre: 'Aitor Aguirre', nacionalidad: 'ESP', temporadas: '1972-77 (5)', goles: 69, liga: 63, copa: 6, europa: 0, otros: 0 },
    { nombre: 'Abel Fernández', nacionalidad: 'ESP', temporadas: '1959-65 (4)', goles: 63, liga: 59, copa: 4, europa: 0, otros: 0 },
  ],
  records: [
    { titulo: 'Máximo goleador histórico', valor: 'Óscar Rodríguez', detalle: '96 goles con el club, 1920-40 (según el anexo de Wikipedia).' },
  ],

  notaClub: 'Datos institucionales, palmarés y goleadores tomados de Wikipedia (es), versión del 1 de diciembre de 2026, y entrenador de la tabla de equipos de la competición 2026-27 (7 de diciembre de 2026). Pendientes de contrastar con la web oficial del club. Directiva y cuerpo técnico: datos de la web oficial del club (13 de diciembre de 2026); la lista oficial puede no incluir a todo el personal.',
  equipaciones: [
    {
      tipo: 'tercera', temporada: '2026/27', fabricante: 'Austral', colores: ['Negro', 'Verde', 'Blanco'],
      descripcion: 'Mayormente negra con un dibujo tono sobre tono inspirado en el lábaro cántabro, ribete verde en el cuello, los puños y el bajo, y detalles blancos en el escudo y los patrocinadores. En el forro interior lleva los nombres de los 18.804 abonados del club. La primera tirada de 500 unidades se vendió en línea y después pasó a la tienda de El Sardinero.',
      dibujo: { base: '#111111', remate: '#12843a' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/9475349133/racing-santander-26-27-third-kit-released.html' }, { nombre: 'LiveScore: Racing Santander unveil third kit with names of all 18,804 season ticket holders', url: 'https://www.livescore.com/en/news/football/more/racing-santander-unveil-incredible-third-kit-featuring-the-names-of-all-18804-season-ticket-holders-goal/' }],
      nota: 'Presentada el 3 de octubre de 2026. Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
  ],
  mercado: {
    altas: [
      { nombre: 'Villalibre', club: 'Alavés' },
      { nombre: 'Facu González', club: 'Juventus' },
      { nombre: 'Sergio Canales', club: 'Rayados de Monterrey' },
      { nombre: 'Clément Michelin', club: 'Valladolid', detalle: 'regresa de cesión' },
      { nombre: 'Cabanzón', club: 'Andorra', detalle: 'regresa de cesión' },
      { nombre: 'Celorio', club: 'Lugo', detalle: 'regresa de cesión' },
      { nombre: 'Pedro Felipe', club: 'Juventus' },
      { nombre: 'Pablo Ramón', club: 'Espanyol' },
      { nombre: 'Agirrezabala', club: 'Athletic Club' },
      { nombre: 'Iván Martín', club: 'Girona' },
      { nombre: 'Matteo Prati', club: 'Cagliari', detalle: 'cedido' },
      { nombre: 'Iker Luque', club: 'Atlético de Madrid' },
      { nombre: 'Aarón Martín', club: 'Génova' },
      { nombre: 'Belocian', club: 'Bayer Leverkusen', detalle: 'cedido' },
      { nombre: 'André Almeida', club: 'Valencia', detalle: 'cedido' },
      { nombre: 'Pablo García', club: 'Betis' },
    ],
    bajas: [
      { nombre: 'Michelín', club: 'Valladolid' },
      { nombre: 'Sangalli', club: 'Zaragoza' },
      { nombre: 'Jaime Mata', club: 'Destino no indicado' },
      { nombre: 'Facundo González', club: 'Juventus', detalle: 'fin de cesión' },
      { nombre: 'Pablo Ramón', club: 'Espanyol', detalle: 'fin de cesión' },
      { nombre: 'Peio Canales', club: 'Athletic', detalle: 'fin de cesión' },
      { nombre: 'Celorio', club: 'Rayo Majadahonda' },
      { nombre: 'Cabanzón', club: 'Valladolid' },
      { nombre: 'Sergio Martínez', club: 'Real Madrid' },
      { nombre: 'Gustavo Puerta', club: 'Olympiacos' },
    ],
    fuente: 'Mercado de verano 2026 (cerrado el 1 de septiembre), según la prensa deportiva: Flashscore, «Los fichajes de LaLiga 26/27: altas y bajas de los clubes de Primera». Incluye regresos y finales de cesión; la fuente da a veces solo el apellido y no siempre indica el destino. Pendiente de contrastar con la web oficial del club.',
    actualizado: '2026-12-13',
  },
  cuerpoTecnico: [
    { nombre: 'Pablo Álvarez', cargo: 'Segundo entrenador' },
    { nombre: 'José Moratón', cargo: 'Entrenador asistente' },
    { nombre: 'Enric Soriano', cargo: 'Entrenador asistente' },
    { nombre: 'Pedro Dorronsoro', cargo: 'Entrenador de porteros' },
    { nombre: 'Dani Salvador', cargo: 'Preparador físico' },
    { nombre: 'Albert Tataret', cargo: 'Preparador físico' },
    { nombre: 'Jorge Polvorinos', cargo: 'Analista' },
    { nombre: 'Gonzalo Revuelta', cargo: 'Médico' },
    { nombre: 'Hugo Camarero', cargo: 'Readaptador' },
    { nombre: 'Delfín Calzada', cargo: 'Delegado' },
  ],
  actualizado: '2026-12-13',
  fuentes: [
    { nombre: 'Wikipedia (es): Campos de Sport de El Sardinero (1988)', url: 'https://es.wikipedia.org/wiki/Campos_de_Sport_de_El_Sardinero_(1988)', usado: 'fecha de inauguración del estadio (consultada el 25 de diciembre de 2026)' },
    { nombre: 'football-data.org: LaLiga 2026-27 (equipos y plantillas)', url: 'https://www.football-data.org/', usado: 'plantilla: nombre, posición, fecha de nacimiento y nacionalidad (descargada el 7 de diciembre de 2026)' },
    { nombre: 'Web oficial de Real Racing Club: plantilla', url: 'https://www.realracingclub.es/', usado: 'dorsales, posiciones y nombres contrastados el 7 de diciembre de 2026' },
    { nombre: 'Wikipedia (es): Real Racing Club de Santander', url: 'https://es.wikipedia.org/wiki/Real_Racing_Club_de_Santander', usado: 'datos institucionales, presidente, director deportivo y palmarés (versión del 1 de diciembre de 2026)' },
    { nombre: 'Wikipedia (es): Primera División de España 2026-27', url: 'https://es.wikipedia.org/wiki/Primera_Divisi%C3%B3n_de_Espa%C3%B1a_2026-27', usado: 'entrenador actual y cambios de entrenador de la temporada (versión del 7 de diciembre de 2026)' },
    { nombre: 'Wikipedia (es): Anexo:Máximos goleadores del Real Racing Club de Santander', url: 'https://es.wikipedia.org/wiki/Anexo:M%C3%A1ximos_goleadores_del_Real_Racing_Club_de_Santander', usado: 'goleadores históricos (versión del 10 de enero de 2025)' },
    { nombre: 'Flashscore: altas y bajas de los clubes de LaLiga 26/27', url: 'https://www.flashscore.es/noticias/futbol-laliga-ea-sports-los-fichajes-de-laliga-26-27-altas-y-bajas-de-los-clubes-de-primera/Qs0dtkMc/', usado: 'altas y bajas del mercado de verano 2026 (consultado el 13 de diciembre de 2026)' },
    { nombre: 'Web oficial del Real Racing Club: Cuerpo técnico', url: 'https://www.realracingclub.es/cuerpo-tecnico', usado: 'cuerpo técnico del primer equipo (13 de diciembre de 2026)' },
  ],
};

export default ficha;
