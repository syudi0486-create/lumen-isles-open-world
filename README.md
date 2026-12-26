# Lumen Isles — Open World Explorer

Original offline single-file open-world game built locally for
`best-open-world-game-20261224-0000` ($175 / 50 places, closes
27 Dec 2026 07:00 WIB). **Not submitted.** No kit was downloaded or run,
no fee paid, no transcript uploaded.

## How to play
Open `index.html` in any desktop browser (works from `file://`, fully
offline — no network, CDN, or external assets).

- **WASD / Arrow keys** — move freely around the island
- **SHIFT** — sprint (uses stamina)
- **E** — talk to NPCs / board the boat / discover landmarks
- **M** — full map with all 5 labelled landmarks and quest route
- **R** — toggle rain

## What's in the world
- Free-roam 2D top-down island (2600×1800) with camera follow: beaches,
  grassland, emerald forest, harbor sand, Crystal Falls lake, ocean + waves
- 5 named landmarks: Sunspire Lighthouse, Coral Village, Emerald Forest,
  Crystal Falls, Palm Harbor — connected by visible route paths
- 4-quest chain: collect 5 shells → deliver to Old Bram → collect 4
  crystals → sail Captain Nia's boat to the gold ring; then free-roam
- 4 wandering NPCs with names + dialogue, wandering animals, 170 trees,
  9 village houses, flowers
- Collectibles: 8 shells, 6 crystals; score HUD, health + stamina bars
- Minimap with quest route (dashed), full map on M, gold quest arrow
  with distance, day/night cycle with lighthouse beam, rain toggle
- Title, quest panel, and controls are always readable on screen
  (screenshot-friendly at 1280×720)

## Deliverables noted from public requirements (checked 24 Dec 2026)
Factual fields only, from
`https://make.fun/api/competitions/best-open-world-game-20261224-0000/requirements`:
- status: open; `entry_fee: null`; entries close 2026-12-27T00:00:00Z
  (07:00 WIB); result due 2027-01-13; payout $175 over 50 places
  (1st $35, 2nd $20, 3rd $14, … 33rd–50th $1)
- Required deliverable fields: `repo_url` (public GitHub repo),
  `commit_sha` (full 40-char sha on a branch), `bundle` (transcript
  bundle file); optional loose `transcripts` alternative
- Prerequisites noted: Node.js 22.18+, desktop browser for play-testing
  and taking 3–4 screenshots

## Still missing before any safe submit
1. Public GitHub repo + push (needs Di's decision/account) — local repo
   layout is ready (`game/`, `screenshots/`, `main.ts`, LICENSE MIT)
   with a local commit; only the public remote is missing.
2. 3–4 real screenshots captured from the running game in a browser
   (none taken yet — never fake them).
3. Safe transcript bundle path: bundle must be made without running a
   kit that failed the risk check and without uploading Di's personal
   context — this remains the known blocker in `STATUS-AMAN.md`.
4. Re-verify `entry_fee` is still null immediately before any submit.
