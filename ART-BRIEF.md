# Gas Law Pinball art brief

**Status (2026-12-17): all 39 of 39 done and in the game (v1.7).** v1.3 had A–E and badges 1–4; v1.7 added badges 5–13 and G (bg-arcade, table-skin). Originals: Study Games/Art source zips/gaspinball-art-23.zip (v1.3) and gaspinball-art-11.zip (v1.7). The table skin replaces only the base gradient fill in `prerender()`; the gas-cloud glows still draw on top, because the skin alone looked plainer and a little darker than v1.6.

The game works without any of them. It draws its own table, ball and bumpers on the canvas and shows emoji on the bumpers, badges and mode tiles. When a picture arrives, I wire it in. A missing picture keeps the current look.

**39 pictures in all:**
- A. Logo and share picture: 2
- B. The cast: 5
- C. Mode tiles: 3
- D. Bumper icons: 8
- E. Cutscenes: 6
- F. Badges: 13
- G. Backdrop: 2

**Best order:**
1. A, the logo. That finishes the Study Hub tile first.
2. B, the cast, because the cutscenes show them.
3. D, the bumper icons, because students see them all the time.
4. C, E, F and G.

## How to use this with ChatGPT

1. Start one chat. Attach two pictures from another game as the style guide: `trailmixture/assets/logo.webp` and `trailmixture/assets/mode-school.webp`.
2. Paste the style block below once.
3. Ask for one picture per message. Paste the line for that picture and its size. For a character, also attach the first approved picture of that character, so the look stays the same.
4. Save each file under the name in this brief. Put them all in one folder and send me the zip.

**Style block to paste:**

> Draw in the same style as the attached pictures: flat cartoon, thick dark-navy outlines, bright flat colors with simple shading, small white four-point sparkles. The setting is a friendly arcade at night: a deep navy pinball table with glowing sky-blue rails, round bumpers, and soft neon light. Warm colors (coral, orange, gold) mean hot. Cool colors (sky blue, ice blue, lavender) mean cold. No words, letters, numbers or chemical formulas anywhere in the picture. Friendly, never scary. Keep the main subject centered with a little empty space around it.

## The cast (read this before B and E)

**Gus** is the pinball, a little round sample of gas. Paste this description with every picture of him:

> Gus: a round, slightly see-through glass ball about the size of a pinball, with a soft lavender-blue glow. Inside him, a few tiny round particles zip around and leave short motion streaks. He has big friendly eyes and a wide grin on the front of the glass, and short stubby arms. When he is hot he glows coral-orange and his particles zip faster. When he is cold he glows ice blue and his particles move slowly. He is bouncy, brave and a little dizzy after a big hit.

**Gauge** is the arcade's referee, a round pressure gauge:

> Gauge: a round brass pressure gauge with a cream face, a red needle for a nose, and two small eyes above the needle. Gauge has a short brass pipe for a neck, tiny white gloves, and a striped referee whistle on a cord. Calm, fair and encouraging. The face has tick marks but no numbers.

## A. Logo and share picture (2 pictures)

- `logo.png`: round badge, 512 × 512, transparent outside the circle. Inside: Gus flying up off a coral flipper toward a glowing round bumper, with neon rails curving behind him. Big, simple shapes, so it still reads at 64 px. **This is also the game's tile on the Study Hub.**
- `share.jpg`: 1200 × 630, no transparency. The link preview picture. A wide, tilted view of the whole glowing pinball table: Gus mid-flight between bumpers, Gauge watching from the side. Leave a plain dark area in the top-right third.

## B. The cast (5 pictures)

**Done 2026-12-16:** all 5 are in `assets/` as 256 × 256 WebP (made in ChatGPT, prompts in ART-PROMPTS-CAST.md; original 512 px PNGs in `Study Games/Art source zips/gaspinball-cast-portraits.zip`). Gus shows on table intros, hot or cold Gus on a right answer at the heat lamp or ice bath, Gauge on the Tilt Test intro, Gauge cheering on the win screen.

Each one has a transparent background and is 512 × 512. These are the talking portraits for table intros, the win screen and the Tilt Test report.

