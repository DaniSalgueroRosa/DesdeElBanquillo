// Ficha de RCD Mallorca (LALIGA HYPERMOTION). Modelo completo: sevilla.ts.
// Estado: pendiente → en-revision → completa. Lo que está comentado aún no se ha verificado; la página lo muestra como «pendiente».
import type { FichaClub } from './tipos';

const ficha: FichaClub = {
  estado: 'en-revision',
  // frase: { texto: '', fuente: '' },   // opcional y desactivada por ahora: todas las cabeceras muestran la línea de liga y temporada
  nombreOficial: 'Real Club Deportivo Mallorca, S. A. D.',
  fundacion: '1916-03-05',
  ciudad: 'Palma',
  estadio: {
    nombre: 'Mallorca Son Moix', capacidad: 26020, inauguracion: '1999-07-03',
    foto: { base: 'fotos/mallorca/estadio-panoramica', anchos: [1280, 1920, 2560], alt: 'Estadio Mallorca Son Moix', foco: '50% 55%' },
  },
  presidente: 'Andy Kohlberg',
  entrenador: { nombre: 'Luis García', nota: 'En el cargo desde el 22 de junio de 2026' },
  apodos: ['Mallorquinistas', 'Bermellones', 'Barralets', 'Dimonis'],

  // plantilla: [], cedidos: [], notaPlantilla: '',   // pendiente: se rellenará con la API de datos
  palmares: [
    { id: 'liga', nombre: 'Liga nacional', competiciones: [
      { nombre: 'Segunda División', titulos: 2, temporadas: ['1960', '1965'], nota: 'Subcampeón en 2021.' },
      { nombre: 'Segunda División B', titulos: 2, temporadas: ['1981', '2018'] },
      { nombre: 'Tercera División', titulos: 6, temporadas: ['1944', '1955', '1957', '1958', '1959', '1980'] },
    ] },
    { id: 'copas', nombre: 'Copas nacionales', competiciones: [
      { nombre: 'Copa del Rey', titulos: 1, temporadas: ['2003'], cuenta: true, nota: 'Subcampeón en 1991, 1998 y 2024.' },
    ] },
    { id: 'supercopas', nombre: 'Supercopas nacionales', competiciones: [
      { nombre: 'Supercopa de España', titulos: 1, temporadas: ['1998'], cuenta: true, nota: 'Subcampeón en 2003.' },
    ] },
    { id: 'otros', nombre: 'Otros títulos oficiales', competiciones: [
      { nombre: 'Campeonato Regional de Baleares', titulos: 9, temporadas: ['1919', '1924', '1925', '1927', '1929', '1930', '1931', '1932', '1936'] },
      { nombre: 'Campeonato Regional de Mallorca', titulos: 13, temporadas: ['1917', '1919', '1924', '1925', '1926', '1927', '1929', '1930', '1931', '1932', '1936', '1937', '1938'] },
      { nombre: 'Campeonato de Cataluña de segunda categoría', titulos: 1, temporadas: ['1917'] },
    ] },
  ],

  notaClub: 'Datos institucionales, palmarés y goleadores tomados de Wikipedia (es), versión del 3 de diciembre de 2026, y entrenador de la tabla de equipos de la competición 2026-27 (7 de diciembre de 2026). Pendientes de contrastar con la web oficial del club. La plantilla se publicará al conectar la fuente de datos. Directiva y cuerpo técnico: datos de la web oficial del club (13 de diciembre de 2026); la lista oficial puede no incluir a todo el personal.',
  equipaciones: [
    {
      tipo: 'local', temporada: '2026/27', fabricante: 'Nike', nombreDiseno: 'Rojo y negro hasta que me muera', colores: ['Rojo', 'Negro'], disponible: 'A la venta desde el 26 de junio de 2026',
      descripcion: 'Diseño dividido en dos mitades, roja y negra, con casi el mismo protagonismo para cada color: el escudo va sobre la mitad negra y el patrocinador αGEL by Taica cruza el pecho en blanco; puños negros gruesos. Presentada el 26 de junio de 2026 bajo el lema «Rojo y negro hasta que me muera».',
      dibujo: { base: '#c8102e', patron: 'mitades', color2: '#111111', remate: '#111111' },
      fuentes: [{ nombre: 'RCD Mallorca', url: 'https://www.rcdmallorca.es/en/news/rojo-y-negro-hasta-que-me-muera' }, { nombre: 'ShirtSociety: RCD Mallorca 2026-27 home kit', url: 'https://shirtsociety.eu/articles/rcd-mallorca-2026-27-home-kit-nike' }],
    },
    {
      tipo: 'visitante', temporada: '2026/27', fabricante: 'Nike', nombreDiseno: 'Carácter', colores: ['Negro', 'Dorado'], disponible: 'A la venta desde el 9 de julio de 2026 en tiendas (en línea desde el 8)',
      descripcion: 'Camiseta mayormente negra con una franja horizontal marcada en el pecho y logotipos y ribete dorados. Concebida bajo el concepto «Carácter».',
      dibujo: { base: '#111111', remate: '#c9a227' },
      fuentes: [{ nombre: 'RCD Mallorca', url: 'https://www.rcdmallorca.es/en/news/caracter-la-segunda-equipacion-para-la-temporada-202627' }, { nombre: 'Footy Headlines: Mallorca 26-27 Away Kit Released', url: 'https://www.footyheadlines.com/4386960398/mallorca-26-27-away-kit-released.html' }],
    },
    {
      tipo: 'tercera', temporada: '2026/27', fabricante: 'Nike', nombreDiseno: 'Essència', colores: ['Celeste', 'Blanco', 'Azul marino'],
      descripcion: 'Camiseta en celeste, blanco y azul marino con un dibujo gráfico estilizado que sigue la plantilla de Nike de esta temporada. Se presentó bajo el nombre «Essència», que une identidad, territorio y sentimiento de pertenencia.',
      dibujo: { base: '#7fb8e6', remate: '#14264f' },
      fuentes: [{ nombre: 'RCD Mallorca', url: 'https://www.rcdmallorca.es/en/news/essencia-la-tercera-equipacion-para-la-temporada-202627' }, { nombre: 'Footy Headlines: Mallorca (resumen de equipaciones 26-27)', url: 'https://www.footyheadlines.com/team/Mallorca' }],
      nota: 'Presentada el 21 de julio de 2026.',
    },
  ],
  notaGoleadores: 'Goles con el primer equipo según Wikipedia (es), «Real Club Deportivo Mallorca», versión del 3 de diciembre de 2026; la fuente no precisa qué competiciones incluye. Las cifras de jugadores aún en activo pueden haber cambiado. Pendiente de contrastar con la web oficial del club.',
  goleadores: [
    { nombre: 'Samuel Eto\'o', nacionalidad: '', temporadas: '', goles: 70 },
    { nombre: 'Abdón Prats', nacionalidad: '', temporadas: '', goles: 59 },
    { nombre: 'Vedat Muriqi', nacionalidad: '', temporadas: '', goles: 56 },
    { nombre: 'Juan Arango', nacionalidad: '', temporadas: '', goles: 49 },
    { nombre: 'Víctor Casadesús', nacionalidad: '', temporadas: '', goles: 46 },
    { nombre: 'Lago Júnior', nacionalidad: '', temporadas: '', goles: 36 },
    { nombre: 'Dani Güiza', nacionalidad: '', temporadas: '', goles: 32 },
    { nombre: 'Dani Rodríguez', nacionalidad: '', temporadas: '', goles: 32 },
    { nombre: 'Ariel Ibagaza', nacionalidad: '', temporadas: '', goles: 30 },
    { nombre: 'Miguel Ángel Nadal', nacionalidad: '', temporadas: '', goles: 29 },
    { nombre: 'Goran Milojević', nacionalidad: '', temporadas: '', goles: 28 },
    { nombre: 'Pierre Webó', nacionalidad: '', temporadas: '', goles: 28 },
    { nombre: 'Chory Castro', nacionalidad: '', temporadas: '', goles: 27 },
    { nombre: 'Carlitos', nacionalidad: '', temporadas: '', goles: 26 },
    { nombre: 'Jovan Stankovic', nacionalidad: '', temporadas: '', goles: 25 },
  ],
  records: [
    { titulo: 'Máximo goleador histórico', valor: 'Samuel Eto\'o', detalle: '70 goles con el club (según Wikipedia).' },
    { titulo: 'Jugador con más partidos', valor: '419 · Paco Soler', detalle: 'Según Wikipedia (versión del 3 de diciembre de 2026); la fuente no precisa qué competiciones incluye.' },
  ],
  directiva: [
    { nombre: 'Sam Garvin', cargo: 'Consejero' },
    { nombre: 'Richard Clark', cargo: 'Consejero' },
    { nombre: 'Rosemary Mafuz', cargo: 'Secretaria no consejera' },
    { nombre: 'Alfonso Díaz Zaforas', cargo: 'Vicesecretario no consejero' },
    { nombre: 'Alfonso Díaz', cargo: 'CEO corporativo' },
    { nombre: 'Sergio Marty', cargo: 'Director de Gestión Deportiva' },
    { nombre: 'Sergio Moya', cargo: 'Secretario técnico' },
    { nombre: 'Miquel Antoni Gelabert', cargo: 'Director del Fútbol Base' },
  ],
  actualizado: '2026-12-13',
  fuentes: [
    { nombre: 'Wikipedia (es): Real Club Deportivo Mallorca', url: 'https://es.wikipedia.org/wiki/Real_Club_Deportivo_Mallorca', usado: 'datos institucionales, presidente, director deportivo y palmarés (versión del 3 de diciembre de 2026)' },
    { nombre: 'Wikipedia (es): Segunda División de España 2026-27', url: 'https://es.wikipedia.org/wiki/Segunda_Divisi%C3%B3n_de_Espa%C3%B1a_2026-27', usado: 'entrenador actual y cambios de entrenador de la temporada (versión del 7 de diciembre de 2026)' },
    { nombre: 'Web oficial del RCD Mallorca: Organigrama', url: 'https://www.rcdmallorca.es/organigrama', usado: 'consejo de administración y estructura deportiva (13 de diciembre de 2026)' },
  ],
};

export default ficha;
