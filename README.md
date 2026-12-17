# Gas Law Pinball

Arcade gas-law game for CHEM 3A (Ch 8) and CHEM 1A (OpenStax Ch 9). Original design. Live at https://itsdrdan.github.io/gaspinball/ (once it is published).

Current version: 1.2

The ball is a gas sample. Its size shows V, its color T, its dots n and its rim P, and the gauge above the table reads P, V, T and n. Lit bumpers change one thing about the gas (🔥 heat lamp, 🧊 ice bath, 🗜️ compressor, 📦 expansion chamber, ⛽ pump, 🚰 valve, 🎈 gas mixer, 🎯 gauge). Hit one and the game pauses for a question: predict ▲ / ▼ / ＝ on early tables, type a number with sig figs on later ones. Then a particle view zooms into the gas and shows the change.

- Modes: 🎓 Gas School (6 tables) → 🎱 Pinball Tables (12 tables, goals, 3 stars) → 🏆 Tilt Test (10 questions, one try, report by topic).
- CHEM 1A gets Dalton's law (Gas Mixer bumper, Dalton Depot table). CHEM 3A gets a Valve bumper instead.
- Controls: tap the left or right half of the table, or the Flip buttons; Z / ← and / / → on a keyboard; Space, ↓ or Enter launches.
- Deep links: `?course=1A|3A`, `?mode=learn|tables|test`, `&level=N`, `?lite=1` (forces the light mode for slow devices), `?mute=1`.
- Check: `node tools/check.js index.html [runs]` (needs the `games` clone next to this repo for chemparse.v2.js and methods.v1.js). It loads the CORE block and checks every generated question on every table and station for both courses: prediction direction against the before/after gas, PV = nRT for every state, an independent second calculation of every answer, sig figs of the shown answer, that givens are clear (no °C ending in 0), that no trap is within 3% of the answer, and that every method card exists.

## Shared pieces
chemparse.v2, tour.v2, calc.v1, mathfmt.v1, track.js, present.js, icons, embed.js (ddView), party.v1, methods.v1 (gas.* cards), loaded from their live URLs. Gas constants, molar masses, the water vapor table and the problem patterns come from gaslaws (Under Pressure).

## Versions
- v1.6.1 (2026-12-16): W/A/S/D keys on desktop (A left flipper, D right, hold S to launch, W nudge; arrows still work), and a ⚙️ Settings button with a volume slider and a music switch in place of the Sound button.
- v1.6 (2026-12-16): arcade cabinet look and sound. The table is redrawn like a real machine (chrome rails, 3-D pop bumpers with skirts and caps, plastic slingshots, a clear ramp, blinking lamp inserts that point at the ramp and the Gas Lab, aprons with gas-law cards, glass reflection), the ball is steel and glass (still showing P, V, T and n), and an orange 128 × 24 dot-matrix display shows the score, Q done, the bonus and big moments. New sounds are all made in code (flipper thunk, bumper pop, sling snap, rollover bell, drop target, ramp, kickout, rolling ball, a small reverb), plus an original 16-bar synth loop while the ball is in play. Sound button: sound + music → sound only → off.
- v1.5 (2026-12-16): the gas changes the ball (V → size and how easily it fits the Gas Lab, T → how hard bumpers and slings kick, n → weight), each Pinball Table has its own layout (Classic, Mirror with the ramp on the right, Tower with a high Gas Lab) and a 🏅 mission (three shots in order, +1500). Steady question pace: 8 s cool-down after each question, the open Gas Lab pulls a nearby ball in, opens on its own after 28 s, and after 35 s a Lab assist aims the next flipper shot. Fixes: right inlane widened (a big ball could wedge there), no endless sling ping-pong, drop-target reset and Lab timers run in the physics step. New tools/sim.js plays every table headless (about 5 s) and checks pace, stuck balls and that the ramp, targets and Lab are reachable on every layout.
- v1.3 (2026-12-16): questions only come from the 🧪 Gas Lab kickout hole (hit the glowing bumper to open it, then shoot the ball in; it opens wider after 20 s), so questions come about half as often. New table toys: a wire ramp on the left (100 points, 300 for a quick repeat, 3 ramps = multiball) and P-V-T drop targets (all three down = ×2 on the next Gas Lab answer). Art: logo, mode tiles, 8 bumper icons, 6 story scenes (shown once each), 4 badges, share.jpg.
- v1.2 (2026-12-16): snappier flippers you can catch and cradle with, hold-to-pull plunger with a skill shot, nudge and TILT, ball save after launch, lane change with the flippers, multiball (3 right in a row) with jackpots, score pop-ups, table shake and ball trail.
- v1.1 (2026-12-16): cast portraits (Gus and Gauge) on table intros, right answers at the heat lamp and ice bath, the Tilt Test and the win screen.
- v1.0 (2026-12-16): first release.
