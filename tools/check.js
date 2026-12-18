/* Gas Law Pinball chemistry check:  node tools/check.js [index.html] [N per station]
   Loads the CORE block (between CORE-START and CORE-END) and, with a seeded random generator, makes N questions for every
   station of every table (both courses) plus the Tilt Test, then checks each one:
   1. Predict questions: the answer (up / down / same) matches the before and after gas states; both states obey PV = nRT;
      every locked (🔒) variable really stays the same; both wrong choices have a reason; why, 2 hints, method card and video exist.
   2. Calculations: the answer is worked out again here from the givens as written (a second, independent formula per law).
   3. Sig figs: the answer's sig figs are worked out again here (× ÷ → fewest sig figs; + − → fewest decimal places;
      °C + 273.15 keeps the ones place); every given has at least that many; the shown answer fmtN(answer, sf) has exactly
      sf sig figs by chemparse.v2.js (Dr. Dan's rule) and reads back as the rounded answer.
   4. Givens are written so their sig figs are clear (no "120" or "1.20e3"); temperatures in °C are whole numbers, never 0.
   5. Traps (common-mistake answers) never fall within 3% of the right answer, so a right answer can't be called a mistake.
   6. Text: no NaN, undefined or Infinity; the °C → K step appears whenever a °C temperature is given to a gas law.
   7. Tables: unique ids, the mixer and Dalton's law only reach CHEM 1A, every station fits at least one of its table's laws.
   8. A hand-checked list of known answers (Boyle, Charles, Gay-Lussac, combined, ideal, Dalton). */
const fs = require('fs'), path = require('path');
const file = process.argv[2] || path.join(__dirname, '..', 'index.html');
const N = +process.argv[3] || 150;
const src = fs.readFileSync(file, 'utf8');
const core = src.split('/*CORE-START*/')[1].split('/*CORE-END*/')[0];
const K = new Function(core + '\nreturn {R,KOFF,PU,LAW,LEARN,TABLES,TEST,STN,CONT,VIDEO_FOR,makeQ,tableFor,tablesFor,fmtN,sfOf,s3,molarMass,predictQ,comboQ,gBoyle,gTemp,gCombined,gAvog,gIdeal,gDalton,VP,setRNG:f=>{RNG=f}};')();
const CP = require(path.join(__dirname, '..', '..', 'games', 'brand', 'chemparse.v2.js'));
const methodsSrc = fs.readFileSync(path.join(__dirname, '..', '..', 'games', 'brand', 'methods.v1.js'), 'utf8');
let fails = 0, checked = 0; const seen = new Map();
const bad = m => { fails++; const k = m.replace(/^\S+ \S+/, '').replace(/[\d.]+/g, '#'); seen.set(k, (seen.get(k) || 0) + 1); if (seen.get(k) <= 3) console.log('  ✗ ' + m); };
/* seeded random numbers (mulberry32) so a failure can be reproduced */
function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
K.setRNG(mulberry(20261216));
const rel = (a, b) => Math.abs(a - b) / Math.max(Math.abs(a), Math.abs(b), 1e-12);
const methodOK = id => methodsSrc.includes("'" + id + "'");
const plain = h => String(h).replace(/<[^>]+>/g, '');

