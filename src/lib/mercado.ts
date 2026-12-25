// Altas y bajas de todos los clubes, reunidas desde las fichas (campo `mercado`). Aquí no se escribe ningún dato de un club.
import { CLUBES } from '../data/clubes';
import type { Posicion } from '../data/clubes/tipos';
import { EQUIPOS } from '../data/equipos';

export interface Movimiento {
  slug: string;
  tipo: 'alta' | 'baja';
  nombre: string;
  posicion?: Posicion;
  /** Club de origen (altas) o de destino (bajas), tal y como lo da la fuente. */
  club: string;
  detalle?: string;
}

/** Clubes con `mercado` cargado, en el orden de EQUIPOS (primero LALIGA EA SPORTS). */
export const clubesConMercado = EQUIPOS.filter((e) => CLUBES[e.slug]?.mercado);
export const clubesSinMercado = EQUIPOS.filter((e) => !CLUBES[e.slug]?.mercado);

export function movimientos(): Movimiento[] {
  const todos: Movimiento[] = [];
  for (const e of clubesConMercado) {
    const m = CLUBES[e.slug].mercado!;
    for (const x of m.altas) todos.push({ slug: e.slug, tipo: 'alta', ...x });
    for (const x of m.bajas) todos.push({ slug: e.slug, tipo: 'baja', ...x });
  }
  return todos;
}

/** Fuente y fecha de la carga (la misma en todos los clubes que la comparten). */
export function origenMercado() {
  const ms = clubesConMercado.map((e) => CLUBES[e.slug].mercado!);
  const fuente = ms.find((m) => m.fuente)?.fuente;
  const actualizado = ms.map((m) => m.actualizado ?? '').sort().at(-1) || undefined;
  return { fuente, actualizado };
}
