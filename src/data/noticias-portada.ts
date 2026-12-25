// Noticias de la portada. De momento NO hay ninguna: Dani las subirá él mismo, y mientras la lista esté vacía
// el bloque «Noticias recientes» no aparece en la portada.
// Para activar una noticia: añade una entrada a NOTICIAS_PORTADA (ejemplo de la forma, comentado, más abajo).
// Reglas: solo noticias reales, con fuente enlazada y la fecha de publicación de la fuente; resumen con palabras propias.
export interface NoticiaPortada {
  id: string;
  /** Fecha de publicación de la fuente, AAAA-MM-DD. */
  fecha: string;
  categoria: string;
  titulo: string;
  resumen: string;
  fuente: { nombre: string; url: string };
  /** Slugs de los clubes implicados (sus escudos enlazan a /equipos/<slug>/). */
  equipos?: string[];
  /** Aviso opcional (por ejemplo, si la fuente es parte interesada). */
  nota?: string;
  /** true: la noticia es de mercado de fichajes y sale también en la pestaña «Noticias» de /mercado/. */
  mercado?: boolean;
}

export const ACTUALIZADO_NOTICIAS = '2026-12-07';

export const NOTICIAS_PORTADA: NoticiaPortada[] = [
  // {
  //   id: 'identificador-unico',
  //   fecha: 'AAAA-MM-DD',
  //   categoria: 'Jornada 15',
  //   titulo: 'Titular propio',
  //   resumen: 'Resumen con palabras propias.',
  //   fuente: { nombre: 'Nombre de la fuente', url: 'https://…' },
  //   equipos: ['barcelona', 'celta'],
  // },
];
