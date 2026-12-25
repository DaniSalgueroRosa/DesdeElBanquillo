// Ficha de UD Las Palmas (LALIGA HYPERMOTION). Modelo completo: sevilla.ts.
// Estado: pendiente → en-revision → completa. Lo que está comentado aún no se ha verificado; la página lo muestra como «pendiente».
import type { FichaClub } from './tipos';

const ficha: FichaClub = {
  estado: 'en-revision',
  // frase: { texto: '', fuente: '' },   // opcional y desactivada por ahora: todas las cabeceras muestran la línea de liga y temporada
  nombreOficial: 'Unión Deportiva Las Palmas',
  fundacion: '1949-08-22',
  ciudad: 'Las Palmas de Gran Canaria',
  estadio: {
    nombre: 'Gran Canaria', capacidad: 32392, inauguracion: '2003-05-08',
    foto: { base: 'fotos/las-palmas/estadio-panoramica', anchos: [1280, 1920, 2560], alt: 'Estadio Gran Canaria', foco: '50% 55%' },
  },
  presidente: 'Miguel Ángel Ramírez',
  directorDeportivo: 'Luis Helguera',
  entrenador: { nombre: 'Albert Sánchez', nota: 'En el cargo desde el 29 de octubre de 2026' },
  apodos: ['La Unión Deportiva', 'Pío-pío'],
  rival: 'tenerife',

  // plantilla: [], cedidos: [], notaPlantilla: '',   // pendiente: se rellenará con la API de datos
  palmares: [
    { id: 'liga', nombre: 'Liga nacional', competiciones: [
      { nombre: 'Segunda División', titulos: 4, temporadas: ['1953-54', '1963-64', '1984-85', '1999-00'], nota: 'Subcampeón en 2022-23.' },
      { nombre: 'Segunda División B', titulos: 2, temporadas: ['1992-93', '1995-96'], nota: 'Subcampeón en 1993-94.' },
    ] },
    { id: 'copas', nombre: 'Copas nacionales', competiciones: [
      { nombre: 'Copa Federación', titulos: 1, temporadas: ['1994-95'] },
    ] },
  ],

  notaClub: 'Datos institucionales, palmarés y goleadores tomados de Wikipedia (es), versión del 3 de diciembre de 2026, y entrenador de la tabla de equipos de la competición 2026-27 (7 de diciembre de 2026). Pendientes de contrastar con la web oficial del club. La plantilla se publicará al conectar la fuente de datos. Directiva y cuerpo técnico: datos de la web oficial del club (13 de diciembre de 2026); la lista oficial puede no incluir a todo el personal.',
  equipaciones: [
    {
      tipo: 'local', temporada: '2026/27', fabricante: 'Hummel', nombreDiseno: 'Tres colores, tres camisetas, un solo latido', colores: ['Amarillo', 'Azul'],
      descripcion: 'Base amarilla con elementos azules y una banda horizontal en el pecho compartida por las tres camisetas. Campaña: «Tres colores, tres camisetas, un solo latido».',
      dibujo: { base: '#f5cf1c', remate: '#1d4fa3' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/0655354141/ud-las-palmas-26-27-home-away-third-kits-released.html' }],
      nota: 'Presentada el 6 de julio de 2026. Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
  ],
  notaGoleadores: 'Goles con el primer equipo según Wikipedia (es), «Anexo:Estadísticas de la Unión Deportiva Las Palmas», versión del 30 de agosto de 2025; incluye todas las competiciones oficiales según la fuente. Las cifras de jugadores aún en activo pueden haber cambiado. Pendiente de contrastar con la web oficial del club.',
  goleadores: [
    { nombre: 'Germán Dévora', nacionalidad: '', temporadas: '1962-1978', goles: 119, partidos: 453 },
    { nombre: 'Orlando Suárez', nacionalidad: '', temporadas: '1989-2003', goles: 97, partidos: 389 },
    { nombre: 'Carlos Morete', nacionalidad: '', temporadas: '1975-1980', goles: 86, partidos: 151 },
    { nombre: 'Jorge Contreras', nacionalidad: '', temporadas: '1983-1989', goles: 76, partidos: 228 },
    { nombre: 'Marcos Márquez', nacionalidad: '', temporadas: '2005-2011', goles: 73, partidos: 187 },
  ],
  records: [
    { titulo: 'Máximo goleador histórico', valor: 'Germán Dévora', detalle: '119 goles con el club, 1962-1978 (según Wikipedia).' },
    { titulo: 'Jugador con más partidos', valor: '463 · David García', detalle: '2003-2019. Según el anexo de Wikipedia (versión del 30 de agosto de 2025).' },
    { titulo: 'Mayor goleada a favor', valor: '11-1 · Club Deportivo Lalín', detalle: 'Año 1985. Primera de las máximas goleadas conseguidas según el anexo de Wikipedia (versión del 30 de agosto de 2025); la fuente no indica la competición.' },
  ],
  directiva: [
    { nombre: 'Nicolás Ortega Ramos', cargo: 'Vicepresidente' },
    { nombre: 'Rafael Méndez Martín', cargo: 'Consejero' },
    { nombre: 'Carla Ramírez Robayna', cargo: 'Consejera' },
    { nombre: 'Germán Dévora Ceballos', cargo: 'Presidente de honor' },
    { nombre: 'Patricio Viñayo García', cargo: 'Director general' },
    { nombre: 'Juan Francisco Rodríguez Herrera', cargo: 'Jefe de scouting nacional y asesor del presidente' },
    { nombre: 'Branko Milovanovic', cargo: 'Jefe de scouting internacional y asesor del presidente' },
    { nombre: 'Manuel Rodríguez Marrero «Tonono»', cargo: 'Director de Formación y Captación' },
    { nombre: 'Vicente Gómez', cargo: 'Secretario técnico' },
  ],
  actualizado: '2026-12-13',
  fuentes: [
    { nombre: 'Wikipedia (es): Derbi canario', url: 'https://es.wikipedia.org/wiki/Derbi_canario', usado: 'rival histórico (derbi entre los dos clubes)' },
    { nombre: 'Wikipedia (es): Unión Deportiva Las Palmas', url: 'https://es.wikipedia.org/wiki/Uni%C3%B3n_Deportiva_Las_Palmas', usado: 'datos institucionales, presidente, director deportivo y palmarés (versión del 3 de diciembre de 2026)' },
    { nombre: 'Wikipedia (es): Segunda División de España 2026-27', url: 'https://es.wikipedia.org/wiki/Segunda_Divisi%C3%B3n_de_Espa%C3%B1a_2026-27', usado: 'entrenador actual y cambios de entrenador de la temporada (versión del 7 de diciembre de 2026)' },
    { nombre: 'Wikipedia (es): Anexo:Estadísticas de la Unión Deportiva Las Palmas', url: 'https://es.wikipedia.org/wiki/Anexo:Estad%C3%ADsticas_de_la_Uni%C3%B3n_Deportiva_Las_Palmas', usado: 'Ranking de goleadores históricos (versión del 30 de agosto de 2025)' },
    { nombre: 'Wikipedia (es): Anexo:Estadísticas de la Unión Deportiva Las Palmas', url: 'https://es.wikipedia.org/wiki/Anexo:Estad%C3%ADsticas_de_la_Uni%C3%B3n_Deportiva_Las_Palmas', usado: 'Récords de partidos y goles (versión del 30 de agosto de 2025)' },
    { nombre: 'Wikipedia (es): Anexo:Estadísticas de la Unión Deportiva Las Palmas', url: 'https://es.wikipedia.org/wiki/Anexo:Estad%C3%ADsticas_de_la_Uni%C3%B3n_Deportiva_Las_Palmas', usado: 'Récords de partidos y goles (versión del 30 de agosto de 2025)' },
    { nombre: 'Web oficial de la UD Las Palmas: Organigrama', url: 'https://www.udlaspalmas.es/organigrama', usado: 'consejo y área deportiva (13 de diciembre de 2026)' },
  ],
};

export default ficha;
