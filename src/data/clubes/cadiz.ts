// Ficha de Cádiz CF (LALIGA HYPERMOTION). Modelo completo: sevilla.ts.
// Estado: pendiente → en-revision → completa. Lo que está comentado aún no se ha verificado; la página lo muestra como «pendiente».
import type { FichaClub } from './tipos';

const ficha: FichaClub = {
  estado: 'en-revision',
  // frase: { texto: '', fuente: '' },   // opcional y desactivada por ahora: todas las cabeceras muestran la línea de liga y temporada
  nombreOficial: 'Cádiz Club de Fútbol',
  fundacion: '1910-09-10',
  ciudad: 'Cádiz',
  estadio: {
    nombre: 'JP Financial Stadium', capacidad: 21061, inauguracion: '1955-09-03',
    foto: { base: 'fotos/cadiz/estadio-panoramica', anchos: [1280, 1920, 2560], alt: 'Estadio JP Financial Stadium', foco: '50% 55%' },
  },
  presidente: 'Christian Septien',
  directorDeportivo: 'Juan Cala',
  entrenador: { nombre: 'Borja Jiménez', nota: 'En el cargo desde el 22 de octubre de 2026' },

  // plantilla: [], cedidos: [], notaPlantilla: '',   // pendiente: se rellenará con la API de datos
  palmares: [
    { id: 'liga', nombre: 'Liga nacional', competiciones: [
      { nombre: 'Segunda División', titulos: 1, temporadas: ['2004-05'], nota: 'Subcampeón en 1976-77, 1980-81, 1982-83, 1984-85 y 2019-20.' },
      { nombre: 'Segunda División B', titulos: 2, temporadas: ['2000-01', '2008-09'] },
      { nombre: 'Tercera División', titulos: 2, temporadas: ['1954-55', '1969-70'], nota: 'Subcampeón en 1946-47.' },
    ] },
    { id: 'otros', nombre: 'Otros títulos oficiales', competiciones: [
      { nombre: 'Copa de Andalucía', titulos: 1, temporadas: ['1915-16'], nota: 'Subcampeón en 1921-22.' },
    ] },
  ],
  notaGoleadores: 'Goles con el primer equipo según el anexo de Wikipedia (es) «Anexo:Máximos goleadores del Cádiz Club de Fútbol», versión del 10 de enero de 2025; el criterio de competiciones lo fija la propia fuente. En «Liga» la fuente incluye divisiones inferiores y partidos de ascenso o descenso. Las cifras de jugadores aún en activo pueden haber cambiado. Pendiente de contrastar con la web oficial del club.',
  goleadores: [
    { nombre: 'Paco Baena', nacionalidad: 'ESP', temporadas: '1969-79 (8)', goles: 80, liga: 75, copa: 5, otros: 0 },
    { nombre: 'Mágico González', nacionalidad: 'SLV', temporadas: '1982-91 (8)', goles: 75, liga: 58, copa: 17, otros: 0 },
    { nombre: 'Pepe Mejías', nacionalidad: 'ESP', temporadas: '1976-92 (12)', goles: 70, liga: 66, copa: 3, otros: 1 },
    { nombre: 'Manuel Roldán', nacionalidad: 'ESP', temporadas: '1939-53 (8)', goles: 67, liga: 64, copa: 3, otros: 0 },
    { nombre: 'Adolfo Bolea', nacionalidad: 'ESP', temporadas: '1956-64 (8)', goles: 62, liga: 56, copa: 6, otros: 0 },
    { nombre: 'Tarro Rodríguez', nacionalidad: 'ESP', temporadas: '1951-54 (3)', goles: 53, liga: 53, copa: 0, otros: 0 },
    { nombre: 'Ricardo Ibáñez', nacionalidad: 'ESP', temporadas: '1973-80 (7)', goles: 50, liga: 40, copa: 10, otros: 0 },
    { nombre: 'Mané Cosano', nacionalidad: 'ESP', temporadas: '1971-83 (12)', goles: 50, liga: 44, copa: 6, otros: 0 },
    { nombre: 'Jesús Lorente', nacionalidad: 'ESP', temporadas: '1956-62 (6)', goles: 46, liga: 41, copa: 5, otros: 0 },
    { nombre: 'Enrique Ortiz', nacionalidad: 'ESP', temporadas: '2003-2012 (9)', goles: 44, liga: 39, copa: 5, otros: 0 },
    { nombre: 'Ángel Iglesias', nacionalidad: 'ESP', temporadas: '1971-74 (3)', goles: 43, liga: 41, copa: 2, otros: 0 },
    { nombre: 'José María Belizón', nacionalidad: 'ESP', temporadas: '1948-50 (2)', goles: 42, liga: 38, copa: 4, otros: 0 },
    { nombre: 'Juan Villar', nacionalidad: 'ESP', temporadas: '2012-2015 (3)', goles: 42, liga: 41, copa: 1, otros: 0 },
    { nombre: 'Jonathan Sesma', nacionalidad: 'ESP', temporadas: '2003-2007 (4)', goles: 41, liga: 39, copa: 2, otros: 0 },
    { nombre: 'Juan García', nacionalidad: 'ESP', temporadas: '1964-68 / 1971-73 (6)', goles: 41, liga: 39, copa: 2, otros: 0 },
  ],
  records: [
    { titulo: 'Máximo goleador histórico', valor: 'Paco Baena', detalle: '80 goles con el club, 1969-79 (según el anexo de Wikipedia).' },
  ],

  notaClub: 'Datos institucionales, palmarés y goleadores tomados de Wikipedia (es), versión del 6 de diciembre de 2026, y entrenador de la tabla de equipos de la competición 2026-27 (7 de diciembre de 2026). Pendientes de contrastar con la web oficial del club. La plantilla se publicará al conectar la fuente de datos. Directiva y cuerpo técnico: datos de la web oficial del club (13 de diciembre de 2026); la lista oficial puede no incluir a todo el personal.',
  equipaciones: [
    {
      tipo: 'local', temporada: '2026/27', fabricante: 'Kappa', colores: ['Amarillo', 'Azul'],
      descripcion: 'Diseño sencillo de base amarilla con cuello polo y detalles azules y el escudo del club centrado en el pecho. Primera camiseta del club con Kappa tras Macron.',
      dibujo: { base: '#f5cf1c', remate: '#1d4fa3' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/6254791323/kappa-cadiz-26-27-home-kit-released-no-more-macron.html' }],
      nota: 'Footy Headlines la recoge como lanzamiento oficial de principios de julio de 2026 (antes había publicado una filtración); sin precio ni fecha de venta en la fuente.',
    },
    {
      tipo: 'visitante', temporada: '2026/27', fabricante: 'Kappa', colores: ['Azul marino', 'Azul claro', 'Blanco'], disponible: 'A la venta desde el 29 de julio de 2026',
      descripcion: 'Base azul marino con cuello redondo azul claro y logotipos, patrocinador y escudo en blanco. Un dibujo gráfico a modo de boceto cubre el cuerpo y la espalda y se inspira en la arquitectura y las calles de Cádiz.',
      dibujo: { base: '#14264f', remate: '#7fb8e6' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/5439541068/kappa-cadiz-26-27-away-kit-released-no-more-macron.html' }],
      nota: 'Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
    {
      tipo: 'tercera', temporada: '2026/27', fabricante: 'Kappa', colores: ['Arena', 'Negro'], disponible: 'A la venta desde el 4 de agosto de 2026',
      descripcion: 'Predominio del color arena o beige con cuello redondo y ribete negros. Un sutil dibujo tono sobre tono de líneas onduladas horizontales evoca el viento sobre las dunas; se inspira en las playas doradas y los vientos de Cádiz.',
      dibujo: { base: '#d8c293', remate: '#111111' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/1051853416/kappa-cadiz-26-27-third-kit-released-no-more-macron.html' }],
      nota: 'Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
  ],
  directiva: [
    { nombre: 'José María Vallejo', cargo: 'Observador del Consejo' },
    { nombre: 'Ben Harburg', cargo: 'Observador del Consejo' },
    { nombre: 'Juan Ignacio Peinado Gracia', cargo: 'Secretario' },
    { nombre: 'Martín José García Marichal', cargo: 'Vicesecretario' },
    { nombre: 'Ignacio Díaz Charlo', cargo: 'Gerente' },
  ],
  actualizado: '2026-12-13',
  fuentes: [
    { nombre: 'Wikipedia (es): Cádiz Club de Fútbol', url: 'https://es.wikipedia.org/wiki/C%C3%A1diz_Club_de_F%C3%BAtbol', usado: 'datos institucionales, presidente, director deportivo y palmarés (versión del 6 de diciembre de 2026)' },
    { nombre: 'Wikipedia (es): Segunda División de España 2026-27', url: 'https://es.wikipedia.org/wiki/Segunda_Divisi%C3%B3n_de_Espa%C3%B1a_2026-27', usado: 'entrenador actual y cambios de entrenador de la temporada (versión del 7 de diciembre de 2026)' },
    { nombre: 'Wikipedia (es): Anexo:Máximos goleadores del Cádiz Club de Fútbol', url: 'https://es.wikipedia.org/wiki/Anexo:M%C3%A1ximos_goleadores_del_C%C3%A1diz_Club_de_F%C3%BAtbol', usado: 'goleadores históricos (versión del 10 de enero de 2025)' },
    { nombre: 'Web oficial del Cádiz CF: Organigrama', url: 'https://www.cadizcf.com/organigrama', usado: 'consejo de administración y gerencia (13 de diciembre de 2026)' },
  ],
};

export default ficha;
