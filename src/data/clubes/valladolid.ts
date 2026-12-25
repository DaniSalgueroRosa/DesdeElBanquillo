// Ficha de Real Valladolid CF (LALIGA HYPERMOTION). Modelo completo: sevilla.ts.
// Estado: pendiente → en-revision → completa. Lo que está comentado aún no se ha verificado; la página lo muestra como «pendiente».
import type { FichaClub } from './tipos';

const ficha: FichaClub = {
  estado: 'en-revision',
  // frase: { texto: '', fuente: '' },   // opcional y desactivada por ahora: todas las cabeceras muestran la línea de liga y temporada
  nombreOficial: 'Real Valladolid C. F., S. A. D.',
  fundacion: '1928-06-20',
  ciudad: 'Valladolid',
  estadio: {
    nombre: 'José Zorrilla', capacidad: 27618, inauguracion: '1982-02-20',
    foto: { base: 'fotos/valladolid/estadio-panoramica', anchos: [1280, 1920, 2560], alt: 'Estadio José Zorrilla', foco: '50% 55%' },
  },
  presidente: 'Gabriel Solares',
  directorDeportivo: 'Víctor Orta',
  entrenador: { nombre: 'Fran Escribá' },
  apodos: ['Pucela', 'Pucelanos', 'Blanquivioletas', 'Albivioletas'],
  colores: 'Blanco y violeta',

  // plantilla: [], cedidos: [], notaPlantilla: '',   // pendiente: se rellenará con la API de datos
  palmares: [
    { id: 'liga', nombre: 'Liga nacional', competiciones: [
      { nombre: 'Segunda División', titulos: 3, temporadas: ['1947-48', '1958-59', '2006-07'], nota: 'Subcampeón en 1961-62, 1967-68, 1979-80, 1992-93, 2021-22 y 2023-24.' },
      { nombre: 'Tercera División', titulos: 1, temporadas: ['1933-34'], nota: 'Subcampeón en 1970-71.' },
    ] },
    { id: 'copas', nombre: 'Copas nacionales', competiciones: [
      { nombre: 'Copa de la Liga', titulos: 1, temporadas: ['1984'], cuenta: true },
      { nombre: 'Copa Real Federación Española de Fútbol', titulos: 1, temporadas: ['1952-53'], nota: 'Subcampeón en 1944-45.' },
    ] },
    { id: 'otros', nombre: 'Otros títulos oficiales', competiciones: [
      { nombre: 'Campeonato Regional Castellano-Leonés', titulos: 1, temporadas: ['1931'], nota: 'Subcampeón en 1928-29 y 1929-30.' },
      { nombre: 'Copa de Castilla y León', titulos: 3, temporadas: ['1971-72', '1973-74', '1985'], nota: 'Subcampeón en 2009-10.' },
      { nombre: 'Copa Duward', titulos: 1, temporadas: ['1951-52'] },
    ] },
  ],
  notaGoleadores: 'Goles con el primer equipo según el anexo de Wikipedia (es) «Anexo:Máximos goleadores del Real Valladolid Club de Fútbol», versión del 18 de enero de 2026; el criterio de competiciones lo fija la propia fuente. Las cifras de jugadores aún en activo pueden haber cambiado. Pendiente de contrastar con la web oficial del club.',
  goleadores: [
    { nombre: 'Emilio Morollón', nacionalidad: 'ESP', temporadas: '1958-64 y 1966-67 (7)', goles: 94, liga: 88, copa: 6, europa: 0, otros: 0 },
    { nombre: 'Antonio García "Rusky"', nacionalidad: 'ESP', temporadas: '1976-84 (8)', goles: 92, liga: 67, copa: 25, europa: 0, otros: 0 },
    { nombre: 'Víctor Fernández', nacionalidad: 'ESP', temporadas: '1996-00 y 2004-09 (9)', goles: 91, liga: 90, copa: 1, europa: 0, otros: 0 },
    { nombre: 'José María Lizarralde', nacionalidad: 'ESP', temporadas: '1967-76 (9)', goles: 82, liga: 68, copa: 14, europa: 0, otros: 0 },
    { nombre: 'Jorge Alonso', nacionalidad: 'ESP', temporadas: '1977-87 (10)', goles: 81, liga: 61, copa: 18, europa: 0, otros: 2 },
    { nombre: 'Manuel Álvarez', nacionalidad: 'ESP', temporadas: '1967-68 y 1969-76 (8)', goles: 80, liga: 65, copa: 15, europa: 0, otros: 0 },
    { nombre: 'Javi Guerra', nacionalidad: 'ESP', temporadas: '2010-14 (4)', goles: 73, liga: 72, copa: 1, europa: 0, otros: 0 },
    { nombre: 'Óscar González', nacionalidad: 'ESP', temporadas: '2000-04 y 2010-16 (10)', goles: 73, liga: 68, copa: 5, europa: 0, otros: 0 },
    { nombre: 'Alberto López Moreno', nacionalidad: 'ESP', temporadas: '1987-95 y 1998-01 (10)', goles: 72, liga: 54, copa: 16, europa: 2, otros: 0 },
    { nombre: 'Gerardo Coque', nacionalidad: 'ESP', temporadas: '1946-53 y 1958-59 (8)', goles: 70, liga: 57, copa: 13, europa: 0, otros: 0 },
    { nombre: 'Alen Peternac', nacionalidad: 'CRO', temporadas: '1995-00 (5)', goles: 59, liga: 55, copa: 4, europa: 0, otros: 0 },
    { nombre: '"Pepe" Moré', nacionalidad: 'ESP', temporadas: '1976-88 (12)', goles: 58, liga: 48, copa: 5, europa: 1, otros: 4 },
    { nombre: 'Gregorio Fonseca', nacionalidad: 'ESP', temporadas: '1983-86 y 1987-92 y 1995-96 (9)', goles: 56, liga: 45, copa: 10, europa: 0, otros: 1 },
    { nombre: 'Julián Vaquero', nacionalidad: 'ESP', temporadas: '1946-50 (4)', goles: 54, liga: 50, copa: 4, europa: 0, otros: 0 },
    { nombre: 'Jesús Domingo', nacionalidad: 'ESP', temporadas: '1951-56 (5)', goles: 53, liga: 47, copa: 6, europa: 0, otros: 0 },
  ],
  records: [
    { titulo: 'Máximo goleador histórico', valor: 'Emilio Morollón', detalle: '94 goles con el club, 1958-64 y 1966-67 (según el anexo de Wikipedia).' },
  ],

  notaClub: 'Datos institucionales, palmarés y goleadores tomados de Wikipedia (es), versión del 3 de diciembre de 2026, y entrenador de la tabla de equipos de la competición 2026-27 (7 de diciembre de 2026). Pendientes de contrastar con la web oficial del club. La plantilla se publicará al conectar la fuente de datos.',
  equipaciones: [
    {
      tipo: 'local', temporada: '2026/27', fabricante: 'Reebok', colores: ['Morado', 'Blanco'],
      descripcion: 'Camiseta de rayas blancas y moradas en un morado más claro, con un tenue mapa de la provincia de Valladolid de fondo dentro de las rayas. El logotipo de Reebok, en rojo, está en el pecho derecho frente al escudo. Reebok es el nuevo proveedor técnico, con contrato hasta 2029.',
      dibujo: { base: '#6a2c91', patron: 'rayas-verticales', color2: '#ffffff', rayas: 6, remate: '#3b1a5a' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/4338874193/no-more-kappa-reebok-real-valladolid-26-27-home-kit-released.html' }],
      nota: 'Presentada el 16 de julio de 2026. Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
    {
      tipo: 'tercera', temporada: '2026/27', fabricante: 'Reebok', colores: ['Blanco', 'Rosa pastel'],
      descripcion: 'Camiseta mayormente blanca con ribete rosa pastel en el cuello, los puños, los paneles laterales y los logotipos, y dibujos de ondas en los paneles. Se inspira en los ríos de la región (Pisuerga y Duero) y rinde homenaje al equipo de dragon boat Vallkirias y a las supervivientes de cáncer de mama.',
      dibujo: { base: '#ffffff', remate: '#f2c4d4' },
      fuentes: [{ nombre: 'Footy Headlines', url: 'https://www.footyheadlines.com/team/Valladolid' }],
      nota: 'Presentada el 11 de septiembre de 2026. Datos de Footy Headlines; pendiente de contrastar con la web oficial del club.',
    },
  ],
  actualizado: '2026-12-13',
  fuentes: [
    { nombre: 'Wikipedia (es): Real Valladolid Club de Fútbol', url: 'https://es.wikipedia.org/wiki/Real_Valladolid_Club_de_F%C3%BAtbol', usado: 'datos institucionales, presidente, director deportivo y palmarés (versión del 3 de diciembre de 2026)' },
    { nombre: 'Wikipedia (es): Segunda División de España 2026-27', url: 'https://es.wikipedia.org/wiki/Segunda_Divisi%C3%B3n_de_Espa%C3%B1a_2026-27', usado: 'entrenador actual y cambios de entrenador de la temporada (versión del 7 de diciembre de 2026)' },
    { nombre: 'Wikipedia (es): Anexo:Máximos goleadores del Real Valladolid Club de Fútbol', url: 'https://es.wikipedia.org/wiki/Anexo:M%C3%A1ximos_goleadores_del_Real_Valladolid_Club_de_F%C3%BAtbol', usado: 'goleadores históricos (versión del 18 de enero de 2026)' },
  ],
};

export default ficha;
