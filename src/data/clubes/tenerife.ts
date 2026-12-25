// Ficha de CD Tenerife (LALIGA HYPERMOTION). Modelo completo: sevilla.ts.
// Estado: pendiente → en-revision → completa. Lo que está comentado aún no se ha verificado; la página lo muestra como «pendiente».
import type { FichaClub } from './tipos';

const ficha: FichaClub = {
  estado: 'en-revision',
  // frase: { texto: '', fuente: '' },   // opcional y desactivada por ahora: todas las cabeceras muestran la línea de liga y temporada
  nombreOficial: 'Club Deportivo Tenerife, S. A. D.',
  fundacion: '1922-08-08',
  ciudad: 'Santa Cruz de Tenerife',
  estadio: {
    nombre: 'Heliodoro Rodríguez López', capacidad: 22824, inauguracion: '1925',
    foto: { base: 'fotos/tenerife/estadio-panoramica', anchos: [1280, 1920, 2560], alt: 'Estadio Heliodoro Rodríguez López', foco: '50% 55%' },
  },
  presidente: 'Felipe Miñambres',
  directorDeportivo: 'Manuel Guill',
  entrenador: { nombre: 'Álvaro Cervera' },
  apodos: ['Tete', 'Blanquiazules', 'Chicharreros', 'Birrias'],
  rival: 'las-palmas',

  // plantilla: [], cedidos: [], notaPlantilla: '',   // pendiente: se rellenará con la API de datos
  palmares: [
    { id: 'liga', nombre: 'Liga nacional', competiciones: [
      { nombre: 'Segunda División', titulos: 1, temporadas: [], nota: 'Número de títulos según la fuente; temporadas pendientes de verificar.' },
      { nombre: 'Primera Federación', titulos: 1, temporadas: ['2025-26'], nota: 'Campeón del Grupo 1 (RFEF, 1 de mayo de 2026) y ascenso a Segunda División.' },
      { nombre: 'Segunda División B', titulos: 1, temporadas: ['1986-87'], nota: 'Campeón del grupo único y ascenso a Segunda División (Diario de Avisos y elDiario.es).' },
      { nombre: 'Tercera División', titulos: 1, temporadas: ['1970-71'], nota: 'Campeón de su grupo y regreso a Segunda División (Diario de Avisos).' },
    ] },
    { id: 'otros', nombre: 'Otros títulos oficiales', competiciones: [
      { nombre: 'Campeonato Regional de Canarias', titulos: 4, temporadas: [], nota: 'Número de títulos según la fuente; temporadas pendientes de verificar.' },
      { nombre: 'Liga Regional de Tenerife', titulos: 11, temporadas: [], nota: 'Número de títulos según la fuente; temporadas pendientes de verificar.' },
      { nombre: 'Liga Interregional', titulos: 3, temporadas: [], nota: 'Número de títulos según la fuente; temporadas pendientes de verificar.' },
      { nombre: 'Copa Heliodoro Rodríguez López', titulos: 2, temporadas: [], nota: 'Número de títulos según la fuente; temporadas pendientes de verificar.' },
      { nombre: 'Copa Federación', titulos: 1, temporadas: [], nota: 'Número de títulos según la fuente; temporadas pendientes de verificar.' },
    ] },
  ],

  notaClub: 'Datos institucionales, palmarés y goleadores tomados de Wikipedia (es), versión del 9 de noviembre de 2026, y entrenador de la tabla de equipos de la competición 2026-27 (7 de diciembre de 2026). Pendientes de contrastar con la web oficial del club. La plantilla se publicará al conectar la fuente de datos.',
  equipaciones: [
    {
      tipo: 'local', temporada: '2026/27', fabricante: 'Macron', colores: ['Azul', 'Blanco', 'Amarillo'],
      descripcion: 'Gráfico sublimado ondulado en azul intenso y blanco por el cuerpo y las mangas, con cuello polo de punto azul con detalles amarillos, azules y blancos. Se inspira en el océano Atlántico. Primera camiseta del club con Macron tras Hummel.',
      dibujo: { base: '#1d4fa3', remate: '#f5cf1c' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/1748736458/no-more-hummel-macron-cd-tenerife-26-27-home-kit-released.html' }],
      nota: 'Presentada el 9 de julio de 2026. Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
    {
      tipo: 'tercera', temporada: '2026/27', fabricante: 'Macron', colores: ['Verde claro', 'Azul real'],
      descripcion: 'Base verde claro con ribete azul real en el cuello, los puños, los logotipos y el texto del patrocinador. El frente y las mangas llevan un dibujo tono sobre tono de helechos y hojas inspirado en la naturaleza de la isla; según la fuente, tiene un fin benéfico ligado a organizaciones contra el cáncer.',
      dibujo: { base: '#86d08f', remate: '#1a45c4' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/4806475361/cd-tenerife-26-27-third-kit-released.html' }],
      nota: 'Presentada el 11 de agosto de 2026. Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
  ],
  notaGoleadores: 'Goles con el primer equipo según Wikipedia (es), «Anexo:Estadísticas del Club Deportivo Tenerife», versión del 8 de agosto de 2026; incluye todas las competiciones oficiales según la fuente. Las cifras de jugadores aún en activo pueden haber cambiado. Pendiente de contrastar con la web oficial del club.',
  goleadores: [
    { nombre: 'Julio Alonso Arribas', nacionalidad: '', temporadas: '1953-1962', goles: 105, partidos: 231 },
    { nombre: 'Pizzi', nacionalidad: '', temporadas: '1991-1993 y 1994-1996', goles: 84, partidos: 153 },
    { nombre: 'Antonio Pedrero', nacionalidad: '', temporadas: '1953-1959', goles: 80, partidos: 145 },
    { nombre: 'Nino', nacionalidad: '', temporadas: '2007-2011', goles: 79, partidos: 163 },
    { nombre: 'José Juan', nacionalidad: '', temporadas: '1960-1966 y 1971-1973', goles: 73, partidos: 213 },
  ],
  records: [
    { titulo: 'Máximo goleador histórico', valor: 'Julio Alonso Arribas', detalle: '105 goles con el club, 1953-1962 (según Wikipedia).' },
    { titulo: 'Jugador con más partidos', valor: '413 · Alberto Molina', detalle: '1963-1976. Según el anexo de Wikipedia (versión del 8 de agosto de 2026).' },
  ],
  actualizado: '2026-12-13',
  fuentes: [
    { nombre: 'Wikipedia (es): Derbi canario', url: 'https://es.wikipedia.org/wiki/Derbi_canario', usado: 'rival histórico (derbi entre los dos clubes)' },
    { nombre: 'Diario de Avisos: los cinco ascensos del CD Tenerife a Segunda', url: 'https://diariodeavisos.elespanol.com/2026/04/5-ascensos-cd-tenerife-segunda/', usado: 'títulos de Tercera 1970-71 y Segunda B 1986-87' },
    { nombre: 'RFEF: El CD Tenerife, campeón del Grupo 1', url: 'https://rfef.es/es/noticias/el-cd-tenerife-campeon-del-grupo-1', usado: 'título de Primera Federación 2025-26' },
    { nombre: 'Wikipedia (es): Club Deportivo Tenerife', url: 'https://es.wikipedia.org/wiki/Club_Deportivo_Tenerife', usado: 'datos institucionales, presidente, director deportivo y palmarés (versión del 9 de noviembre de 2026)' },
    { nombre: 'Wikipedia (es): Segunda División de España 2026-27', url: 'https://es.wikipedia.org/wiki/Segunda_Divisi%C3%B3n_de_Espa%C3%B1a_2026-27', usado: 'entrenador actual y cambios de entrenador de la temporada (versión del 7 de diciembre de 2026)' },
    { nombre: 'Wikipedia (es): Anexo:Estadísticas del Club Deportivo Tenerife', url: 'https://es.wikipedia.org/wiki/Anexo:Estad%C3%ADsticas_del_Club_Deportivo_Tenerife', usado: 'Ranking de goleadores históricos (versión del 8 de agosto de 2026)' },
    { nombre: 'Wikipedia (es): Anexo:Estadísticas del Club Deportivo Tenerife', url: 'https://es.wikipedia.org/wiki/Anexo:Estad%C3%ADsticas_del_Club_Deportivo_Tenerife', usado: 'Récords de partidos y goles (versión del 8 de agosto de 2026)' },
  ],
};

export default ficha;
