// Ficha de CD Eldense (LALIGA HYPERMOTION). Modelo completo: sevilla.ts.
// Estado: pendiente → en-revision → completa. Lo que está comentado aún no se ha verificado; la página lo muestra como «pendiente».
import type { FichaClub } from './tipos';

const ficha: FichaClub = {
  estado: 'en-revision',
  // frase: { texto: '', fuente: '' },   // opcional y desactivada por ahora: todas las cabeceras muestran la línea de liga y temporada
  nombreOficial: 'Club Deportivo Eldense, S. A. D.',
  fundacion: '1921-09-17',
  ciudad: 'Elda',
  estadio: {
    nombre: 'Nuevo Pepico Amat', capacidad: 5776, inauguracion: '2012-09-30',
    foto: { base: 'fotos/eldense/estadio-panoramica', anchos: [1280, 1920, 2560], alt: 'Estadio Nuevo Pepico Amat', foco: '50% 55%' },
  },
  presidente: 'Carolina Holguín Tafur',
  directorDeportivo: 'Víctor Lafuente',
  entrenador: { nombre: 'Javier Calleja', nota: 'En el cargo desde el 17 de septiembre de 2026' },
  apodos: ['Deportivo', 'Azulgrana', 'Decano'],

  // plantilla: [], cedidos: [], notaPlantilla: '',   // pendiente: se rellenará con la API de datos
  palmares: [
    { id: 'liga', nombre: 'Liga nacional', competiciones: [
      { nombre: 'Tercera División', titulos: 12, temporadas: ['1955-56', '1961-62', '1965-66', '1966-67', '1978-79', '1982-83', '1983-84', '1984-85', '1985-86', '1991-92', '1997-98', '2013-14'] },
      { nombre: 'Primera Federación (campeón de grupo)', titulos: 1, temporadas: ['2025-26'] },
    ] },
  ],

  notaClub: 'Datos institucionales, palmarés y goleadores tomados de Wikipedia (es), versión del 5 de diciembre de 2026, y entrenador de la tabla de equipos de la competición 2026-27 (7 de diciembre de 2026). Pendientes de contrastar con la web oficial del club. La plantilla se publicará al conectar la fuente de datos.',
  equipaciones: [
    {
      tipo: 'local', temporada: '2026/27', fabricante: 'Hummel', colores: ['Azul', 'Rojo'],
      descripcion: 'Rayas verticales alternas azules y rojas, cuello en V y los chevrones de Hummel en los hombros.',
      dibujo: { base: '#1d4fa3', patron: 'rayas-verticales', color2: '#c8102e', rayas: 6, remate: '#14264f' },
      fuentes: [{ nombre: 'Football Kit Archive', url: 'https://www.footballkitarchive.com/cd-eldense-2026-27-home-kit-522629/' }],
      nota: 'Descripción de Football Kit Archive (ficha del 19 de septiembre de 2026), que no indica si es oficial. Pendiente de contrastar con la web oficial del club.',
    },
  ],
  actualizado: '2026-12-13',
  fuentes: [
    { nombre: 'Wikipedia (es): Club Deportivo Eldense', url: 'https://es.wikipedia.org/wiki/Club_Deportivo_Eldense', usado: 'datos institucionales, presidente, director deportivo y palmarés (versión del 5 de diciembre de 2026)' },
    { nombre: 'Wikipedia (es): Segunda División de España 2026-27', url: 'https://es.wikipedia.org/wiki/Segunda_Divisi%C3%B3n_de_Espa%C3%B1a_2026-27', usado: 'entrenador actual y cambios de entrenador de la temporada (versión del 7 de diciembre de 2026)' },
  ],
};

export default ficha;
