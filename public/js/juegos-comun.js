/* Utilidades comunes de los juegos de Desde el banquillo (script clásico, sin módulos: funciona también abriendo web/ desde el disco). */
(function () {
  var J = (window.DEBJ = window.DEBJ || {});
  J.norm = function (s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim(); };
  J.hash = function (s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  J.rng = function (a) { return function () { a |= 0; a = (a + 0x6d2b79f5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  J.mezclar = function (arr, rnd) { var r = arr.slice(); rnd = rnd || Math.random; for (var i = r.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = r[i]; r[i] = r[j]; r[j] = t; } return r; };
  /* Fecha de hoy en Madrid (AAAA-MM-DD): sirve de semilla del reto diario. */
  J.hoy = function () { try { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid' }).format(new Date()); } catch (e) { return new Date().toISOString().slice(0, 10); } };
  /* localStorage con try/catch: puede fallar o venir vacío; los juegos funcionan igual sin él. */
  J.guardar = function (clave, valor) { try { localStorage.setItem('deb:juegos:' + clave, JSON.stringify(valor)); } catch (e) {} };
  J.leer = function (clave, defecto) { try { var v = localStorage.getItem('deb:juegos:' + clave); return v == null ? defecto : JSON.parse(v); } catch (e) { return defecto; } };
  J.datos = function (id) { var el = document.getElementById(id); try { return JSON.parse(el.textContent || 'null'); } catch (e) { return null; } };
  /* Ruta de los escudos: se toma de una <img> que genera el servidor (así vale en el servidor y abriendo web/ desde el disco). */
  J.escudo = function (slug) {
    var base = document.querySelector('img[data-escudo-base]');
    if (!base) return '';
    return base.getAttribute('src').replace(/[^/]+\.png$/, slug + '.png');
  };
  J.el = function (tag, attrs, hijos) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) { if (k === 'class') e.className = attrs[k]; else if (k === 'text') e.textContent = attrs[k]; else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), attrs[k]); else e.setAttribute(k, attrs[k]); }
    (hijos || []).forEach(function (h) { if (h != null) e.appendChild(typeof h === 'string' ? document.createTextNode(h) : h); });
    return e;
  };
  J.img = function (slug, tam) { var i = J.el('img', { class: 'jg-escudo', src: J.escudo(slug), width: tam || 40, height: tam || 40, alt: '', decoding: 'async' }); return i; };
  J.vaciar = function (e) { while (e.firstChild) e.removeChild(e.firstChild); return e; };
  J.anuncio = function (texto) { var a = document.getElementById('jg-anuncio'); if (a) a.textContent = texto; };
  J.nombreCorto = function (n) { return n; };
})();
