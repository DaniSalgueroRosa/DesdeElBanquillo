// Ficha de Deportivo de La Coruña (LALIGA EA SPORTS). Modelo completo: sevilla.ts.
// Estado: pendiente → en-revision → completa. Lo que está comentado aún no se ha verificado; la página lo muestra como «pendiente».
import type { FichaClub, Jugador } from './tipos';

const J = (nombre: string, dorsal: number | null, posicion: Jugador['posicion'], nacionalidad: string, nacimiento: string, extra: Partial<Jugador> = {}): Jugador =>
  ({ nombre, dorsal, posicion, nacionalidad, nacimiento, ...extra });

const ficha: FichaClub = {
  estado: 'en-revision',
  // frase: { texto: '', fuente: '' },   // opcional y desactivada por ahora: todas las cabeceras muestran la línea de liga y temporada
  nombreOficial: 'Real Club Deportivo de A Coruña, S. A. D.',
  fundacion: '1906',
  ciudad: 'A Coruña',
  estadio: {
    nombre: 'Riazor', capacidad: 32490, inauguracion: '1944-10-28',
    foto: { base: 'fotos/deportivo/estadio-panoramica', anchos: [1280, 1920, 2560], alt: 'Estadio Riazor', foco: '50% 55%' },
  },
  presidente: 'Juan Carlos Escotet',
  entrenador: { nombre: 'Antonio Hidalgo' },
  apodos: ['Dépor', 'Blanquiazules', 'Súper Dépor', 'Herculinos', 'La piña mecánica'],
  rival: 'celta',
  colores: 'Azul y Blanco',

  notaPlantilla: 'Plantilla 2026/27: nombre, fecha de nacimiento y nacionalidad según football-data.org (descargada el 7 de diciembre de 2026), contrastados el 7 de diciembre de 2026 con la lista de jugadores de la web oficial de RC Deportivo, de donde salen los dorsales y la posición. El jugador que la fuente automática llamaba «Peke» es Yeremay Hernández (dorsal 10). No incluye contratos ni capitán.',
  plantilla: [
    J('Álvaro Fernández', 25, 'POR', 'ESP', '1998-04-13'),
    J('German Parreno', 1, 'POR', 'ESP', '1993-02-16'),
    J('Leo Román', 13, 'POR', 'ESP', '2000-07-06'),
    J('Adrià Altimira', 2, 'DEF', 'ESP', '2001-03-28'),
    J('Angeliño', 17, 'DEF', 'ESP', '1997-01-04'),
    J('Arnau Comas', 3, 'DEF', 'ESP', '2000-04-11'),
    J('Dani Barcia', 5, 'DEF', 'ESP', '2003-01-19'),
    J('Ede Bright', 22, 'DEF', 'POL', '2007-02-18'),
    J('Giacomo Quagliata', 12, 'DEF', 'ITA', '2000-02-19'),
    J('José Giménez', 20, 'DEF', 'URU', '1995-01-20'),
    J('Lucas Noubi', 4, 'DEF', 'BEL', '2005-01-15'),
    J('Miguel Loureiro', 15, 'DEF', 'ESP', '1996-11-21'),
    J('Ximo Navarro', 23, 'DEF', 'ESP', '1990-01-23'),
    J('Diego Villares', 8, 'MED', 'ESP', '1996-06-17'),
    J('Jonathan Asp-Jensen', 18, 'MED', 'DEN', '2006-01-14'),
    J('Lorenzo Amatucci', 16, 'MED', 'ITA', '2004-02-05'),
    J('Marc Casado', 6, 'MED', 'ESP', '2003-09-14'),
    J('Mario Soriano', 21, 'MED', 'ESP', '2002-04-22'),
    J('Noé Carrillo', 37, 'MED', 'ESP', '2006-12-28'),
    J('Riki Rodríguez', 14, 'MED', 'ESP', '1997-09-25'),
    J('Teun Gijselhart', 34, 'MED', 'NED', '2005-04-06'),
    J('Adama Traoré', 24, 'DEL', 'ESP', '1996-01-25'),
    J('David Mella', 11, 'DEL', 'ESP', '2005-05-23'),
    J('Luismi Cruz', 19, 'DEL', 'ESP', '2001-05-23'),
    J('Nsongo Tonfack', 32, 'DEL', 'CMR', '2004-09-21'),
    J('Yeremay Hernández', 10, 'DEL', 'ESP', '2002-12-10'),
    J('Pierre-Emerick Aubameyang', 7, 'DEL', 'GAB', '1989-06-18'),
    J('Zakaria Eddahchouri', 9, 'DEL', 'NED', '2000-05-11'),
  ],
  cedidos: [],
  palmares: [
    { id: 'liga', nombre: 'Liga nacional', competiciones: [
      { nombre: 'Primera División', titulos: 1, temporadas: ['1999-00'], cuenta: true, nota: 'Subcampeón en 1949-50, 1993-94, 1994-95, 2000-01 y 2001-02.' },
      { nombre: 'Segunda División', titulos: 5, temporadas: ['1961-62', '1963-64', '1965-66', '1967-68', '2011-12'], nota: 'Subcampeón en 1939-40, 1945-46, 1947-48, 1990-91, 2013-14 y 2025-26.' },
      { nombre: 'Primera Federación', titulos: 1, temporadas: ['2023-24'] },
      { nombre: 'Tercera División', titulos: 1, temporadas: ['1974-75'] },
    ] },
    { id: 'copas', nombre: 'Copas nacionales', competiciones: [
      { nombre: 'Copa del Rey', titulos: 2, temporadas: ['1994-95', '2001-02'], cuenta: true },
    ] },
    { id: 'supercopas', nombre: 'Supercopas nacionales', competiciones: [
      { nombre: 'Supercopa de España', titulos: 3, temporadas: ['1995', '2000', '2002'], cuenta: true },
    ] },
    { id: 'otros', nombre: 'Otros títulos oficiales', competiciones: [
      { nombre: 'Concurso España', titulos: 1, temporadas: ['1912'] },
      { nombre: 'Campeonato de Galicia', titulos: 6, temporadas: ['1926-27', '1927-28', '1930-31', '1932-33', '1936-37', '1939-40'], nota: 'Subcampeón en 1919-20, 1924-25, 1925-26, 1929-30, 1931-32, 1933-34 y 1938-39.' },
      { nombre: 'Copa Galicia', titulos: 1, temporadas: ['1945-46'], nota: 'Subcampeón en 1935-36 y 1964-65.' },
    ] },
  ],

  notaClub: 'Datos institucionales, palmarés y goleadores tomados de Wikipedia (es), versión del 4 de diciembre de 2026, y entrenador de la tabla de equipos de la competición 2026-27 (7 de diciembre de 2026). Pendientes de contrastar con la web oficial del club.',
  equipaciones: [
    {
      tipo: 'local', temporada: '2026/27', fabricante: 'Nike', colores: ['Azul', 'Blanco'],
      descripcion: 'Rayas azules y blancas de diseño sencillo, con el escudo bordado y el logotipo del patrocinador (Estrella) adaptado a la camiseta.',
      dibujo: { base: '#1d4fa3', patron: 'rayas-verticales', color2: '#ffffff', rayas: 6, remate: '#14264f' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/5541633809/first-by-nike-deportivo-de-a-coruna-26-27-home-kit-leaked.html' }],
      nota: 'Primera camiseta del Deportivo con Nike. Footy Headlines la dio como filtración: el club la publicó por error en su web antes de presentarla (2 de julio de 2026).',
    },
    {
      tipo: 'visitante', temporada: '2026/27', fabricante: 'Nike', colores: ['Negro', 'Azul', 'Blanco'], disponible: 'A la venta desde el 14 de julio de 2026',
      descripcion: 'Base negra con detalles en azul real y blanco. El escudo es un parche monocromo azul de silicona termoadhesiva; las mangas llevan puños anchos azules y bloques blancos en la parte trasera de la axila.',
      dibujo: { base: '#111111', remate: '#1d4fa3' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/5816182218/no-more-kappa-nike-deportivo-la-coruna-26-27-away-kit-released.html' }],
      nota: 'Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
    {
      tipo: 'tercera', temporada: '2026/27', fabricante: 'Nike', colores: ['Blanco', 'Azul'], disponible: 'A la venta desde el 25 de julio de 2026',
      descripcion: 'Base blanca con una gran cruz de San Andrés azul en el pecho, con sutiles líneas onduladas; detalles azules en los puños, los paneles del cuello y el logotipo de Nike. La fuente relaciona la cruz con el símbolo marítimo de A Coruña.',
      dibujo: { base: '#ffffff', remate: '#1d4fa3' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/8272276467/no-more-kappa-nike-deportivo-la-coruna-26-27-third-kit-released.html' }],
      nota: 'Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
  ],
  mercado: {
    altas: [
      { nombre: 'Gijselhart', club: 'De Graafschap' },
      { nombre: 'Leo Román', club: 'Mallorca' },
      { nombre: 'Bright Ede', club: 'Motor Lublin' },
      { nombre: 'Amatucci', club: 'Fiorentina' },
      { nombre: 'Asp Jensen', club: 'Bayern' },
      { nombre: 'Aubameyang', club: 'O. Marsella' },
      { nombre: 'Diego Gómez', club: 'Cartagena', detalle: 'regresa de cesión' },
      { nombre: 'Kevin Sánchez', club: 'Cartagena', detalle: 'regresa de cesión' },
      { nombre: 'Bouldini', club: 'Granada', detalle: 'regresa de cesión' },
      { nombre: 'Petxarromán', club: 'Andorra', detalle: 'regresa de cesión' },
      { nombre: 'Jairo Noriega', club: 'Racing Ferrol', detalle: 'regresa de cesión' },
      { nombre: 'Chacón', club: 'Cultural Leonesa', detalle: 'regresa de cesión' },
      { nombre: 'Adama Traoré', club: 'West Ham' },
      { nombre: 'Marc Casadó', club: 'Barcelona', detalle: 'cedido' },
      { nombre: 'Giménez', club: 'Atlético de Madrid', detalle: 'cedido' },
    ],
    bajas: [
      { nombre: 'Sergio Escudero', club: 'Zaragoza' },
      { nombre: 'Cristian Herrera', club: 'Destino no indicado' },
      { nombre: 'Mulattieri', club: 'Sassuolo', detalle: 'fin de cesión' },
      { nombre: 'Gragera', club: 'Espanyol', detalle: 'fin de cesión' },
      { nombre: 'Stoichkov', club: 'Granada', detalle: 'fin de cesión' },
      { nombre: 'Diego Gómez', club: 'Huesca', detalle: 'cedido' },
      { nombre: 'Bouldini', club: 'Académico de Viseu' },
      { nombre: 'Petxarromán', club: 'Ceuta' },
      { nombre: 'Chacón', club: 'Valladolid' },
      { nombre: 'Charlie Patiño', club: 'Bochum', detalle: 'cedido' },
      { nombre: 'José Ángel Jurado', club: 'Destino no indicado' },
      { nombre: 'Eric Puerto', club: 'Peñafiel', detalle: 'cedido' },
    ],
    fuente: 'Mercado de verano 2026 (cerrado el 1 de septiembre), según la prensa deportiva: Flashscore, «Los fichajes de LaLiga 26/27: altas y bajas de los clubes de Primera». Incluye regresos y finales de cesión; la fuente da a veces solo el apellido y no siempre indica el destino. Pendiente de contrastar con la web oficial del club.',
    actualizado: '2026-12-13',
  },
  actualizado: '2026-12-13',
  fuentes: [
    { nombre: 'Wikipedia (es): Derbi gallego', url: 'https://es.wikipedia.org/wiki/Derbi_gallego', usado: 'rival histórico (derbi entre los dos clubes)' },
    { nombre: 'football-data.org: LaLiga 2026-27 (equipos y plantillas)', url: 'https://www.football-data.org/', usado: 'plantilla: nombre, posición, fecha de nacimiento y nacionalidad (descargada el 7 de diciembre de 2026)' },
    { nombre: 'Web oficial de RC Deportivo: plantilla', url: 'https://www.rcdeportivo.es/', usado: 'dorsales, posiciones y nombres contrastados el 7 de diciembre de 2026' },
    { nombre: 'Wikipedia (es): Real Club Deportivo de La Coruña', url: 'https://es.wikipedia.org/wiki/Real_Club_Deportivo_de_La_Coru%C3%B1a', usado: 'datos institucionales, presidente, director deportivo y palmarés (versión del 4 de diciembre de 2026)' },
    { nombre: 'Wikipedia (es): Primera División de España 2026-27', url: 'https://es.wikipedia.org/wiki/Primera_Divisi%C3%B3n_de_Espa%C3%B1a_2026-27', usado: 'entrenador actual y cambios de entrenador de la temporada (versión del 7 de diciembre de 2026)' },
    { nombre: 'Flashscore: altas y bajas de los clubes de LaLiga 26/27', url: 'https://www.flashscore.es/noticias/futbol-laliga-ea-sports-los-fichajes-de-laliga-26-27-altas-y-bajas-de-los-clubes-de-primera/Qs0dtkMc/', usado: 'altas y bajas del mercado de verano 2026 (consultado el 13 de diciembre de 2026)' },
  ],
};

export default ficha;