/* ---------- independent answers from the givens (as written) ---------- */
function G(q, sym, i) { return q.given.find(g => g.sym === sym && String(g.i) === String(i)); }
const Kel = g => g.v + 273.15;
const atm = g => g.v / ({ atm: 1, mmHg: 760, kPa: 101.325 })[g.u];
const L = g => g.u === 'mL' ? g.v / 1000 : g.v;
function second(q) {
  const S = q.solve, law = q.law;
  if (law === 'boyle') {
    if (S === 'P2') return G(q, 'P', 1).v * (G(q, 'V', 1).v / G(q, 'V', 2).v);                        // P₂ = P₁ × (V₁/V₂)
    const p2 = atm(G(q, 'P', 2)) * ({ atm: 1, mmHg: 760, kPa: 101.325 })[G(q, 'P', 1).u];             // same unit as P₁
    return G(q, 'V', 1).v * (G(q, 'P', 1).v / p2);
  }
  if (law === 'charles' || law === 'gay') { const X = law === 'charles' ? 'V' : 'P'; return G(q, X, 1).v * (Kel(G(q, 'T', 2)) / Kel(G(q, 'T', 1))); }
  if (law === 'kelvin') { const X = G(q, 'V', 1) ? 'V' : 'P'; return Kel(G(q, 'T', 1)) * (G(q, X, 2).v / G(q, X, 1).v); }
  if (law === 'combined') {
    const n = atm(G(q, 'P', 1)) * L(G(q, 'V', 1)) / (K.R * Kel(G(q, 'T', 1)));                        // moles from state 1, then PV = nRT for state 2
    if (S === 'V2') { const v = n * K.R * Kel(G(q, 'T', 2)) / atm(G(q, 'P', 2)); return G(q, 'V', 1).u === 'mL' ? v * 1000 : v; }
    return n * K.R * Kel(G(q, 'T', 2)) / L(G(q, 'V', 2)) * ({ atm: 1, mmHg: 760, kPa: 101.325 })[G(q, 'P', 1).u];
  }
  if (law === 'avog') { if (S === 'V2') return G(q, 'n', 2).v / G(q, 'n', 1).v * G(q, 'V', 1).v; return G(q, 'V', 2).v / G(q, 'V', 1).v * G(q, 'n', 1).v; }
  if (law === 'ideal' || law === 'idealm') {
    const P = G(q, 'P', ''), V = G(q, 'V', ''), T = G(q, 'T', ''), n = G(q, 'n', ''), m = G(q, 'm', '');
    const mol = n ? n.v : m ? m.v / K.molarMass(q.gas) : null;
    if (S === 'P') return mol * K.R * Kel(T) / L(V) * ({ atm: 1, mmHg: 760, kPa: 101.325 })[q.unit];
    if (S === 'V') return mol * K.R * Kel(T) / atm(P);
    if (S === 'n') return atm(P) * L(V) / (K.R * Kel(T));
    if (S === 'm') return atm(P) * L(V) / (K.R * Kel(T)) * K.molarMass(q.gas);
    if (S === 'T') return atm(P) * L(V) / (mol * K.R);
  }
  if (law === 'dalton') {
    if (S === 'Ptot') return q.given.reduce((a, g) => a + g.v, 0);
    if (S === 'Pdry') return G(q, 'P', 'total').v - G(q, 'P', 'H₂O').v;
    if (S === 'Pa') { const a = G(q, 'n', 'He').v, b = G(q, 'n', 'N₂').v; return a / (a + b) * G(q, 'P', 'total').v; }
  }
  return NaN;
}
/* ---------- independent sig figs ---------- */
const dp = s => (String(s).split('.')[1] || '').length;
function sfRule(q) {
  const S = q.solve;
  if (q.law === 'dalton' && S === 'Ptot') { const d = Math.min(...q.given.map(g => dp(g.s))), x = q.given.reduce((a, g) => a + g.v, 0); return d ? CP.sfCount(x.toFixed(d)) : String(Math.round(x)).length; }
  if (q.law === 'dalton' && S === 'Pdry') { const d = Math.min(dp(G(q, 'P', 'total').s), dp(G(q, 'P', 'H₂O').s)), x = G(q, 'P', 'total').v - G(q, 'P', 'H₂O').v; return d ? CP.sfCount(x.toFixed(d)) : String(Math.round(x)).length; }
  if (q.law === 'dalton' && S === 'Pa') { const a = G(q, 'n', 'He'), b = G(q, 'n', 'N₂'), d = Math.min(dp(a.s), dp(b.s)), tot = (a.v + b.v).toFixed(d); return Math.min(CP.sfCount(a.s), CP.sfCount(tot), CP.sfCount(G(q, 'P', 'total').s)); }
  return Math.min(...q.given.filter(g => g.sym !== 'R').map(g => g.temp ? String(Math.round(g.v + 273.15)).length : CP.sfCount(g.s)));
}
/* ---------- one question ---------- */
function checkQ(q, where) {
  checked++;
  const txt = JSON.stringify([q.prompt, q.question, q.why, q.not, q.hints, q.steps, q.traps && q.traps.map(t => t.msg)].filter(x => x !== undefined));
  if (/NaN|undefined|Infinity|null/.test(txt)) bad(`${where}: NaN/undefined/null in text (${q.law})`);
  if (!q.topic) bad(`${where}: no topic`);
  if (!methodOK(q.method)) bad(`${where}: unknown method card ${q.method}`);
  if (!K.VIDEO_FOR[q.video]) bad(`${where}: unknown video ${q.video}`);
  if (!q.hints || q.hints.length < 2 || q.hints.some(h => !h)) bad(`${where}: needs 2 hints`);
  for (const s of [q.before, q.after]) { if (!s || !['P', 'V', 'T', 'n'].every(k => isFinite(s[k]) && s[k] > 0)) { bad(`${where}: bad gas state ${JSON.stringify(s)}`); return; }
    if (rel(s.P * s.V, s.n * K.R * s.T) > 1e-9) bad(`${where}: a gas state breaks PV = nRT (${q.law})`); }
  if (q.kind === 'predict') {
    const map = { P: 'P', V: 'V', u: 'T', Ptot: 'P', Pa: 'Pa', chi: 'chi', d: 'd' }, k = map[q.ask];
    if (q.ask === 'd' && !(rel(q.before.d, q.before.n / q.before.V) < 1e-9 && rel(q.after.d, q.after.n / q.after.V) < 1e-9)) bad(`${where}: density is not n/V`);
    let b = q.before[k], a = q.after[k];
    if (q.ask === 'Pa') { b = q.before.P; a = q.after.Pa; }
    if (q.ask === 'chi') { b = 1; a = q.before.n / q.after.n; }
    const want = rel(a, b) < 1e-9 ? 'same' : a > b ? 'up' : 'down';
    if (want !== q.answer) bad(`${where}: ${q.ask} goes ${want} but answer is ${q.answer} (${q.law})`);
    for (const v of q.lock) if (rel(q.before[v], q.after[v]) > 1e-9) bad(`${where}: 🔒 ${v} changed (${q.law})`);
    const st = K.STN[q.station]; if (st && st.v && q.station !== 'mixer' && q.law !== 'combo' && rel(q.before[st.v], q.after[st.v]) < 1e-3) bad(`${where}: the ${q.station} changed nothing`);
    if (q.station === 'heat' && !(q.after.T > q.before.T)) bad(`${where}: heat lamp did not raise T`);
    if (q.station === 'ice' && !(q.after.T < q.before.T)) bad(`${where}: ice bath did not lower T`);
    for (const o of ['up', 'down', 'same']) if (o !== q.answer && !(q.not[o] && plain(q.not[o]).length > 20)) bad(`${where}: no reason for wrong choice ${o}`);
    if (!q.why || plain(q.why).length < 30) bad(`${where}: short why`);
    if (!/[🔥🧊🗜📦⛽🚰🎈🧰]/u.test(q.prompt)) bad(`${where}: prompt does not name the bumper`);
    return;
  }
  /* calculation */
  if (!(q.answer > 0) || q.answer >= 1e5 || q.answer < 1e-3) bad(`${where}: answer out of range ${q.answer} (${q.law} ${q.solve})`);
  const a2 = second(q);
  if (!(rel(a2, q.answer) < 1e-9)) bad(`${where}: answer ${q.answer} but the second way gives ${a2} (${q.law} ${q.solve})`);
  const sf = sfRule(q);
  if (sf !== q.sf) bad(`${where}: sig figs ${q.sf} but the rules give ${sf} (${q.law} ${q.solve})`);
  for (const g of q.given) {
    if (g.sym === 'R') continue;
    if (g.temp) { if (!/^-?\d+$/.test(g.s) || g.v === 0) bad(`${where}: temperature written as ${g.s}`); if (!g.label && g.v % 10 === 0) bad(`${where}: temperature ${g.s} °C ends in 0, so its place value is unclear`); if (!/273\.15/.test(JSON.stringify(q.steps)) && q.law !== 'dalton') bad(`${where}: °C given but no K step`); continue; }
    if (/e/i.test(g.s) || (!g.s.includes('.') && /0$/.test(g.s))) bad(`${where}: given ${g.s} has unclear sig figs`);
    if (q.law !== 'dalton' && CP.sfCount(g.s) < q.sf) bad(`${where}: given ${g.s} has fewer sig figs than the answer`);
  }
  const shown = K.fmtN(q.answer, q.sf);
  if (CP.sfCount(shown) !== q.sf) bad(`${where}: shown answer ${shown} does not have ${q.sf} sig figs`);
  if (rel(CP.parseValue(shown), Number(q.answer.toPrecision(q.sf))) > 1e-9) bad(`${where}: shown answer ${shown} does not read back as ${q.answer}`);
  for (const t of q.traps) { if (!(rel(t.v, q.answer) > 0.03)) bad(`${where}: trap ${t.slip} is within 3% of the answer`); if (!t.msg || !t.slip) bad(`${where}: trap without message`); }
  if (!q.unit) bad(`${where}: no unit`);
  if (!q.steps || q.steps.filter(Boolean).length < 2) bad(`${where}: fewer than 2 worked steps`);
}

