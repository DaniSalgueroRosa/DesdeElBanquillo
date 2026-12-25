// Ficha de CD Castellón (LALIGA HYPERMOTION). Modelo completo: sevilla.ts.
// Estado: pendiente → en-revision → completa. Lo que está comentado aún no se ha verificado; la página lo muestra como «pendiente».
import type { FichaClub } from './tipos';

const ficha: FichaClub = {
  estado: 'en-revision',
  // frase: { texto: '', fuente: '' },   // opcional y desactivada por ahora: todas las cabeceras muestran la línea de liga y temporada
  nombreOficial: 'Club Deportivo Castellón S. A. D.',
  fundacion: '1922-07-20',
  ciudad: 'Castellón',
  estadio: {
    nombre: 'Skyfi Castalia', capacidad: 15700, inauguracion: '1987-06-17',
    foto: { base: 'fotos/castellon/estadio-panoramica', anchos: [1280, 1920], alt: 'Estadio Skyfi Castalia', foco: '50% 55%' },
  },
  presidente: 'Haralabos Voulgaris',
  entrenador: { nombre: 'Pablo Hernández' },
  apodos: ['Orelluts', 'El Inmortal', 'Albinegros'],

  // plantilla: [], cedidos: [], notaPlantilla: '',   // pendiente: se rellenará con la API de datos
  palmares: [
    { id: 'liga', nombre: 'Liga nacional', competiciones: [
      { nombre: 'Segunda División', titulos: 2, temporadas: ['1980-81', '1988-89'], nota: 'Subcampeón en 1971-72.' },
      { nombre: 'Segunda División B', titulos: 2, temporadas: ['2002-03', '2019-20'] },
      { nombre: 'Tercera División', titulos: 7, temporadas: ['1929-30', '1952-53', '1963-64', '1964-65', '1965-66', '1968-69', '2014-15'], nota: 'Subcampeón en 1957-58 y 2017-18.' },
    ] },
    { id: 'copas', nombre: 'Copas nacionales', competiciones: [
      { nombre: 'Copa de la Liga de Segunda División', titulos: 1, temporadas: ['1984'] },
    ] },
    { id: 'otros', nombre: 'Otros títulos oficiales', competiciones: [
      { nombre: 'Campeonato de España de Aficionados', titulos: 1, temporadas: ['1986'], nota: 'Subcampeón en 1983.' },
      { nombre: 'Campeonato Regional de Valencia', titulos: 2, temporadas: ['1928-29', '1929-30'], nota: 'Subcampeón en 1926-27, 1930-31, 1931-32 y 1932-33.' },
      { nombre: 'Fase regional de Copa Federación', titulos: 1, temporadas: ['2014-15'] },
    ] },
  ],

  notaClub: 'Datos institucionales, palmarés y goleadores tomados de Wikipedia (es), versión del 4 de octubre de 2026, y entrenador de la tabla de equipos de la competición 2026-27 (7 de diciembre de 2026). Pendientes de contrastar con la web oficial del club. La plantilla se publicará al conectar la fuente de datos. Directiva y cuerpo técnico: datos de la web oficial del club (13 de diciembre de 2026); la lista oficial puede no incluir a todo el personal.',
  equipaciones: [
    {
      tipo: 'local', temporada: '2026/27', fabricante: 'Erreà', colores: ['Negro', 'Blanco'],
      descripcion: 'Mantiene las rayas verticales blancas y negras tradicionales del club e incorpora el distintivo «Pam Pam Orellut».',
      dibujo: { base: '#ffffff', patron: 'rayas-verticales', color2: '#111111', rayas: 6, remate: '#111111' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/team/CD%20Castellon' }],
      nota: 'La fuente es el resumen de Footy Headlines sobre la presentación oficial (julio de 2026); no da más detalles del diseño. Pendiente de contrastar con la web oficial del club.',
    },
    {
      tipo: 'tercera', temporada: '2026/27', fabricante: 'Erreà', colores: ['Verde', 'Blanco', 'Negro'],
      descripcion: 'Camiseta con dibujo gráfico en verde, blanco y negro y el patrocinador DoYouSpain. Salió a la venta en la tienda oficial del club.',
      dibujo: { base: '#12843a', remate: '#ffffff' },
      fuentes: [{ nombre: 'Football Kit Archive', url: 'https://www.footballkitarchive.com/cd-castellon-2026-27-third-kit-498618/' }, { nombre: 'Footy Headlines: Castellon 26-27 Third Kit Released', url: 'https://www.footyheadlines.com/9845188696/castellon-26-27-third-kit-released.html' }],
      nota: 'Football Kit Archive la da por lanzada oficialmente el 23 de julio de 2026 (crédito: tienda del club) y Footy Headlines la etiqueta como oficial; los colores proceden de la ficha de Football Kit Archive. Pendiente de contrastar con la web oficial.',
    },
  ],
  cuerpoTecnico: [
    { nombre: 'Sergi Ripollés', cargo: 'Entrenador asistente' },
    { nombre: 'Simon Rusk', cargo: 'Entrenador asistente' },
    { nombre: 'Jack Stern', cargo: 'Entrenador de porteros' },
    { nombre: 'Paco Urdiain', cargo: 'Analista táctico' },
    { nombre: 'Dennis Van der Meulen', cargo: 'Analista táctico' },
    { nombre: 'Mathias Haugaasen', cargo: 'Especialista en balón parado' },
    { nombre: 'Joan Torné', cargo: 'Preparador físico' },
    { nombre: 'Alberto Liñán', cargo: 'Asistente del preparador físico' },
    { nombre: 'Aleix Monlleó', cargo: 'Sports science' },
    { nombre: 'Bernardo Cogollos', cargo: 'Head of operations' },
    { nombre: 'José María Gil', cargo: 'Delegado de campo' },
  ],
  actualizado: '2026-12-13',
  fuentes: [
    { nombre: 'Wikipedia (es): Club Deportivo Castellón', url: 'https://es.wikipedia.org/wiki/Club_Deportivo_Castell%C3%B3n', usado: 'datos institucionales, presidente, director deportivo y palmarés (versión del 4 de octubre de 2026)' },
    { nombre: 'Wikipedia (es): Segunda División de España 2026-27', url: 'https://es.wikipedia.org/wiki/Segunda_Divisi%C3%B3n_de_Espa%C3%B1a_2026-27', usado: 'entrenador actual y cambios de entrenador de la temporada (versión del 7 de diciembre de 2026)' },
    { nombre: 'Web oficial del CD Castellón: Cuerpo técnico', url: 'https://www.cdcastellon.com/cuerpo-tecnico/', usado: 'cuerpo técnico del primer equipo (13 de diciembre de 2026)' },
  ],
};

export default ficha;
