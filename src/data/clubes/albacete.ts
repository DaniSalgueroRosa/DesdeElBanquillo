// Ficha de Albacete BP (LALIGA HYPERMOTION). Modelo completo: sevilla.ts.
// Estado: pendiente → en-revision → completa. Lo que está comentado aún no se ha verificado; la página lo muestra como «pendiente».
import type { FichaClub } from './tipos';

const ficha: FichaClub = {
  estado: 'en-revision',
  // frase: { texto: '', fuente: '' },   // opcional y desactivada por ahora: todas las cabeceras muestran la línea de liga y temporada
  nombreOficial: 'Albacete Balompié S. A. D.',
  fundacion: '1939-06-01',
  ciudad: 'Albacete',
  estadio: {
    nombre: 'Municipal Carlos Belmonte', capacidad: 17524, inauguracion: '1960-09-09',
    foto: { base: 'fotos/albacete/estadio-panoramica', anchos: [1280, 1920, 2560], alt: 'Estadio Municipal Carlos Belmonte', foco: '50% 55%' },
  },
  presidente: 'Georges Kabchi',
  entrenador: { nombre: 'Joseba Etxeberria', nota: 'En el cargo desde el 4 de octubre de 2026' },
  apodos: ['Alba', 'Albacetistas', 'Queso Mecánico', 'Blancos'],

  // plantilla: [], cedidos: [], notaPlantilla: '',   // pendiente: se rellenará con la API de datos
  palmares: [
    { id: 'liga', nombre: 'Liga nacional', competiciones: [
      { nombre: 'Segunda División', titulos: 1, temporadas: ['1990-91'] },
      { nombre: 'Segunda División B', titulos: 3, temporadas: ['1989-90', '2013-14', '2016-17'], nota: 'Subcampeón en 1984-85.' },
      { nombre: 'Tercera División', titulos: 8, temporadas: ['1945-46', '1946-47', '1948-49', '1958-59', '1960-61', '1963-64', '1964-65', '1981-82'], nota: 'Subcampeón en 1966-67, 1977-78, 1978-79, 1979-80 y 1980-81.' },
    ] },
    { id: 'copas', nombre: 'Copas nacionales', competiciones: [
      { nombre: 'Copa de la Liga de Segunda División B', titulos: 2, temporadas: ['1983-84', '1984-85'] },
    ] },
    { id: 'otros', nombre: 'Otros títulos oficiales', competiciones: [
      { nombre: 'Regional Preferente', titulos: 1, temporadas: ['1974-75'], nota: 'Subcampeón en 1976-77.' },
      { nombre: 'Primera Regional B', titulos: 1, temporadas: ['1939-40'] },
    ] },
  ],

  notaClub: 'Datos institucionales, palmarés y goleadores tomados de Wikipedia (es), versión del 18 de noviembre de 2026, y entrenador de la tabla de equipos de la competición 2026-27 (7 de diciembre de 2026). Pendientes de contrastar con la web oficial del club. La plantilla se publicará al conectar la fuente de datos. Directiva y cuerpo técnico: datos de la web oficial del club (13 de diciembre de 2026); la lista oficial puede no incluir a todo el personal.',
  equipaciones: [
    {
      tipo: 'local', temporada: '2026/27', fabricante: 'Adidas', colores: ['Blanco', 'Granate'],
      descripcion: 'Camiseta blanca lisa con ribete granate en el cuello polo y los puños y las tres bandas de Adidas en los hombros. Lleva los patrocinadores Globalcaja y DIGI.',
      dibujo: { base: '#ffffff', remate: '#7a1230' },
      fuentes: [{ nombre: 'Football Kit Archive', url: 'https://www.footballkitarchive.com/albacete-balompie-2026-27-home-kit-497836/' }],
      nota: 'Descripción de Football Kit Archive (ficha del 21 de julio de 2026), que no indica si es oficial ni el precio. Pendiente de contrastar con la web oficial del club.',
    },
    {
      tipo: 'visitante', temporada: '2026/27', fabricante: 'Adidas', colores: ['Verde oscuro', 'Rosa', 'Granate'],
      descripcion: 'Camiseta mayormente verde oscuro con una llamativa franja horizontal rosa en el pecho; ribete rosa en el cuello, los puños y las bandas de los hombros.',
      dibujo: { base: '#0d4a2a', remate: '#e65a9c' },
      fuentes: [{ nombre: 'Football Kit Archive', url: 'https://www.footballkitarchive.com/albacete-balompie-2026-27-away-kit-500645/' }],
      nota: 'Football Kit Archive la da por «lanzada oficialmente» el 28 de julio de 2026; pendiente de contrastar con la web oficial del club.',
    },
    {
      tipo: 'tercera', temporada: '2026/27', fabricante: 'Adidas', colores: ['Morado oscuro', 'Negro', 'Naranja'],
      descripcion: 'Dibujo de chevrones en morado oscuro con mangas y cuello negros y acentos naranjas; lleva el patrocinador Globalcaja. Está basada en la plantilla Custom Tiro 26 Competition de Adidas.',
      dibujo: { base: '#3b1a5a', remate: '#111111' },
      fuentes: [{ nombre: 'Football Kit Archive', url: 'https://www.footballkitarchive.com/albacete-balompie-2026-27-third-kit-525831/' }],
      nota: 'Descripción de Football Kit Archive (ficha del 24 de septiembre de 2026, con crédito a la tienda del club); no lo califica de oficial. Pendiente de contrastar con la web oficial del club.',
    },
  ],
  records: [
    { titulo: 'Jugador con más partidos', valor: '212 · Miguel Nuñéz', detalle: 'Según Wikipedia (versión del 18 de noviembre de 2026); la fuente no precisa qué competiciones incluye.' },
  ],
  directiva: [
    { nombre: 'Víctor Varela', cargo: 'Vicepresidente y CEO' },
    { nombre: 'Jorge Buergo', cargo: 'Secretario del Consejo y director general' },
    { nombre: 'José Jorge Kabche El Douaihi', cargo: 'Consejero' },
  ],
  actualizado: '2026-12-13',
  fuentes: [
    { nombre: 'Wikipedia (es): Albacete Balompié', url: 'https://es.wikipedia.org/wiki/Albacete_Balompi%C3%A9', usado: 'datos institucionales, presidente, director deportivo y palmarés (versión del 18 de noviembre de 2026)' },
    { nombre: 'Wikipedia (es): Segunda División de España 2026-27', url: 'https://es.wikipedia.org/wiki/Segunda_Divisi%C3%B3n_de_Espa%C3%B1a_2026-27', usado: 'entrenador actual y cambios de entrenador de la temporada (versión del 7 de diciembre de 2026)' },
    { nombre: 'Web oficial del Albacete Balompié: Consejo de administración', url: 'https://www.albacetebalompie.es/consejo-de-administracion', usado: 'consejo de administración (13 de diciembre de 2026)' },
  ],
};

export default ficha;