| File | Picture |
|---|---|
| `por-gus.png` | Gus grinning, mid-bounce, lavender glow (table intros) |
| `por-gus-hot.png` | Gus glowing coral-orange, particles zipping fast, sweating a little but excited (heat lamp, right answer) |
| `por-gus-cold.png` | Gus glowing ice blue with a tiny scarf, particles barely moving, shivering (ice bath) |
| `por-gauge.png` | Gauge smiling, whistle in one glove, needle pointing straight up (hints and the Tilt Test) |
| `por-gauge-cheer.png` | Gauge cheering, whistle flying, sparkles all around (win screen) |

## C. Mode tiles (3 pictures)

Each one is a round badge, 512 × 512, with a gold rim and transparent outside the circle.

- `mode-learn.png`, **Gas School**: Gus on a small practice table with training-wheel bumpers, Gauge pointing at him with a little pointer stick.
- `mode-tables.png`, **Pinball Tables**: a row of three glowing pinball tables seen from the front, each with a different color of rail.
- `mode-test.png`, **Tilt Test**: a pinball table tilted a little, with Gauge holding up a gold trophy beside it.

## D. Bumper icons (8 pictures)

Each one is a round icon, 256 × 256, transparent outside the circle. These replace the emoji in the middle of each bumper, so draw the object only (no bumper rim, the game draws that). One bold object that reads at 40 px.

| File | Bumper | Picture |
|---|---|---|
| `st-heat.png` | Heat lamp | a red heat lamp shining warm orange rays downward |
| `st-ice.png` | Ice bath | a small tub of ice cubes with frosty mist |
| `st-squeeze.png` | Compressor | a gray clamp squeezing a short silver cylinder |
| `st-expand.png` | Expansion chamber | a cardboard box with its flaps opening and puffs coming out |
| `st-pump.png` | Gas pump | a small hand pump with a hose, puffs going in |
| `st-valve.png` | Valve | a red round valve wheel on a pipe, a puff leaking out |
| `st-mixer.png` | Gas mixer | two small balloons, one lavender and one pink, tied together |
| `st-gauge.png` | Gauge | a small round pressure gauge (a plain object, not the character) |

## E. Cutscenes (6 pictures)

Each one is a wide scene, 1536 × 1024, with no transparency. Keep the bottom third simple and fairly dark, because a text box sits there. Each scene shows the first time a player reaches that part of the game (named in brackets).

1. `scene-arcade.png` (first visit): the arcade at night. Rows of glowing pinball tables, and Gus rolling out of a launch lane while Gauge waves him in.
2. `scene-heat.png` (Heat It Up, Gas School table 1): Gus under a big heat lamp, glowing orange, his particles zipping. Beside him, a closed steel tank with a padlock on it, also glowing.
3. `scene-balloon.png` (Balloon Ride, table 2): Gus inside a stretchy party balloon that grows over a warm lamp, and a second balloon that shrinks over a tub of ice.
4. `scene-numbers.png` (First Numbers, table 6): Gauge at a chalkboard drawing a big empty fraction bar (no writing), Gus holding a calculator twice his size.
5. `scene-graduate.png` (all of Gas School done): Gus in a tiny graduation cap with a tassel, sitting on a flipper, Gauge clapping.
6. `scene-finale.png` (after the Grand Finale table): the whole arcade lit up in celebration, every bumper glowing, confetti, Gus and Gauge on top of a table, one gold trophy.

## F. Badges (13 pictures)

Each one is a round badge, 512 × 512, transparent outside the circle. Use bronze rims for badges 1–5, silver for 6–10 and gold for 11–13. One simple object per badge, big enough to read at 48 px. File names are `ach-` plus the badge key.

| # | File | Badge | Picture |
|---|---|---|---|
| 1 | `ach-first.png` | First Hit | Gus bouncing off one glowing bumper, a small star at the hit |
| 2 | `ach-s5.png` | Hot Streak | a small flame on top of a pinball |
| 3 | `ach-lanes.png` | P-V-T-n | four small glowing lane lights in a row, all lit |
| 4 | `ach-kelvin.png` | Kelvin Keeper | a thermometer with a snowflake at the bottom and a flame at the top |
| 5 | `ach-school.png` | Graduate | a small graduation cap resting on a flipper |
| 6 | `ach-pred.png` | Fortune Teller | a crystal ball with an up arrow shape glowing inside (no letters) |
| 7 | `ach-calc.png` | Number Cruncher | a chunky calculator with a pinball resting on it |
| 8 | `ach-s10.png` | On Fire | a lightning bolt crossing a pinball |
| 9 | `ach-stars.png` | Three Stars | three gold stars on a pinball rail |
| 10 | `ach-dalton.png` | Mixer Master | two balloons, lavender and pink, tied to one string |
| 11 | `ach-test.png` | Tilt-Proof | a pinball table tilted, with a gold shield in front |
| 12 | `ach-big.png` | High Score | an arcade score panel bursting with sparkles (no digits) |
| 13 | `ach-all.png` | Arcade Champ | a gold trophy shaped like a pinball on a stand |

