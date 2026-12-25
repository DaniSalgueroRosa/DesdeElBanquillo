/* Quiz de fútbol: 10 preguntas por partida, reto diario con semilla por fecha y récord guardado en el navegador. */
(function () {
  var J = window.DEBJ; if (!J) return;
  var todas = J.datos('jg-datos'); if (!todas) return;
  var cats = J.datos('jg-cats') || [];
  var cont = document.getElementById('jg-juego'); if (!cont) return;
  var N = 10, estado = null;

  function menu() {
    J.vaciar(cont);
    var r = J.leer('quiz', { mejor: 0, partidas: 0, diario: {} });
    var hoy = J.hoy(), hecho = r.diario && r.diario[hoy];
    var sel = J.el('div', { class: 'jg-cats', role: 'group', 'aria-label': 'Categorías' });
    cats.forEach(function (c) {
      var n = todas.filter(function (p) { return p.c === c; }).length;
      if (!n) return;
      var id = 'cat-' + J.norm(c).replace(/ /g, '-');
      var inp = J.el('input', { type: 'checkbox', id: id, value: c, checked: 'checked' });
      sel.appendChild(J.el('label', { class: 'jg-chip', for: id }, [inp, J.el('span', { text: c + ' (' + n + ')' })]));
    });
    cont.appendChild(J.el('p', { class: 'jg-r' }, ['Récord: ', J.el('strong', { text: r.mejor + '/' + N }), ' · Partidas jugadas: ' + r.partidas]));
    cont.appendChild(J.el('h2', { class: 'jg-sub', text: 'Reto diario' }));
    cont.appendChild(J.el('p', { class: 'jg-txt', text: hecho != null ? 'Hoy ya has jugado: ' + hecho + '/' + N + '. Mañana habrá preguntas nuevas, o juega una partida libre.' : 'Las mismas 10 preguntas para todos los que juegan hoy. Una vez al día cuenta como reto.' }));
    cont.appendChild(J.el('button', { class: 'boton jg-btn', type: 'button', text: hecho != null ? 'Repetir el reto de hoy' : 'Jugar el reto de hoy', onclick: function () { empezar(true); } }));
    cont.appendChild(J.el('h2', { class: 'jg-sub', text: 'Partida libre' }));
    cont.appendChild(J.el('p', { class: 'jg-txt', text: 'Elige las categorías y juega 10 preguntas al azar.' }));
    cont.appendChild(sel);
    cont.appendChild(J.el('button', { class: 'boton jg-btn', type: 'button', text: 'Empezar partida', onclick: function () {
      var marcadas = [].slice.call(sel.querySelectorAll('input:checked')).map(function (i) { return i.value; });
      if (!marcadas.length) { J.anuncio('Elige al menos una categoría.'); return; }
      empezar(false, marcadas);
    } }));
  }

  function empezar(diario, categorias) {
    var pool = diario ? todas : todas.filter(function (p) { return categorias.indexOf(p.c) >= 0; });
    var rnd = diario ? J.rng(J.hash('quiz|' + J.hoy())) : Math.random;
    var orden;
    if (diario) {
      /* Reto diario: repartido entre categorías para que no se repita el tema. */
      var porCat = {}; pool.forEach(function (p) { (porCat[p.c] = porCat[p.c] || []).push(p); });
      var ks = Object.keys(porCat).sort(); orden = [];
      ks.forEach(function (k) { porCat[k] = J.mezclar(porCat[k], rnd); });
      var vuelta = 0;
      while (orden.length < N && vuelta < 20) { ks.forEach(function (k) { if (orden.length < N && porCat[k][vuelta]) orden.push(porCat[k][vuelta]); }); vuelta++; }
      orden = J.mezclar(orden, rnd);
    } else { orden = J.mezclar(pool, rnd).slice(0, N); }
    estado = { diario: diario, preguntas: orden.map(function (p) { return { p: p, op: J.mezclar([p.ok].concat(p.ko), rnd) }; }), i: 0, puntos: 0, resp: [] };
    pregunta();
  }

  function pregunta() {
    J.vaciar(cont);
    var e = estado, t = e.preguntas[e.i], p = t.p;
    cont.appendChild(J.el('p', { class: 'jg-prog', text: 'Pregunta ' + (e.i + 1) + ' de ' + e.preguntas.length + ' · ' + p.c + ' · Aciertos: ' + e.puntos }));
    cont.appendChild(J.el('div', { class: 'jg-barra', role: 'presentation' }, [J.el('span', { style: 'width:' + Math.round(e.i / e.preguntas.length * 100) + '%' })]));
    cont.appendChild(J.el('h2', { class: 'jg-q', text: p.q, tabindex: '-1', id: 'jg-q' }));
    var ul = J.el('div', { class: 'jg-ops', role: 'group', 'aria-labelledby': 'jg-q' });
    var resp = J.el('div', { class: 'jg-resp', 'aria-live': 'polite' });
    t.op.forEach(function (o) {
      var b = J.el('button', { class: 'jg-op', type: 'button', text: o });
      b.addEventListener('click', function () {
        var ok = o === p.ok;
        [].forEach.call(ul.querySelectorAll('button'), function (x) { x.disabled = true; if (x.textContent === p.ok) x.classList.add('jg-ok'); });
        if (!ok) b.classList.add('jg-ko');
        if (ok) e.puntos++;
        e.resp.push(ok);
        J.vaciar(resp);
        resp.appendChild(J.el('p', { class: 'jg-fb ' + (ok ? 'jg-fb--ok' : 'jg-fb--ko') }, [J.el('strong', { text: ok ? '¡Correcto! ' : 'No: era «' + p.ok + '». ' }), p.e]));
        var ultimo = e.i + 1 >= e.preguntas.length;
        var sig = J.el('button', { class: 'boton jg-btn', type: 'button', text: ultimo ? 'Ver resultado' : 'Siguiente', onclick: function () { if (ultimo) fin(); else { e.i++; pregunta(); } } });
        resp.appendChild(sig); sig.focus();
      });
      ul.appendChild(b);
    });
    cont.appendChild(ul); cont.appendChild(resp);
    var q = document.getElementById('jg-q'); if (q && e.i > 0) q.focus();
  }

  function fin() {
    var e = estado, r = J.leer('quiz', { mejor: 0, partidas: 0, diario: {} });
    r.partidas = (r.partidas || 0) + 1; r.mejor = Math.max(r.mejor || 0, e.puntos);
    if (e.diario) { r.diario = r.diario || {}; if (r.diario[J.hoy()] == null) r.diario[J.hoy()] = e.puntos; }
    J.guardar('quiz', r);
    J.vaciar(cont);
    var frase = e.puntos === e.preguntas.length ? '¡Pleno! Sabes de fútbol español.' : e.puntos >= 7 ? 'Muy buen partido.' : e.puntos >= 4 ? 'Aprobado: a por la revancha.' : 'Toca estudiar las fichas de los clubes.';
    cont.appendChild(J.el('h2', { class: 'jg-q', text: e.puntos + ' de ' + e.preguntas.length }));
    cont.appendChild(J.el('p', { class: 'jg-txt', text: frase + (e.puntos >= r.mejor ? ' Es tu récord en este navegador.' : ' Tu récord: ' + r.mejor + '.') }));
    var fila = J.el('div', { class: 'jg-puntos', 'aria-label': 'Resumen de respuestas' });
    e.resp.forEach(function (ok, i) { fila.appendChild(J.el('span', { class: ok ? 'jg-p jg-p--ok' : 'jg-p jg-p--ko', title: 'Pregunta ' + (i + 1) + (ok ? ': acierto' : ': fallo'), text: ok ? '✓' : '✗' })); });
    cont.appendChild(fila);
    var compartir = e.diario ? 'Reto diario de Desde el banquillo: ' + e.puntos + '/' + e.preguntas.length : 'Quiz de Desde el banquillo: ' + e.puntos + '/' + e.preguntas.length;
    cont.appendChild(J.el('p', { class: 'jg-txt jg-copia', text: compartir + ' ' + e.resp.map(function (o) { return o ? '🟩' : '🟥'; }).join('') }));
    cont.appendChild(J.el('button', { class: 'boton jg-btn', type: 'button', text: 'Volver al menú', onclick: menu }));
  }

  menu();
})();
