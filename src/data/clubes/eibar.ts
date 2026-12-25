// Ficha de SD Eibar (LALIGA HYPERMOTION). Modelo completo: sevilla.ts.
// Estado: pendiente → en-revision → completa. Lo que está comentado aún no se ha verificado; la página lo muestra como «pendiente».
import type { FichaClub } from './tipos';

const ficha: FichaClub = {
  estado: 'en-revision',
  // frase: { texto: '', fuente: '' },   // opcional y desactivada por ahora: todas las cabeceras muestran la línea de liga y temporada
  nombreOficial: 'Sociedad Deportiva Eibar',
  fundacion: '1940-11-30',
  ciudad: 'Eibar',
  estadio: {
    nombre: 'Ipurúa', capacidad: 8164, inauguracion: '1947-09-14',
    foto: { base: 'fotos/eibar/estadio-panoramica', anchos: [1280, 1920, 2560], alt: 'Estadio Ipurúa', foco: '50% 55%' },
  },
  presidente: 'Jon Ander Ulazia',
  directorDeportivo: 'César Palacios',
  entrenador: { nombre: 'Jokin Aranbarri' },
  apodos: ['Armaginak'],

  // plantilla: [], cedidos: [], notaPlantilla: '',   // pendiente: se rellenará con la API de datos
  palmares: [
    { id: 'liga', nombre: 'Liga nacional', competiciones: [
      { nombre: 'Segunda División', titulos: 1, temporadas: ['2013-14'] },
      { nombre: 'Segunda División B', titulos: 2, temporadas: ['1987-88', '2006-07'], nota: 'Subcampeón en 2012-13.' },
      { nombre: 'Tercera División', titulos: 7, temporadas: ['1950-51', '1952-53', '1961-62', '1962-63', '1966-67', '1981-82', '1985-86'] },
    ] },
    { id: 'otros', nombre: 'Otros títulos oficiales', competiciones: [
      { nombre: 'Campeonato de España de Aficionados', titulos: 2, temporadas: ['1953', '1956'] },
      { nombre: 'División de Honor Regional de Guipúzcoa', titulos: 3, temporadas: ['1950', '1979', '1998'] },
    ] },
  ],

  notaClub: 'Datos institucionales, palmarés y goleadores tomados de Wikipedia (es), versión del 3 de diciembre de 2026, y entrenador de la tabla de equipos de la competición 2026-27 (7 de diciembre de 2026). Pendientes de contrastar con la web oficial del club. La plantilla se publicará al conectar la fuente de datos. Directiva y cuerpo técnico: datos de la web oficial del club (13 de diciembre de 2026); la lista oficial puede no incluir a todo el personal. Presidente: Jon Ander Ulazia según el consejo de administración de la web oficial del club (13 de diciembre de 2026) y un titular de EITB que le cita como presidente; la ficha de LALIGA aún lista a Amaia Gorostiza. Pendiente de confirmar con una nota oficial del club.',
  equipaciones: [
    {
      tipo: 'local', temporada: '2026/27', fabricante: 'Hummel', colores: ['Rojo', 'Azul marino'], disponible: 'A la venta en línea', precio: '69,95 €',
      descripcion: 'Rayas verticales granates y azul marino de anchos variados por delante y por detrás, con una fina textura vertical en el tejido y el escudo centrado. Recupera los colores «blaugrana» tradicionales del club.',
      dibujo: { base: '#7a1230', patron: 'rayas-verticales', color2: '#14264f', rayas: 6, remate: '#14264f' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/1581922777/eibar-26-27-home-kit-released.html' }, { nombre: 'Football Shirt Culture: SD Eibar 2026-27 home kit', url: 'https://www.footballshirtculture.com/new-kits/sd-eibar-jersey-26-27-home-hummel.html' }],
      nota: 'Los colores exactos proceden de Football Shirt Culture; el precio, de Footy Headlines (nota: el artículo menciona 2025-26 en el texto, aunque el título es 26-27). Pendiente de contrastar con la web oficial del club.',
    },
    {
      tipo: 'visitante', temporada: '2026/27', fabricante: 'Hummel', colores: ['Blanco', 'Rojo'],
      descripcion: 'Base blanca limpia con una ancha banda diagonal roja que cruza el pecho.',
      dibujo: { base: '#ffffff', remate: '#c8102e' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/2026/06/eibar-26-27-away-kit.html' }, { nombre: 'Football Kit Archive: SD Eibar 2026-27 visitante', url: 'https://www.footballkitarchive.com/sd-eibar-2026-27-away-kit-488303/' }],
      nota: 'Presentada el 11 de junio de 2026. Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
  ],
  directiva: [
    { nombre: 'Javier Sarrionandia', cargo: 'Consejero' },
    { nombre: 'Joseba Unamuno', cargo: 'Consejero' },
    { nombre: 'Javier Gurrutxaga', cargo: 'Consejero' },
    { nombre: 'Juan Luis Crucelegui', cargo: 'Consejero' },
    { nombre: 'Virginia Arakistain', cargo: 'Consejera' },
    { nombre: 'Antón Martinena', cargo: 'Consejero' },
    { nombre: 'J. A. Fernández', cargo: 'Consejero' },
    { nombre: 'Andoni Zabala', cargo: 'Consejero' },
    { nombre: 'Alex Martínez', cargo: 'Consejero' },
  ],
  actualizado: '2026-12-13',
  fuentes: [
    { nombre: 'Wikipedia (es): Sociedad Deportiva Eibar', url: 'https://es.wikipedia.org/wiki/Sociedad_Deportiva_Eibar', usado: 'datos institucionales, presidente, director deportivo y palmarés (versión del 3 de diciembre de 2026)' },
    { nombre: 'Wikipedia (es): Segunda División de España 2026-27', url: 'https://es.wikipedia.org/wiki/Segunda_Divisi%C3%B3n_de_Espa%C3%B1a_2026-27', usado: 'entrenador actual y cambios de entrenador de la temporada (versión del 7 de diciembre de 2026)' },
    { nombre: 'Web oficial de la SD Eibar: Consejo de administración', url: 'https://www.sdeibar.com/consejo-de-administracion', usado: 'consejo de administración (13 de diciembre de 2026)' },
    { nombre: 'EITB (Kirolak): noticias del SD Eibar', url: 'https://kirolakeitb.eus/en/football/teams/sd-eibar-team-news-today-matches-results-and-more-sports-eitb/2026/03/22/the-eibar-is-still-unable-to-raise-its-head-losing-even-to-real-madrid-01/', usado: 'titular que cita a Jon Ander Ulazia como presidente del Eibar' },
  ],
};

export default ficha;
