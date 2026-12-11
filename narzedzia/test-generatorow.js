// Test obciążeniowy generatorów zadań: node narzedzia/test-generatorow.js [liczba losowań na temat]
const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'web', 'index.html'), 'utf8');
const dane = html.match(/<script type="application\/json" id="dane"[^>]*>([\s\S]*?)<\/script>/)[1];
const gen = html.match(/<script id="gen"[^>]*>([\s\S]*?)<\/script>/)[1];
const document = { getElementById: () => ({ textContent: dane }) };
const QZ = new Function('document', gen + '\nreturn QZ;')(document);
const D = JSON.parse(dane);
const N = +process.argv[2] || 400;
const ids = new Set(D.T.map(t => t[0]));
let err = 0, cnt = 0, calc = 0;
const bad = s => s == null || /NaN|undefined|Infinity|null|\[object/.test(String(s));
const fail = (id, msg, q) => { if (err++ < 30) console.log('BŁĄD', id, msg, q ? JSON.stringify(q).slice(0, 300) : ''); };
for (const id of Object.keys(QZ.G)) if (!ids.has(id)) fail(id, 'generator dla nieistniejącego tematu');
for (const id of ids) {
  if (!QZ.has(id)) { fail(id, 'temat bez zadań'); continue; }
  for (const mode of QZ.hasCalc(id) ? ['calc', ''] : ['']) {
    for (let i = 0; i < N; i++) {
      const q = QZ.make(id, mode);
      cnt++;
      if (!q) { fail(id, 'make zwróciło null (' + mode + ')'); continue; }
      if (q.calc) calc++;
      if (q.opts.length !== 5) fail(id, 'nie 5 opcji', q);
      if (new Set(q.opts).size !== 5) fail(id, 'powtórzone opcje', q);
      if (q.opts[q.ok] !== q.a) fail(id, 'zły indeks odpowiedzi', q);
      if ([q.q, q.a, ...q.opts, ...q.h, ...q.s].some(bad)) fail(id, 'NaN/undefined', q);
      if (!q.s.length) fail(id, 'puste rozwiązanie', q);
      if (q.calc && !q.h.length) fail(id, 'brak podpowiedzi', q);
    }
  }
}
console.log(`Tematy: ${ids.size}, z zadaniami rachunkowymi: ${Object.keys(QZ.G).length}, losowań: ${cnt} (rachunkowych ${calc}), błędów: ${err}`);
process.exit(err ? 1 : 0);
