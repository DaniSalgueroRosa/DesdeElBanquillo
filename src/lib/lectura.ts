// Tiempo de lectura estimado: unas 200 palabras por minuto, mínimo 1 minuto.
const PALABRAS_POR_MINUTO = 200;

export function minutosLectura(texto: string | undefined): number {
  const palabras = (texto ?? '')
    .replace(/^---[\s\S]*?---/, ' ')
    .replace(/[#>*_`|\[\]()]/g, ' ')
    .split(/\s+/)
    .filter((p) => /[\p{L}\p{N}]/u.test(p)).length;
  return Math.max(1, Math.ceil(palabras / PALABRAS_POR_MINUTO));
}

export const textoLectura = (minutos: number) => `${minutos} min de lectura`;
