// Copia la web generada (dist) a ../web con rutas relativas,
// para abrirla con doble clic o con Live Server sin servidor propio.
import { cp, readdir, readFile, writeFile, rm, stat } from 'node:fs/promises';
import { join, relative, dirname, extname, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = fileURLToPath(new URL('..', import.meta.url));
const dist = join(raiz, 'dist');
const destino = process.argv[2] ?? join(raiz, '..', 'web');

async function* archivos(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* archivos(p); else yield p;
  }
}
async function existe(p) { try { await stat(p); return true; } catch { return false; } }

function relativa(desdeArchivo, ruta) {
  const [camino, resto = ''] = ruta.split(/(?=[?#])/);
  let objetivo = camino.replace(/^\//, '');
  if (objetivo === '' || objetivo.endsWith('/')) objetivo += 'index.html';
  else if (!extname(objetivo)) objetivo += '/index.html';
  const base = posix.dirname(relative(dist, desdeArchivo).split('\\').join('/'));
  let r = posix.relative(base, objetivo);
  if (!r.startsWith('.')) r = './' + r;
  return r + resto;
}

await rm(destino, { recursive: true, force: true }).catch(() => {});
await cp(dist, destino, { recursive: true, force: true });
for await (const f of archivos(destino)) {
  const ext = extname(f);
  if (ext !== '.html' && ext !== '.css') continue;
  const original = join(dist, relative(destino, f));
  let t = await readFile(f, 'utf8');
  t = t.replace(/(\s(?:href|src|action)=")(\/(?!\/)[^"]*)"/g, (_, a, r) => `${a}${relativa(original, r)}"`);
  // srcset: lista de rutas con descriptores (p. ej. «/fotos/a-1280.webp 1280w, /fotos/a-1920.webp 1920w»)
  t = t.replace(/(\ssrcset=")([^"]*)"/g, (_, a, lista) => `${a}${lista.split(',').map((c) => {
    const [u, ...d] = c.trim().split(/\s+/);
    return (u.startsWith('/') && !u.startsWith('//') ? relativa(original, u) : u) + (d.length ? ' ' + d.join(' ') : '');
  }).join(', ')}"`);
  t = t.replace(/url\((['"]?)(\/(?!\/)[^)'"]*)\1\)/g, (_, q, r) => `url(${q}${relativa(original, r)}${q})`);
  await writeFile(f, t);
}
console.log('Web local lista en', destino);