## G. Backdrops (2 pictures)

- `bg-arcade.png`: 1536 × 1024, no transparency, no characters. A soft, out-of-focus arcade at night: rows of glowing machines in navy, lavender and sky blue, low contrast. It sits behind the top of the page, so keep it calm and plain.
- `table-skin.png`: 800 × 1280, no transparency, no characters. The pinball playfield seen straight from above: deep navy with a faint grid, a soft glow in the middle, and faint painted curls near the corners. **No rails, bumpers, flippers or lanes**, because the game draws those on top. Keep it dark and plain so the ball and bumpers stand out.

## After the art arrives (for Claude)

- Convert everything to WebP in `assets/`: portraits, badges and mode tiles at 256 px, bumper icons at 128 px, cutscenes and `bg-arcade` 1280 px wide, `table-skin` at 400 × 640 and 800 × 1280 (2×), `share.jpg` at 1200 × 630.
- Check the alpha channel on every ChatGPT PNG (getextrema) before converting. Trail Mixture's `stop-summit.png` came with alpha all 0.
- Wire it in:
  - the logo replaces the 🎱 icon
  - mode tiles go in MODES
  - badges go in BADGES
  - bumper icons are drawn into the static layer in `prerender()` in place of the emoji. Load them before the first draw and keep the emoji if one fails.
  - `table-skin` goes under the static layer; skip it in LITE mode if it slows the frame
  - Since v1.6 the playfield is painted in code (`prerender()`: gas clouds, hex lattice, gauge decal, chrome rails). If `table-skin` arrives, draw it in place of the first fill and the gas-cloud blobs only, keep everything after them, and compare screenshots: if it looks busier or darker than v1.6, leave it out and say so.
  - the portraits go in the table intro, the win screen and the Tilt Test report
  - cutscenes go in the intro overlay the first time a player reaches each part (keep a "seen" list in J)
  - share.jpg goes in a new og:image tag (the page has none yet)
- Copy the logo to `games/assets/games/gaspinball.webp`, add `"logo"` to the gaspinball entry in `games/data/hub.js` (once the tile exists), and rebuild `games/data/offline.json`.
- Test in the browser at desktop and 375 px, and with real taps in the iPhone simulator, and check that the frame time on a phone is still under 16 ms with the table skin on.

## Ideas for a later round (v1.8, 2026-12-17; not made yet, no ChatGPT this round)

All 39 pictures above are in. These would add polish if there's time later. Same style as the rest: night arcade, chrome and neon, flat-shaded, no text in the pictures.

1. `spark-sheet.png`: 8 small spark and star shapes on a transparent background, in a 4 × 2 grid, 64 px each, white-hot centers with soft glow. Prompt: "Sprite sheet, 4 columns by 2 rows on a transparent background, 8 tiny arcade pinball spark bursts and four-point stars, white-hot centers fading to a soft glow, no color (they will be tinted in code), flat, crisp edges, no text." Today the sparks are drawn in code as 3 px squares; this would replace them.
2. `lab-door.png`: the Gas Lab hole's door seen from above, 256 × 256, transparent background, a round chrome hatch with a green glowing seam, open (iris segments pulled back). Prompt: "Top-down view of a round sci-fi chrome hatch on a pinball playfield, iris-style segments pulled open, green neon glow inside, transparent background, flat-shaded arcade style, no text."
3. `density-card.png`: a small 256 × 160 card for the new density question, two identical balloons, one large and pale, one small and packed with dots. Prompt: "Two party balloons side by side on a transparent background, left one large with a few spread-out dots inside, right one small with the same dots packed close, simple flat arcade style, no text."
