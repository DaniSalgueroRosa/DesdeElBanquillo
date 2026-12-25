import datos from '../data/partidos.json';
import { EQUIPOS, equipo, equiposDe } from '../data/equipos';
import { COMPETICIONES, competicion } from '../data/competiciones';

export { EQUIPOS, equipo, equiposDe, COMPETICIONES, competicion };
export interface Partido {
  id: string; competicion: string; jornada: string; fecha: string;
  local: string; visitante: string; golesLocal: number | null; golesVisitante: number | null;
  estado: 'programado' | 'en-juego' | 'descanso' | 'finalizado' | 'aplazado'; destacado?: boolean;
  /** Estado o resultado de Highlightly que aún no confirma Wikipedia (los gestiona scripts/actualizar-hoy.mjs). */
  provisional?: boolean;
  /** Cuándo se tomó el estado provisional (ISO, UTC). */
  actualizado?: string;
  /** Estadio donde se juega, tal y como lo da la fuente. */
  estadio?: string;
  /** Dónde verlo (operadores de TV/streaming). Solo con dato verificado; si falta, no se muestra. */
  operador?: string[];
}
export interface Fila { pos: number; slug: string; pj: number; g: number; e: number; p: number; gf: number; gc: number; pts: number; zona?: string }
/** De dónde salen los datos de partidos y clasificación (atribución obligatoria: CC BY-SA 4.0). */
export interface FuenteDatos {
  nombre: string; licencia: string; licenciaUrl: string;
  paginas: { competicion: string; titulo: string; url: string; revision: number; ts: string }[];
}
export const fuenteDatos = (datos as { fuente?: FuenteDatos }).fuente;
export const actualizadoDatos = (datos as { actualizado?: string }).actualizado;

const porFecha = (a: Partido, b: Partido) => new Date(a.fecha).valueOf() - new Date(b.fecha).valueOf();
export const partidos = datos.partidos as Partido[];
/** Falso mientras `partidos.json` sea el de ejemplo (ids «ejemplo-…»): los chips «Datos de ejemplo» solo salen entonces. */
export const datosReales = partidos.length > 0 && !partidos.some((p) => p.id.startsWith('ejemplo-'));
export const resultados = (comp?: string) =>
  partidos.filter((p) => p.estado === 'finalizado' && (!comp || p.competicion === comp)).sort((a, b) => porFecha(b, a));
export const proximos = (comp?: string) =>
  partidos.filter((p) => p.estado !== 'finalizado' && (!comp || p.competicion === comp)).sort(porFecha);
export const destacado = () => partidos.find((p) => p.destacado) ?? proximos()[0];
export const partido = (id: string) => partidos.find((p) => p.id === id);
export const partidosDe = (slug: string) => partidos.filter((p) => p.local === slug || p.visitante === slug).sort(porFecha);

// Clasificación: la del archivo de datos si existe; si no, provisional (todos a cero, por orden alfabético).
const tablas = (datos as { clasificaciones?: Record<string, Fila[]> }).clasificaciones ?? {};
const provisional = (comp: string): Fila[] =>
  [...equiposDe(comp)].sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'))
    .map((x, i) => ({ pos: i + 1, slug: x.slug, pj: 0, g: 0, e: 0, p: 0, gf: 0, gc: 0, pts: 0 }));
export const clasificacion = (comp: string): Fila[] => (tablas[comp]?.length ? tablas[comp] : provisional(comp));

const zona = 'Europe/Madrid';

export const fechaCorta = (f: string | Date) =>
  new Intl.DateTimeFormat('es-ES', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: zona }).format(new Date(f));
export const fechaLarga = (f: string | Date) =>
  new Intl.DateTimeFormat('es-ES', { dateStyle: 'long', timeStyle: 'short', timeZone: zona }).format(new Date(f));
export const dia = (f: string | Date) =>
  new Intl.DateTimeFormat('es-ES', { weekday: 'long', day: 'numeric', month: 'long', timeZone: zona }).format(new Date(f));
export const hora = (f: string | Date) =>
  new Intl.DateTimeFormat('es-ES', { hour: '2-digit', minute: '2-digit', timeZone: zona }).format(new Date(f));
export function agrupar<T>(lista: T[], clave: (x: T) => string) {
  const m = new Map<string, T[]>();
  for (const x of lista) { const k = clave(x); m.set(k, [...(m.get(k) ?? []), x]); }
  return [...m.entries()];
}

// --- Estados del partido durante la jornada: se publican solo inicio, descanso y final (ver scripts/actualizar-hoy.mjs).
/** ¿Hay marcador que enseñar? Solo terminado o al descanso: «en juego» no lleva marcador para no enseñar uno desfasado. */
export const tieneMarcador = (p: Partido) =>
  (p.estado === 'finalizado' || p.estado === 'descanso') && p.golesLocal !== null && p.golesVisitante !== null;
export const enCurso = (p: Partido) => p.estado === 'en-juego' || p.estado === 'descanso';
export const etiquetaEstado = (p: Partido) =>
  ({ finalizado: p.provisional ? 'Final (provisional)' : 'Final', 'en-juego': 'En juego', descanso: 'Al descanso', aplazado: 'Aplazado' } as Record<string, string>)[p.estado] ?? 'Por jugar';
/** Aviso bajo el marcador cuando el dato está en curso o es provisional; null si no hace falta. */
export const notaEstado = (p: Partido): string | null => {
  const a = p.actualizado ? hora(p.actualizado) : null;
  if (p.estado === 'en-juego') return 'El partido ha empezado. El marcador se publica al descanso y al terminar.';
  if (p.estado === 'descanso') return `Marcador al descanso${a ? ` (a las ${a})` : ''}. El resultado final se publica al terminar el partido.`;
  if (p.estado === 'finalizado' && p.provisional) return 'Resultado provisional: se confirmará con la fuente de datos en las próximas horas.';
  return null;
};
/** ¿Hay en la web algún estado o resultado provisional? (para la atribución de Highlightly) */
export const hayProvisionales = partidos.some((p) => p.provisional || enCurso(p));
