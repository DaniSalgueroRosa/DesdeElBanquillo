import creditos from './creditos.json';
import type { Posicion } from './tipos';

export interface Credito {
  autor: string; licencia: string; licenciaUrl?: string | null;
  /** Página del original (Wikimedia Commons, web del autor…). Opcional en fotos aportadas por la web. */
  pagina?: string; archivoCommons?: string; alt: string; tipo?: string; anchos?: number[];
  /** 'commons' (por defecto) o 'aportada' (la entrega el editor de la web, que indica de dónde sale en `fuenteTxt`) */ origen?: 'commons' | 'aportada';
  fuenteTxt?: string;
}
const registro = creditos as Record<string, Credito>;

/** Crédito (autor y licencia) de una fotografía local. Si no hay crédito registrado, la foto no se usa. */
export const creditoDe = (ruta?: string): Credito | null => (ruta ? registro[ruta] ?? null : null);
export const urlFoto = (ruta?: string): string | null => (creditoDe(ruta) ? `/${ruta}.webp` : null);

export const NACIONALIDAD: Record<string, string> = {
  ESP: 'España', FRA: 'Francia', GRE: 'Grecia', SEN: 'Senegal', CHI: 'Chile', BRA: 'Brasil', POR: 'Portugal',
  GEO: 'Georgia', SUI: 'Suiza', SCO: 'Escocia', NGA: 'Nigeria', MLI: 'Mali', CRO: 'Croacia', PAR: 'Paraguay',
  MAR: 'Marruecos', ARG: 'Argentina', AUT: 'Austria', COL: 'Colombia',
  MEX: 'México', GHA: 'Ghana', GNB: 'Guinea-Bisáu', SVN: 'Eslovenia', SVK: 'Eslovaquia', USA: 'Estados Unidos', KOR: 'Corea del Sur',
  DEN: 'Dinamarca', NOR: 'Noruega', CAN: 'Canadá', ROU: 'Rumanía', URU: 'Uruguay',
  POL: 'Polonia', UKR: 'Ucrania', SRB: 'Serbia', PHI: 'Filipinas', ITA: 'Italia', HUN: 'Hungría', CMR: 'Camerún', BIH: 'Bosnia y Herzegovina',
  GER: 'Alemania', NED: 'Países Bajos', ENG: 'Inglaterra', BEL: 'Bélgica', PER: 'Perú', VEN: 'Venezuela', ECU: 'Ecuador', CIV: 'Costa de Marfil', ALG: 'Argelia', TUR: 'Turquía', JPN: 'Japón',
  ALB: 'Albania', ANG: 'Angola', AUS: 'Australia', CPV: 'Cabo Verde', CZE: 'Chequia', COD: 'RD del Congo', DOM: 'República Dominicana', EGY: 'Egipto',
  FIN: 'Finlandia', GAB: 'Gabón', GLP: 'Guadalupe', GUI: 'Guinea', ISL: 'Islandia', IDN: 'Indonesia', IRL: 'Irlanda', ISR: 'Israel', KAZ: 'Kazajistán',
  KEN: 'Kenia', MAS: 'Malasia', MKD: 'Macedonia del Norte', RUS: 'Rusia', SWE: 'Suecia', TOG: 'Togo',
};
export const nacionalidad = (c: string) => NACIONALIDAD[c] ?? c;
export const POSICION: Record<Posicion, { una: string; plural: string }> = {
  POR: { una: 'Portero', plural: 'Porteros' },
  DEF: { una: 'Defensa', plural: 'Defensas' },
  MED: { una: 'Centrocampista', plural: 'Centrocampistas' },
  DEL: { una: 'Delantero', plural: 'Delanteros' },
};

export const edad = (nacimiento: string, hoy = new Date()) => {
  const n = new Date(nacimiento + 'T12:00:00');
  let a = hoy.getFullYear() - n.getFullYear();
  if (hoy.getMonth() < n.getMonth() || (hoy.getMonth() === n.getMonth() && hoy.getDate() < n.getDate())) a--;
  return a;
};
export const iniciales = (nombre: string) =>
  nombre.split(/\s+/).map((p) => p.replace(/^[^\p{L}]+/u, '')).filter(Boolean).slice(0, 2).map((p) => p[0]).join('').toUpperCase();
/** Fecha legible. Admite AAAA-MM-DD, AAAA-MM y solo AAAA (cuando la fuente no da más precisión). */
export const fechaLarga = (iso: string) => {
  if (/^\d{4}$/.test(iso)) return iso;
  if (/^\d{4}-\d{2}$/.test(iso)) return new Intl.DateTimeFormat('es-ES', { month: 'long', year: 'numeric', timeZone: 'Europe/Madrid' }).format(new Date(iso + '-15T12:00:00'));
  return new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Madrid' }).format(new Date(iso + 'T12:00:00'));
};
export const numero = (n: number) => new Intl.NumberFormat('es-ES', { useGrouping: 'always' }).format(n);

import type { FotoEstadio } from './tipos';
/** Foto panorámica con crédito registrado; si no hay crédito o falta la foto, devuelve null y la página usa el recurso provisional. */
export const fotoValida = (f?: FotoEstadio): FotoEstadio | null => (f && creditoDe(f.base) ? f : null);
export const srcset = (f: FotoEstadio) => f.anchos.map((a) => `/${f.base}-${a}.webp ${a}w`).join(', ');
export const srcMedia = (f: FotoEstadio) => `/${f.base}-${f.anchos[Math.min(1, f.anchos.length - 1)]}.webp`;

/** Fotografías de trofeos (compartidas por todos los clubes). Se asocian por nombre de competición; si falta la foto o su crédito, se muestra el icono genérico. */
const TROFEO_POR_NOMBRE: [RegExp, string][] = [
  [/supercopa de europa|uefa super cup/i, 'supercopa-europa'],
  [/supercopa de españa/i, 'supercopa-espana'],
  [/conference/i, 'conference-league'],
  [/europa league|copa de la uefa/i, 'europa-league'],
  [/champions|copa de europa/i, 'champions-league'],
  [/copa del rey|copa del generalísimo/i, 'copa-del-rey'],
  [/^primera división|^laliga|^liga$/i, 'laliga'],
];
export interface FotoTrofeo { base: string; anchos: number[]; alt: string }
export const trofeoDe = (c: { nombre: string; trofeo?: string }): FotoTrofeo | null => {
  const id = c.trofeo ?? TROFEO_POR_NOMBRE.find(([re]) => re.test(c.nombre))?.[1];
  if (!id) return null;
  const base = `fotos/trofeos/${id}`;
  const cr = creditoDe(base);
  return cr?.anchos ? { base, anchos: cr.anchos, alt: cr.alt } : null;
};
