// Ficha de Real Oviedo (LALIGA HYPERMOTION). Modelo completo: sevilla.ts.
// Estado: pendiente → en-revision → completa. Lo que está comentado aún no se ha verificado; la página lo muestra como «pendiente».
import type { FichaClub } from './tipos';

const ficha: FichaClub = {
  estado: 'en-revision',
  // frase: { texto: '', fuente: '' },   // opcional y desactivada por ahora: todas las cabeceras muestran la línea de liga y temporada
  nombreOficial: 'Real Oviedo, S.A.D.',
  fundacion: '1926-03-26',
  ciudad: 'Oviedo',
  estadio: {
    nombre: 'Carlos Tartiere', capacidad: 30500, inauguracion: '2000-09-20',
    foto: { base: 'fotos/oviedo/estadio-panoramica', anchos: [1280, 1920, 2560], alt: 'Estadio Carlos Tartiere', foco: '50% 55%' },
  },
  presidente: 'Martín Peláez',
  directorDeportivo: 'Roberto Suárez',
  entrenador: { nombre: 'Raúl González Blanco', nota: 'En el cargo desde el 9 de noviembre de 2026' },
  apodos: ['Oviedista'],
  rival: 'sporting',
  colores: 'Azul y Blanco',

  // plantilla: [], cedidos: [], notaPlantilla: '',   // pendiente: se rellenará con la API de datos
  palmares: [
    { id: 'liga', nombre: 'Liga nacional', competiciones: [
      { nombre: 'Segunda División', titulos: 5, temporadas: ['1932-33', '1951-52', '1957-58', '1971-72', '1974-75'], nota: 'Subcampeón en 1931-32, 1954-55 y 1955-56.' },
      { nombre: 'Segunda División B', titulos: 1, temporadas: ['2014-15'], nota: 'Subcampeón en 1978-79.' },
      { nombre: 'Tercera División', titulos: 4, temporadas: ['2003-04', '2004-05', '2007-08', '2008-09'] },
    ] },
    { id: 'copas', nombre: 'Copas nacionales', competiciones: [
      { nombre: 'Copa de la Liga de Segunda División', titulos: 1, temporadas: ['1984-85'] },
      { nombre: 'Copa de Campeón de Segunda B', titulos: 1, temporadas: ['2014-15'] },
    ] },
    { id: 'otros', nombre: 'Otros títulos oficiales', competiciones: [
      { nombre: 'Campeonato Regional de Asturias', titulos: 6, temporadas: ['1924-25', '1927-28', '1928-29', '1932-33', '1933-34', '1934-35'], nota: 'Subcampeón en 1929-30 y 1930-31.' },
      { nombre: 'Campeonato Astur-Cántabro', titulos: 1, temporadas: ['1931-32'] },
      { nombre: 'Campeonato Astur-Gallego', titulos: 1, temporadas: ['1935-36'] },
    ] },
  ],

  notaClub: 'Datos institucionales, palmarés y goleadores tomados de Wikipedia (es), versión del 9 de noviembre de 2026, y entrenador de la tabla de equipos de la competición 2026-27 (7 de diciembre de 2026). Pendientes de contrastar con la web oficial del club. La plantilla se publicará al conectar la fuente de datos. Directiva y cuerpo técnico: datos de la web oficial del club (13 de diciembre de 2026); la lista oficial puede no incluir a todo el personal.',
  equipaciones: [
    {
      tipo: 'local', temporada: '2026/27', fabricante: 'Adidas', nombreDiseno: 'Historia y futuro', colores: ['Azul', 'Blanco'],
      descripcion: 'Diseño clásico en los colores tradicionales del club, de predominio azul con detalles blancos. Lema de la presentación: «Historia y futuro».',
      dibujo: { base: '#1d4fa3', remate: '#ffffff' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/0336812240/real-oviedo-26-27-home-away-third-kits-released.html' }],
      nota: 'Presentada el 5 de julio de 2026. Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
    {
      tipo: 'visitante', temporada: '2026/27', fabricante: 'Adidas', nombreDiseno: 'De Oviedo para el mundo', colores: ['Gris'],
      descripcion: 'Camiseta de un gris elegante y neutro, que contrasta con la azul de la local. Lema: «De Oviedo para el mundo».',
      dibujo: { base: '#8d929b' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/0336812240/real-oviedo-26-27-home-away-third-kits-released.html' }],
      nota: 'Presentada el 5 de julio de 2026. Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
    {
      tipo: 'tercera', temporada: '2026/27', fabricante: 'Adidas', nombreDiseno: 'Aquí pasan cosas de verdad', colores: ['Rosa'],
      descripcion: 'Camiseta rosa vibrante y llamativa, pensada como alternativa cuando coinciden los colores. Lema: «Aquí pasan cosas de verdad».',
      dibujo: { base: '#e65a9c' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/0336812240/real-oviedo-26-27-home-away-third-kits-released.html' }],
      nota: 'Presentada el 5 de julio de 2026. Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
  ],
  notaGoleadores: 'Goles con el primer equipo según Wikipedia (es), «Real Oviedo», versión del 11 de diciembre de 2026. Las cifras de jugadores aún en activo pueden haber cambiado. Pendiente de contrastar con la web oficial del club.',
  goleadores: [
    { nombre: 'Isidro Lángara', nacionalidad: '', temporadas: '', goles: 257 },
    { nombre: 'Eduardo Herrerita', nacionalidad: '', temporadas: '', goles: 153 },
    { nombre: 'Diego Cervero', nacionalidad: '', temporadas: '', goles: 141 },
    { nombre: 'Enrique Galán', nacionalidad: '', temporadas: '', goles: 135 },
    { nombre: 'Carlos Muñoz', nacionalidad: '', temporadas: '', goles: 133 },
  ],
  records: [
    { titulo: 'Máximo goleador histórico', valor: 'Isidro Lángara', detalle: '257 goles con el club (según Wikipedia).' },
    { titulo: 'Jugador con más partidos', valor: '512 · Berto Martínez', detalle: 'Según el artículo de Wikipedia (versión del 11 de diciembre de 2026).' },
  ],
  directiva: [
    { nombre: 'César Martín Villar', cargo: 'Vicepresidente ejecutivo' },
    { nombre: 'Manuel Paredes González', cargo: 'Consejero' },
    { nombre: 'Fernando Corral Mestas', cargo: 'Consejero' },
    { nombre: 'Pedro Salvador de Guadalupe Cedillo Lammoglia', cargo: 'Consejero' },
    { nombre: 'Gerardo Cabrera Acosta', cargo: 'Consejero' },
    { nombre: 'José Ramón Fernández Gutiérrez de Quevedo', cargo: 'Consejero' },
  ],
  actualizado: '2026-12-13',
  fuentes: [
    { nombre: 'Wikipedia (es): Derbi asturiano', url: 'https://es.wikipedia.org/wiki/Derbi_asturiano', usado: 'rival histórico (derbi entre los dos clubes)' },
    { nombre: 'Wikipedia (es): Real Oviedo', url: 'https://es.wikipedia.org/wiki/Real_Oviedo', usado: 'datos institucionales, presidente, director deportivo y palmarés (versión del 9 de noviembre de 2026)' },
    { nombre: 'Wikipedia (es): Segunda División de España 2026-27', url: 'https://es.wikipedia.org/wiki/Segunda_Divisi%C3%B3n_de_Espa%C3%B1a_2026-27', usado: 'entrenador actual y cambios de entrenador de la temporada (versión del 7 de diciembre de 2026)' },
    { nombre: 'Web oficial del Real Oviedo: Junta Directiva', url: 'https://www.realoviedo.es/junta-directiva', usado: 'junta directiva (13 de diciembre de 2026)' },
  ],
};

export default ficha;