console.log('1–6. Every table, every station, both courses (' + N + ' each)');
const counts = {};
for (const course of ['1A', '3A']) {
  const defs = [...K.tablesFor(K.LEARN, course), ...K.tablesFor(K.TABLES, course), K.tableFor(K.TEST, course)];
  for (const d of defs) for (const st of new Set(d.st)) for (let i = 0; i < N; i++) {
    let q; try { q = K.makeQ(st, d, course); } catch (e) { bad(`${course} ${d.id}/${st}: throws ${e.message}`); break; }
    if (course === '3A' && (q.law === 'dalton' || st === 'mixer')) bad(`${course} ${d.id}: Dalton reached CHEM 3A`);
    counts[q.law + ':' + q.kind + (q.solve ? ':' + q.solve : '')] = (counts[q.law + ':' + q.kind + (q.solve ? ':' + q.solve : '')] || 0) + 1;
    checkQ(q, `${course} ${d.id}/${st}`);
  }
}
/* every answer kind gets an extra run with the unit mixer on */
for (const course of ['1A', '3A']) for (let i = 0; i < N * 4; i++) {
  const o = { course, units: true };
  for (const [f, st, law] of [[K.gBoyle, 'squeeze'], [K.gBoyle, 'expand'], [K.gCombined, 'heat'], [K.gCombined, 'expand'], [K.gIdeal, 'gauge', 'ideal'], [K.gIdeal, 'gauge', 'idealm']]) {
    const q = f(st, Object.assign({ law }, o)); if (q) checkQ(q, `${course} units ${q.law}/${st}`);
  }
  for (const st of ['heat', 'ice']) for (const law of ['charles', 'gay']) for (const fT of [false, true]) { const q = K.gTemp(st, o, law, fT); if (q) checkQ(q, `${course} units ${law}${fT ? ' find T' : ''}/${st}`); }
}
console.log('   question kinds made: ' + Object.keys(counts).length);
for (const need of ['boyle:calc:P2', 'boyle:calc:V2', 'charles:calc:V2', 'gay:calc:P2', 'kelvin:calc:T2', 'combined:calc:V2', 'combined:calc:P2', 'avog:calc:V2', 'avog:calc:n2', 'ideal:calc:P', 'ideal:calc:V', 'ideal:calc:n', 'ideal:calc:T', 'idealm:calc:m', 'dalton:calc:Ptot', 'dalton:calc:Pdry', 'dalton:calc:Pa',
  'gay:predict', 'charles:predict', 'boyle:predict', 'avog:predict', 'pn:predict', 'kmt:predict', 'combo:predict', 'dalton:predict'])
  if (!counts[need]) bad('never made: ' + need);
