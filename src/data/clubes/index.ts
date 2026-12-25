// Registro de fichas de club. Cada club tiene su archivo <slug>.ts (modelo completo: sevilla.ts) y se registra solo:
// basta con crear o editar el archivo. Lo que no esté en la ficha se muestra como «pendiente», nunca inventado.
import { equipo } from '../equipos';
import type { FichaClub } from './tipos';

export type { FichaClub } from './tipos';

const modulos = import.meta.glob<{ default: FichaClub }>(['./*.ts', '!./index.ts', '!./tipos.ts', '!./utils.ts'], { eager: true });
export const CLUBES: Record<string, FichaClub> = Object.fromEntries(
  Object.entries(modulos).map(([ruta, m]) => [ruta.replace(/^\.\//, '').replace(/\.ts$/, ''), m.default]),
);

export const fichaDe = (slug: string): FichaClub => CLUBES[slug] ?? {};
/** ¿Tiene datos verificados de este bloque? (para decidir entre mostrar el contenido o el aviso «pendiente») */
export const tiene = (slug: string, campo: keyof FichaClub) => {
  const v = fichaDe(slug)[campo];
  return Array.isArray(v) ? v.length > 0 : Boolean(v);
};
export { equipo };
