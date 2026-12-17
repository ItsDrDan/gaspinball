/* Gas Law Pinball table test:  node tools/sim.js [seconds per table, default 150] [seed]
   Opens the game headless (Playwright + Chromium, from github/node_modules) and lets a simple bot play every Pinball
   Table, every Gas School table and the Tilt Test with the physics run directly (no rendering wait). The bot flips
   when a ball comes down near a flipper, launches with a random plunger pull and answers every question right away.
   Math.random is seeded, so a failure can be played again with the same seed.

   Checks for each table:
   1. no script errors; the ball never leaves the table (x 0..400, y above -40)
   2. question pace: at least 2 Gas Lab questions, and no more than 7 a minute (questions only come from the Lab)
   3. no stuck ball: the main ball never sits still in play for more than 6 s, and never stays within 30 units
      of one spot for 8 s (a pocket the stuck-kick can't free)
   4. the ramp, the P-V-T targets and the Gas Lab are reached on every layout (summed over the tables that use it)
   5. the ball's size follows V; heat and weight (GP) stay in their limits
   Shared files the page loads from itsdrdan.github.io are served from the local clones next to this repo. */
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');                       /* github/ (all clones) */
const { chromium } = require(path.join(ROOT, 'node_modules', 'playwright'));
const SECS = +process.argv[2] || 150, SEED = +process.argv[3] || 20261216, PAGE = process.argv[4] || 'index.html';
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => {
  const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});

