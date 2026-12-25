/* Quiz por club: hasta 10 preguntas por partida sacadas del pool del club, repartidas por categorías; al repetir salen preguntas nuevas.
   Récord por club en el navegador (localStorage, clave deb:juegos:quizclub). Teclas 1-4 para responder. */
(function () {
  var J = window.DEBJ; if (!J) return;
  var D = J.datos('jg-datos'); if (!D || !D.preguntas || !D.club) return;
  var cont = document.getElementById('jg-juego'); if (!cont) return;
  var N = D.ronda || 10, TOPE = D.tope || {}, CLAVE = 'quizclub', club = D.club;
  var estado = null, vistas = {}, alTeclado = null;

  function registro() { return J.leer(CLAVE, {}); }
  function fichaHref() { var a = document.querySelector('a[data-ficha-base]'); return a ? a.getAttribute('href').replace('barcelona/', club.s + '/') : '#'; }
  function quitarTeclas() { if (alTeclado) { document.removeEventListener('keydown', alTeclado); alTeclado = null; } }

  /* Elige hasta N preguntas repartidas por categoría (con tope por categoría) y sin dos del mismo grupo. */
  function tomar(pool, previas) {
    var res = (previas || []).slice(), cuenta = {}, grupos = {};
    function registrar(p) { cuenta[p.c] = (cuenta[p.c] || 0) + 1; if (p.g) grupos[p.g] = true; }
    function puede(p, conTope) { return !(p.g && grupos[p.g]) && (!conTope || (cuenta[p.c] || 0) < (TOPE[p.c] || 99)); }
    res.forEach(registrar);
    var barajadas = J.mezclar(pool), porCat = {};
    barajadas.forEach(function (p) { (porCat[p.c] = porCat[p.c] || []).push(p); });
    var cats = J.mezclar(Object.keys(porCat)), avanza = true;
    while (res.length < N && avanza) {
      avanza = false;
      cats.forEach(function (c) {
        if (res.length >= N) return;
        var l = porCat[c];
        while (l.length) { var p = l.shift(); if (puede(p, true)) { res.push(p); registrar(p); avanza = true; break; } }
      });
    }
    if (res.length < N) barajadas.forEach(function (p) { if (res.length < N && res.indexOf(p) < 0 && puede(p, false)) { res.push(p); registrar(p); } });
    return res;
  }
  function armar() {
    var total = Math.min(N, D.preguntas.length);
    var nuevas = D.preguntas.filter(function (p) { return !vistas[p.id]; });
    var sel = tomar(nuevas);
    if (sel.length < total) sel = tomar(D.preguntas.filter(function (p) { return sel.indexOf(p) < 0; }), sel);
    sel.forEach(function (p) { vistas[p.id] = true; });
    return J.mezclar(sel).map(function (p) { return { p: p, op: J.mezclar([p.ok].concat(p.ko)) }; });
  }

  function menu() {
    quitarTeclas(); J.vaciar(cont);
    var r = registro()[club.s];
    var total = Math.min(N, D.preguntas.length);
    cont.appendChild(J.el('p', { class: 'jg-txt', text: 'Partida de ' + total + ' preguntas sobre ' + club.el + ', repartidas entre ' + D.cats.length + ' categorías. Si repites, salen preguntas distintas.' }));
    if (r) cont.appendChild(J.el('p', { class: 'jg-r' }, ['Tu mejor resultado: ', J.el('strong', { text: r.mejor + '/' + r.de }), ' · Partidas: ' + r.partidas]));
    var b = J.el('button', { class: 'boton jg-btn', type: 'button', text: r ? 'Jugar otra partida' : 'Empezar el quiz', onclick: empezar });
    cont.appendChild(b);
  }

  function empezar() { estado = { qs: armar(), i: 0, puntos: 0, fallos: [], porCat: {} }; pregunta(); }

  function pregunta() {
    quitarTeclas(); J.vaciar(cont);
    var e = estado, t = e.qs[e.i], p = t.p, respondida = false;
    cont.appendChild(J.el('p', { class: 'jg-prog', text: 'Pregunta ' + (e.i + 1) + ' de ' + e.qs.length + ' · ' + p.c + ' · Aciertos: ' + e.puntos }));
    cont.appendChild(J.el('div', { class: 'jg-barra', role: 'presentation' }, [J.el('span', { style: 'width:' + Math.round(e.i / e.qs.length * 100) + '%' })]));
    cont.appendChild(J.el('h2', { class: 'jg-q', text: p.q, id: 'jg-q', tabindex: '-1' }));
    var ops = J.el('div', { class: 'jg-ops', role: 'group', 'aria-labelledby': 'jg-q' });
    var resp = J.el('div', { class: 'jg-resp', 'aria-live': 'polite' });
    function responder(o, boton) {
      if (respondida) return; respondida = true;
      var ok = o === p.ok;
      [].forEach.call(ops.querySelectorAll('button'), function (x) { x.disabled = true; if (x.getAttribute('data-v') === p.ok) x.classList.add('jg-ok'); });
      if (!ok) boton.classList.add('jg-ko'); else e.puntos++;
      var c = e.porCat[p.c] = e.porCat[p.c] || { ok: 0, de: 0 }; c.de++; if (ok) c.ok++;
      if (!ok) e.fallos.push(p);
      resp.appendChild(J.el('p', { class: 'jg-fb ' + (ok ? 'jg-fb--ok' : 'jg-fb--ko') }, [J.el('strong', { text: ok ? '¡Correcto! ' : 'No: era «' + p.ok + '». ' }), p.e]));
      var ultimo = e.i + 1 >= e.qs.length;
      var sig = J.el('button', { class: 'boton jg-btn', type: 'button', text: ultimo ? 'Ver resultado' : 'Siguiente', onclick: function () { if (ultimo) fin(); else { e.i++; pregunta(); } } });
      resp.appendChild(sig); sig.focus();
      J.anuncio(ok ? 'Correcto.' : 'Incorrecto. La respuesta era ' + p.ok + '.');
    }
    t.op.forEach(function (o, k) {
      var b = J.el('button', { class: 'jg-op', type: 'button', 'data-v': o }, [J.el('span', { class: 'jg-tecla', 'aria-hidden': 'true', text: String(k + 1) }), o]);
      b.addEventListener('click', function () { responder(o, b); });
      ops.appendChild(b);
    });
    cont.appendChild(ops); cont.appendChild(resp);
    alTeclado = function (ev) {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      var tag = (document.activeElement && document.activeElement.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      var k = parseInt(ev.key, 10);
      if (k >= 1 && k <= t.op.length) { var btns = ops.querySelectorAll('button'); if (!btns[k - 1].disabled) { ev.preventDefault(); btns[k - 1].click(); } }
    };
    document.addEventListener('keydown', alTeclado);
    var q = document.getElementById('jg-q'); if (q && e.i > 0) q.focus();
  }

  function fin() {
    quitarTeclas();
    var e = estado, total = e.qs.length, reg = registro(), previo = reg[club.s];
    var nuevo = !previo || e.puntos / total > previo.mejor / previo.de;
    reg[club.s] = { mejor: nuevo ? e.puntos : previo.mejor, de: nuevo ? total : previo.de, partidas: (previo ? previo.partidas : 0) + 1 };
    J.guardar(CLAVE, reg);
    J.vaciar(cont);
    var ratio = e.puntos / total;
    var frase = ratio === 1 ? '¡Pleno! Sabes mucho ' + club.del + '.' : ratio >= 0.7 ? 'Muy buen resultado: conoces bien ' + club.el + '.' : ratio >= 0.4 ? 'Aprobado: todavía hay detalles ' + club.del + ' por aprender.' : 'Toca repasar la ficha ' + club.del + '.';
    cont.appendChild(J.el('h2', { class: 'jg-q', text: e.puntos + ' de ' + total, tabindex: '-1', id: 'jg-res' }));
    cont.appendChild(J.el('p', { class: 'jg-txt' }, [frase + ' ', nuevo && e.puntos > 0 ? J.el('span', { class: 'jg-nuevo', text: 'Nuevo mejor resultado.' }) : 'Tu mejor resultado: ' + reg[club.s].mejor + '/' + reg[club.s].de + '.']));
    var cats = J.el('ul', { class: 'jg-cats-res', 'aria-label': 'Resultado por categoría' });
    D.cats.forEach(function (c) { var x = e.porCat[c]; if (x) cats.appendChild(J.el('li', {}, [c + ': ', J.el('strong', { text: x.ok + '/' + x.de })])); });
    cont.appendChild(cats);
    if (e.fallos.length) {
      cont.appendChild(J.el('h2', { class: 'jg-sub', text: 'Repaso de lo que has fallado' }));
      var l = J.el('ul', { class: 'jg-repaso' });
      e.fallos.forEach(function (p) { l.appendChild(J.el('li', {}, [J.el('b', { text: p.q }), J.el('span', { text: 'Respuesta: ' + p.ok + '. ' + p.e })])); });
      cont.appendChild(l);
    } else cont.appendChild(J.el('p', { class: 'jg-txt', text: 'No has fallado ninguna.' }));
    cont.appendChild(J.el('button', { class: 'boton jg-btn', type: 'button', text: 'Jugar otra partida', onclick: empezar }));
    cont.appendChild(J.el('a', { class: 'boton jg-btn jg-btn--sec', href: fichaHref(), text: 'Ver la ficha ' + club.del }));
    cont.appendChild(J.el('button', { class: 'jg-link', type: 'button', text: 'Probar el quiz de otro club', onclick: function () { var o = document.getElementById('otros'); if (o) { o.scrollIntoView({ behavior: 'smooth' }); var a = o.querySelector('a'); if (a) a.focus({ preventScroll: true }); } } }));
    var r = document.getElementById('jg-res'); if (r) r.focus();
  }
  menu();
})();