/* predict answers: every scenario reaches all its answers */
const pa = {};
for (let i = 0; i < 400; i++) for (const st of ['heat', 'ice', 'squeeze', 'expand', 'pump', 'valve']) { const q = K.comboQ(st); pa['combo:' + q.answer] = 1; }
for (const a of ['up', 'down', 'same']) if (!pa['combo:' + a]) bad('combo never answers ' + a);

console.log('7. Tables');
const ids = [...K.LEARN, ...K.TABLES].map(t => t.id);
if (new Set(K.LEARN.map(t => t.id)).size !== K.LEARN.length || new Set(K.TABLES.map(t => t.id)).size !== K.TABLES.length) bad('duplicate table ids');
for (const d of [...K.LEARN, ...K.TABLES, K.TEST]) {
  if (!(d.goal > 0) || !(d.st.length >= 4 && d.st.length <= 5)) bad(`${d.id}: goal or station count`);
  for (const l of d.laws) if (!K.LAW[l]) bad(`${d.id}: unknown law ${l}`);
  for (const course of ['1A', '3A']) { if (d.c && d.c !== course) continue; const t = K.tableFor(d, course); for (const st of t.st) if (!t.laws.some(l => K.LAW[l].st.includes(st))) bad(`${d.id} ${course}: station ${st} fits none of the table's laws`); }
}
if (K.tablesFor(K.TABLES, '3A').some(t => t.id === 'dalton')) bad('Dalton Depot shows for CHEM 3A');
console.log('   ' + ids.length + ' tables');