(async () => {
  await new Promise(ok => srv.listen(0, ok)); const port = srv.address().port;
  const browser = await chromium.launch(); const page = await browser.newPage();
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.route(/^https:\/\/itsdrdan\.github\.io\//, rt => {
    const f = path.join(ROOT, decodeURIComponent(new URL(rt.request().url()).pathname));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return rt.fulfill({ status: 404, body: '' });
    return rt.fulfill({ status: 200, contentType: TYPES[path.extname(f)] || 'application/octet-stream', body: fs.readFileSync(f) });
  });
  await page.route(/youtube|google|gstatic/, rt => rt.abort());
  await page.addInitScript(seed => { let a = seed; window.__seed = n => { a = n; }; Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; try { localStorage.setItem('ddTourSeen-gaspinball', '1'); } catch (e) {} }, SEED);
  await page.goto(`http://localhost:${port}/gaspinball/${PAGE}?mute=1`);
  await page.waitForFunction(() => typeof physics === 'function' && typeof setup === 'function');

  const res = await page.evaluate(([SECS, SAFE_ON, TRACE, TEV, SEED]) => {
    const out = []; const stopLoop = () => { if (RAF) { cancelAnimationFrame(RAF); RAF = 0; } };
    const play = (mode, course, lv) => {
      __seed(SEED * 31 + out.length * 7919); SND = false; S.mode = mode; S.course = course; S.lv = lv; setup(); stopLoop(); S.safety = SAFE_ON; S.def = Object.assign({}, S.def, { goal: 999 });
      document.getElementById('goBtn').click(); stopLoop();
      const st = { table: S.def.t, mode, course, layout: typeof LAYOUT==='object'?LAYOUT.name:'v1.3', q: 0, ramps: 0, drops: 0, labs: 0, mission: false, drains: 0, escapes: 0, stuck: 0, maxStill: 0, err: '', rmin: 99, rmax: 0, tCh: 0, tUn: 0 };
      const oR = window.rampDone; let still = 0, ft = [0, 0], ax = 0, ay = 0, at = 0;
      try {
        for (let i = 0; i < SECS / STEP; i++) {
          if (S.st === 'lane') { S.pull = .3 + Math.random() * .7; launch(); }
          if (S.st === 'q') { st.q++; st.labs++; finishQ(false, false); closeQ(); st.rmin = Math.min(st.rmin, ballLook().r); st.rmax = Math.max(st.rmax, ballLook().r); if (S.st === 'done') break; continue; }
          const all = [ball].concat(EX);
          for (let s = 0; s < 2; s++) {
            const want = all.some(b => !b.ride && b.vy > 0 && b.y > 470 && b.y < 560 && (s ? b.x > 200 : b.x < 200));
            if (want && !FL[s].on && Math.random() < .5) { FL[s].on = true; ft[s] = .12 + Math.random() * .08; }
            if (FL[s].on) { ft[s] -= STEP; if (ft[s] <= 0) FL[s].on = false; }
          }
          const dropsBefore = DROPS.filter(t => !t.up).length, rampsBefore = S.ramps;
          physics(STEP); TIME += STEP; if (S.shake > 0) S.shake -= STEP;
          if (S.st === 'play') { if (S.charged >= 0) st.tCh += STEP; else st.tUn += STEP; }
          if (S.ramps > rampsBefore) st.ramps++;
          if (DROPS.filter(t => !t.up).length > dropsBefore) st.drops++;
          for (const b of all) if (!b.ride && (b.x < -5 || b.x > 405 || b.y < -40)) { st.escapes++; b.x = LANE_X; b.y = LANE_Y; }
          if (S.st === 'play' && !ball.ride) { if (Math.hypot(ball.x - ax, ball.y - ay) > 30) { ax = ball.x; ay = ball.y; at = 0; } else { at += STEP; if (at > 8) { st.trapped = Math.round(ax) + ',' + Math.round(ay) + ' at ' + Math.round(i * STEP) + ' s'; at = -1e9; } } } else at = 0;
          if (S.st === 'play' && !ball.ride && Math.hypot(ball.vx, ball.vy) < 6) { still += STEP; st.maxStill = Math.max(st.maxStill, still); } else still = 0;
          if (TRACE && S.def.t === TRACE && i % TEV === 0) (st.trace = st.trace || []).push(`${(i * STEP).toFixed(2)}s ${S.st} ${Math.round(ball.x)},${Math.round(ball.y)} v${Math.round(Math.hypot(ball.vx, ball.vy))} ch${S.charged} lab${S.labT.toFixed(0)}${ball.ride ? ' ride' : ''}`);
          ball.r = ballLook().r; for (const b of EX) b.r = ball.r;          /* the game sets this in draw() */
        }
      } catch (e) { st.err = e.message + ' ' + String(e.stack || '').split('\n')[1]; }
      st.drains = S.drains; st.mission = !!(S.ms && S.ms.done); st.msName = S.ms ? S.ms.name : ''; st.score = S.score; st.gp = typeof GP==='object'?GP:{heat:1,mass:1};
      window.rampDone = oR; return st;
    };
    for (const course of ['3A', '1A']) {
      S.course = course; S.mode = 'tables'; const T = levelList(); for (let i = 0; i < T.length; i++) out.push(play('tables', course, i));
    }
    S.course = '3A'; S.mode = 'learn'; const L = levelList(); for (let i = 0; i < L.length; i++) out.push(play('learn', '3A', i));
    out.push(play('test', '1A', 0));
    return out;
  }, [SECS, process.env.SAFETY !== '0', process.env.TRACE || '', +(process.env.TRACE_EVERY || 960), SEED]);

  let fails = 0; const bad = m => { fails++; console.log('  ✗ ' + m); };
  const byLay = {};
  console.log(`seconds per table ${SECS}, seed ${SEED}\n`);
  console.log('table                   course layout   Qs/min ramps drops mission drains maxStill  avg wait per question');
  for (const r of res) {
    const qpm = r.q / (SECS / 60);
    r.wait = `charge ${(r.tUn / Math.max(1, r.q)).toFixed(0)} s, sink ${(r.tCh / Math.max(1, r.q)).toFixed(0)} s`;
    console.log(`${(r.table + ' (' + r.mode + ')').padEnd(24)}${r.course.padEnd(7)}${r.layout.padEnd(9)}${qpm.toFixed(1).padStart(6)}${String(r.ramps).padStart(6)}${String(r.drops).padStart(6)}  ${(r.mission ? '✓ ' : r.msName ? '· ' : '- ').padEnd(7)}${String(r.drains).padStart(6)}${r.maxStill.toFixed(1).padStart(8)}  ${r.wait}`);
    if (r.trace) console.log('   ' + r.trace.join('\n   '));
    if (r.err) bad(`${r.table}: script error ${r.err}`);
    if (r.escapes) bad(`${r.table}: ball left the table ${r.escapes}×`);
    if (r.q < 2) bad(`${r.table}: only ${r.q} questions in ${SECS} s`);
    if (qpm > 7) bad(`${r.table}: ${qpm.toFixed(1)} questions a minute (too many)`);
    if (r.trapped) bad(`${r.table}: ball trapped near ${r.trapped} for over 8 s`);
    if (r.maxStill > 6) bad(`${r.table}: ball sat still ${r.maxStill.toFixed(1)} s`);
    if (r.rmin < 7.4 || r.rmax > 11.6) bad(`${r.table}: ball radius ${r.rmin}–${r.rmax} outside 7.5–11.5`);
    if (r.gp.heat < .8 || r.gp.heat > 1.3 || r.gp.mass < .8 || r.gp.mass > 1.3) bad(`${r.table}: GP out of range ${JSON.stringify(r.gp)}`);
    const b = byLay[r.layout] = byLay[r.layout] || { ramps: 0, drops: 0, labs: 0, n: 0 }; b.ramps += r.ramps; b.drops += r.drops; b.labs += r.labs; b.n++;
  }
  console.log('');
  for (const [k, b] of Object.entries(byLay)) {
    console.log(`layout ${k}: ${b.n} tables, ramps ${b.ramps}, drop hits ${b.drops}, Gas Lab ${b.labs}`);
    if (!b.ramps) bad(`layout ${k}: the ramp was never made`);
    if (!b.drops) bad(`layout ${k}: the P-V-T targets were never hit`);
    if (!b.labs) bad(`layout ${k}: the Gas Lab was never reached`);
  }
  const missions = res.filter(r => r.mission).length;
  console.log(`missions completed: ${missions} of ${res.filter(r => r.msName).length}`);
  if (!missions) bad('no mission was ever completed');
  for (const e of errors) bad('page error: ' + e);
  await browser.close(); srv.close();
  console.log(fails ? `\n✗ ${fails} problem(s)` : '\n✓ all table checks pass');
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
