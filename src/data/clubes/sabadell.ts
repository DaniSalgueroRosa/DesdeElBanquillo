// Ficha de CE Sabadell (LALIGA HYPERMOTION). Modelo completo: sevilla.ts.
// Estado: pendiente → en-revision → completa. Lo que está comentado aún no se ha verificado; la página lo muestra como «pendiente».
import type { FichaClub } from './tipos';

const ficha: FichaClub = {
  estado: 'en-revision',
  // frase: { texto: '', fuente: '' },   // opcional y desactivada por ahora: todas las cabeceras muestran la línea de liga y temporada
  nombreOficial: 'Centre d\'Esports Sabadell Futbol Club, S. A. D.',
  fundacion: '1903-12-11',
  ciudad: 'Sabadell',
  estadio: {
    nombre: 'Nova Creu Alta', capacidad: 11908, inauguracion: '1967-08-20',
    foto: { base: 'fotos/sabadell/estadio-panoramica', anchos: [1280, 1920], alt: 'Estadio Nova Creu Alta', foco: '50% 55%' },
  },
  presidente: 'Pau Morilla-Giner',
  entrenador: { nombre: 'Ferran Costa' },
  apodos: ['Arlequinados', 'Saballuts', 'Laneros', 'Vallesanos'],
  colores: 'Azul y Blanco',

  // plantilla: [], cedidos: [], notaPlantilla: '',   // pendiente: se rellenará con la API de datos
  palmares: [
    { id: 'liga', nombre: 'Liga nacional', competiciones: [
      { nombre: 'Liga de Segunda División', titulos: 2, temporadas: ['1942-43', '1945-46'] },
      { nombre: 'Liga de Segunda División B', titulos: 2, temporadas: ['1983-84', '2010-11'] },
      { nombre: 'Liga de Tercera División Española', titulos: 3, temporadas: ['1932-33', '1963-64', '1976-77'] },
      { nombre: 'Liga de Tercera División Grupo V', titulos: 1, temporadas: ['1993-94'] },
    ] },
    { id: 'copas', nombre: 'Copas nacionales', competiciones: [
      { nombre: 'Copa RFEF', titulos: 1, temporadas: ['1999-00'] },
    ] },
    { id: 'otros', nombre: 'Otros títulos oficiales', competiciones: [
      { nombre: 'Copa de España de Segunda Categoría', titulos: 1, temporadas: ['1913'] },
      { nombre: 'Copa RFEF (fase autonómica de Cataluña)', titulos: 6, temporadas: ['1998-99', '1999-00', '2005-06', '2006-07', '2010-11', '2024-25'] },
      { nombre: 'Copa Cataluña', titulos: 2, temporadas: ['2015-16', '2025-26'] },
      { nombre: 'Campeonato de Cataluña', titulos: 1, temporadas: ['1933-34'] },
      { nombre: 'Campeonato de Cataluña de segunda categoría', titulos: 3, temporadas: ['1912-13', '1913-14', '1929-30'] },
    ] },
  ],

  notaClub: 'Datos institucionales, palmarés y goleadores tomados de Wikipedia (es), versión del 4 de diciembre de 2026, y entrenador de la tabla de equipos de la competición 2026-27 (7 de diciembre de 2026). Pendientes de contrastar con la web oficial del club. La plantilla se publicará al conectar la fuente de datos. Directiva y cuerpo técnico: datos de la web oficial del club (13 de diciembre de 2026); la lista oficial puede no incluir a todo el personal.',
  equipaciones: [
    {
      tipo: 'local', temporada: '2026/27', fabricante: 'Kappa', colores: ['Azul', 'Blanco'], disponible: 'A la venta desde el 24 de julio de 2026 en el Estadi de la Nova Creu Alta; en línea poco después',
      descripcion: 'Diseño en cuarteles azules y blancos (arlequinado), un dibujo presente en la identidad del club desde 1913. Lema de la presentación: «Nuestras raíces. Nuestra herencia.»',
      dibujo: { base: '#1d4fa3', remate: '#ffffff' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/7608237075/ce-sabadell-26-27-home-kit-released.html' }],
      nota: 'Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
    {
      tipo: 'visitante', temporada: '2026/27', fabricante: 'Kappa', colores: ['Negro', 'Dorado'],
      descripcion: 'Estética oscura arraigada en la comunidad local: camiseta mayormente negra con ribete dorado y un jacquard tono sobre tono con símbolos de Sabadell. Existe una edición especial (noviembre de 2026) en homenaje al delantero del Tenerife Jesús de Miguel, que sustituye el patrocinador por la dirección de la campaña solidaria «porjesus.es» para recaudar fondos para su familia.',
      dibujo: { base: '#111111', remate: '#c9a227' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/8042549194/sabadell-26-27-away-kit-released.html' }, { nombre: 'Footy Headlines: edición especial en memoria de Jesús de Miguel', url: 'https://www.footyheadlines.com/1722810251/special-sabadell-26-27-away-kit-released-in-memory-of-jesus-de-miguel.html' }],
      nota: 'Presentada el 11 de agosto de 2026. Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
    {
      tipo: 'tercera', temporada: '2026/27', fabricante: 'Kappa', colores: ['Rosa', 'Negro'],
      descripcion: 'Base rosa intensa con un sutil dibujo geométrico, mangas raglán negras, logotipos de Kappa rosas en los hombros y cuello en V con ribete negro y blanco.',
      dibujo: { base: '#e65a9c', remate: '#111111' },
      fuentes: [{ nombre: 'Football Kit Archive', url: 'https://www.footballkitarchive.com/ce-sabadell-2026-27-third-kit-507349/' }],
      nota: 'Descripción de Football Kit Archive (ficha añadida el 12 de agosto de 2026), que no indica fecha de lanzamiento ni si es oficial. Pendiente de contrastar con la web oficial del club.',
    },
  ],
  cuerpoTecnico: [
    { nombre: 'Lucas Viale', cargo: 'Director deportivo' },
    { nombre: 'Toni Teixeira', cargo: 'Entrenador de porteros' },
    { nombre: 'Gerard Puentes', cargo: 'Analista y scouting' },
    { nombre: 'Aitor Maeso', cargo: 'Asistente táctico' },
    { nombre: 'Joserra Campos', cargo: 'Asistente ABP' },
    { nombre: 'Guillem Tallada', cargo: 'Analista estadístico' },
    { nombre: 'Belen del Amo', cargo: 'Asesora de alto rendimiento' },
  ],
  actualizado: '2026-12-13',
  fuentes: [
    { nombre: 'Wikipedia (es): Centre d\'Esports Sabadell Futbol Club', url: 'https://es.wikipedia.org/wiki/Centre_d%27Esports_Sabadell_Futbol_Club', usado: 'datos institucionales, presidente, director deportivo y palmarés (versión del 4 de diciembre de 2026)' },
    { nombre: 'Wikipedia (es): Segunda División de España 2026-27', url: 'https://es.wikipedia.org/wiki/Segunda_Divisi%C3%B3n_de_Espa%C3%B1a_2026-27', usado: 'entrenador actual y cambios de entrenador de la temporada (versión del 7 de diciembre de 2026)' },
    { nombre: 'Web oficial del CE Sabadell: Cuerpo técnico', url: 'https://www.cesabadell.cat/cuerpo-tecnico', usado: 'cuerpo técnico del primer equipo (13 de diciembre de 2026)' },
  ],
};

export default ficha;