console.log('8. Hand-checked answers');
const hand = [
  ['Boyle 2.50 atm × 3.00 L / 1.20 L', 2.50 * 3.00 / 1.20, 6.25],
  ['Charles 2.00 L, 25 → 100 °C', 2.00 * 373.15 / 298.15, 2.503],
  ['Gay-Lussac 1.50 atm, 20 → 80 °C', 1.50 * 353.15 / 293.15, 1.807],
  ['Combined 1.00 atm 5.00 L 25 °C → 2.00 atm 50 °C', 1.00 * 5.00 * 323.15 / (298.15 * 2.00), 2.710],
  ['Ideal n = (1.00)(22.4)/(0.08206)(273.15)', 1.00 * 22.4 / (0.08206 * 273.15), 0.9994],
  ['Ideal m of 10.0 L N₂ at 2.00 atm 27 °C', 2.00 * 10.0 / (0.08206 * 300.15) * K.molarMass('N2'), 22.75],
  ['Dalton 748 − 23.8 mmHg', 748 - 23.8, 724.2]];
for (const [t, got, want] of hand) if (rel(got, want) > 0.002) bad(`${t}: ${got} vs ${want}`);
if (K.molarMass('N2') !== 28.014 || K.molarMass('CO2') !== 44.009 || K.molarMass('Ar') !== 39.95) bad('molar masses');
if (K.fmtN(380, 3) !== '380.' || K.fmtN(6000, 2) !== '6.0 × 10³' || K.fmtN(0.04721, 3) !== '0.0472' || K.fmtN(1234.4, 4) !== '1234') bad('fmtN display rule');
if (K.s3(120) !== null || K.s3(2.5) !== '2.50') bad('s3');

console.log(`\n${checked} questions checked`);
if (fails) { console.log(`✗ ${fails} problems`); process.exit(1); }
console.log('✓ all checks pass');
