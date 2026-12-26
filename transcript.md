# Lumen Isles — process transcript (redacted)

Entry: `best-open-world-game-20261224-0000` (open world game, $175 / 50
places, entries close 2026-12-27T00:00:00Z). Repository:
https://github.com/syudi0486-create/lumen-isles-open-world

Redaction note: every token, key, password, wallet secret, and item of
personal data is replaced with [REDACTED]. No credential, API key,
keypair, or private conversation content appears in this file. This is a
chronological process record of the build; the scored transcript bundle
for submission is produced separately from the recorded sessions with
the same redaction applied.

## Chronology (Asia/Jakarta, WIB)

- 24 Dec 2026, before 07:00 — The bounty was identified from the public
  board and its requirements were read first: `entry_fee: null`
  (free entry, no fee or deposit), deliverables `repo_url`,
  `commit_sha`, and a transcript `bundle`; prerequisites Node.js 22.18+
  and a desktop browser for play-testing and screenshots. Game code was
  deliberately not built before the bounty opened, so the recorded
  sessions would be fresh for this entry.
- 24 Dec 2026, 07:02 — Bounty confirmed open, `entry_fee: null`,
  escrow claimed 0, closes 27 Dec 07:00 WIB, result due 13 Jan 2027.
  Local repository layout created: `main.ts` entrypoint, MIT `LICENSE`,
  `game/index.html`, `README.md`, `screenshots/`.
- 24 Dec 2026, morning — First playable build: free-roam 2D top-down
  island (2600x1800) with camera follow, beaches, grassland, emerald
  forest, harbor sand, Crystal Falls lake, ocean with waves. Fully
  offline single file: no network, CDN, or external assets (verified:
  zero external http references).
- 24 Dec 2026, 07:32 — Title screen made screenshot-friendly
  (Enter/click/WASD to start), pause on P, landmark discovery counted
  once each (+50) with a map counter in the HUD. Syntax checked,
  entrypoint run wrote `output/game/index.html` and `dossier.json`.
- 24 Dec 2026, 08:02 — PERFECT SCORE bonus (+500, once) for finishing
  the quest chain with 8/8 shells, 6/6 crystals, 5/5 landmarks.
- 24 Dec 2026, 08:32 — Help overlay on H (goal + controls), readable
  on screen for screenshots.
- 24 Dec 2026, 09:02 — Completion percentage in the HUD score line
  (quest / shells / crystals / landmarks).
- 24 Dec 2026, 09:32 — Quest progress dots and perfect-score line on
  the title screen.
- 24 Dec 2026, 10:02 — "Next" checklist in the quest panel listing
  remaining shells/crystals/landmarks.
- 24 Dec 2026, 10:32 — Nearest-landmark hint with distance in metres.
- 24 Dec 2026, 11:02 — Compass direction (N/NE/E/SE/S/SW/W/NW) added
  to the landmark hint.
- 24 Dec 2026, 11:29 — Owner authorised using the submission kit with
  redacted transcripts only: no personal context, no credentials, free
  entries (`entry_fee: null`) only. [REDACTED]
- 24 Dec 2026, 11:32 — Distance + compass direction for the active
  quest target in the checklist.
- 24 Dec 2026, 12:02 — Bug fix: repeatable +10 score from re-interacting
  with a discovered landmark removed; interaction now only shows the
  landmark count.
- 24 Dec 2026, 12:32 — Named quest target shown in the checklist
  (target name + distance + direction).
- 24 Dec 2026, 13:02 — Nearest-collectible hint (shell/crystal icon +
  distance + compass direction).
- 24 Dec 2026, 13:32 — Sailing/on-foot status and stamina percentage
  in the HUD score line.
- 24 Dec 2026, 14:02 — Fast travel with keys 1-5 to already-discovered
  landmarks; locked before discovery, with a clear toast.
- 24 Dec 2026, 14:32 — Nearest-area label (landmark icon + name) in
  the HUD clock row.
- 24 Dec 2026, 15:02 onwards — Continued scheduled improvement runs:
  quest chain (collect 5 shells, deliver to Old Bram, collect 4
  crystals, sail Captain Nia's boat to the gold ring, then free-roam),
  4 wandering NPCs with names and dialogue, wandering animals, 170
  trees, 9 village houses, flowers, collectibles (8 shells, 6
  crystals), score HUD, health + stamina bars, minimap with dashed
  quest route, full map on M with 5 labelled landmarks, gold quest
  arrow with distance, day/night cycle with lighthouse beam, rain
  toggle on R, sprint on SHIFT using stamina, interact on E.
  Each change was syntax-checked, the entrypoint was run to confirm it
  writes the output game and dossier, and external references stayed
  at zero. Final game file: `game/index.html`, 35,842 bytes.
- 26 Dec 2026, 23:28 — Public GitHub account and repository created
  (account name is public in the repo URL above; login details
  [REDACTED]).
- 26 Dec 2026, 23:31 — Entry files uploaded to the public repo root
  (README.md, LICENSE, main.ts, index.html), commit
  48e5a4cfc809e199759a1d6f48fef1f827611bbd.
- 26 Dec 2026, 23:32 — `game/index.html` uploaded to the `game/`
  folder so `main.ts` finds it, commit
  1af0a03c1c5ba2e8ceea8ecb6c7dfc3c1f9ac7f1.
- 26 Dec 2026, 23:33 — `.makefun/owner.json` prepared locally with the
  make.fun account wallet address (value [REDACTED] here; the file
  itself is committed to the repo as the bounty requires) and upload
  to the repo started.
- 26 Dec 2026, 23:34 — This redacted process transcript written.
  Remaining before submit: commit `.makefun/owner.json`, this
  transcript, and 3-5 real screenshots of the running game; build the
  redacted session bundle and run the kit check; submit with the final
  commit SHA before 27 Dec 07:00 WIB. No entry fee is payable
  (`entry_fee: null`, re-verify immediately before submitting).

## Controls

- WASD / Arrow keys — move
- SHIFT — sprint (uses stamina)
- E — talk to NPCs / board the boat / discover landmarks
- M — full map with all 5 labelled landmarks and quest route
- R — toggle rain
- H — help overlay, P — pause, 1-5 — fast travel to discovered landmarks
