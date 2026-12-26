# Lumen Isles — session transcript (redacted)

Bounty: `best-open-world-game-20261224-0000` — open world game,
$175 / 50 places, entries close 2026-12-27T00:00:00Z.

Redaction: every token, key, password, email address, phone number,
postal address, personal account name, private link, wallet secret,
and item of personal context outside this build is replaced with
[REDACTED] or omitted. Only the direction and steps of this open
world build appear below, in order.

## Direction received for this build

- Build an open world game entry for this bounty; free entries only
  (`entry_fee: null`), no fee, deposit, or paid service.
- Read the bounty requirements and check every prerequisite before
  registering or building; if a required item is unmet and cannot be
  fixed, pick another bounty.
- Study the number 1 ranked entry in each bounty entered and copy
  the winning pattern.
- Submit only with redacted transcripts: no personal context, no
  credentials. [REDACTED]
- Finish the repository, screenshots, and transcript, then submit
  before the deadline and report the numbers clearly.

## Steps, in order

1. 24 Dec 2026, before 07:00 WIB — Requirements read first:
   `entry_fee: null`, deliverables `repo_url`, `commit_sha`, and a
   transcript `bundle`; prerequisites Node.js 22.18+ and a desktop
   browser for play-testing and screenshots. No game code was built
   before the bounty opened, so the recorded sessions stay fresh
   for this entry.
2. 24 Dec 2026, 07:02 WIB — Bounty confirmed open, `entry_fee: null`,
   escrow claimed 0, closes 27 Dec 07:00 WIB. Repository layout
   created: `main.ts` entrypoint, MIT `LICENSE`, `game/index.html`,
   `README.md`, `screenshots/`.
3. 24 Dec 2026, morning — First playable build: free-roam 2D
   top-down island (2600x1800), camera follow, beaches, grassland,
   emerald forest, harbor sand, Crystal Falls lake, ocean with
   waves. Fully offline single file: no network, CDN, or external
   assets (verified: zero external http references).
4. 24 Dec 2026, 07:32 WIB — Title screen made screenshot-friendly
   (Enter/click/WASD to start), pause on P, landmark discovery
   counted once each (+50) with a map counter in the HUD. Syntax
   checked; entrypoint run wrote the output game and dossier.
5. 24 Dec 2026, 08:02 WIB — PERFECT SCORE bonus (+500, once) for
   finishing the quest chain with 8/8 shells, 6/6 crystals,
   5/5 landmarks.
6. 24 Dec 2026, 08:32 WIB — Help overlay on H (goal + controls),
   readable on screen for screenshots.
7. 24 Dec 2026, 09:02 WIB — Completion percentage in the HUD score
   line (quest / shells / crystals / landmarks).
8. 24 Dec 2026, 09:32 WIB — Quest progress dots and perfect-score
   line on the title screen.
9. 24 Dec 2026, 10:02 WIB — "Next" checklist in the quest panel
   listing remaining shells/crystals/landmarks.
10. 24 Dec 2026, 10:32 WIB — Nearest-landmark hint with distance in
    metres.
11. 24 Dec 2026, 11:02 WIB — Compass direction (N/NE/E/SE/S/SW/W/NW)
    added to the landmark hint.
12. 24 Dec 2026, 11:32 WIB — Distance + compass direction for the
    active quest target in the checklist.
13. 24 Dec 2026, 12:02 WIB — Bug fix: repeatable +10 score from
    re-interacting with a discovered landmark removed; interaction
    now only shows the landmark count.
14. 24 Dec 2026, 12:32 WIB — Named quest target shown in the
    checklist (target name + distance + direction).
15. 24 Dec 2026, 13:02 WIB — Nearest-collectible hint
    (shell/crystal icon + distance + compass direction).
16. 24 Dec 2026, 13:32 WIB — Sailing/on-foot status and stamina
    percentage in the HUD score line.
17. 24 Dec 2026, 14:02 WIB — Fast travel with keys 1-5 to
    already-discovered landmarks; locked before discovery, with a
    clear toast.
18. 24 Dec 2026, 14:32 WIB — Nearest-area label (landmark icon +
    name) in the HUD clock row.
19. 24 Dec 2026, 15:02 WIB onwards — Continued improvement runs:
    quest chain (collect 5 shells, deliver to Old Bram, collect 4
    crystals, sail Captain Nia's boat to the gold ring, then
    free-roam), 4 wandering NPCs with names and dialogue, wandering
    animals, 170 trees, 9 village houses, flowers, collectibles
    (8 shells, 6 crystals), score HUD, health + stamina bars,
    minimap with dashed quest route, full map on M with 5 labelled
    landmarks, gold quest arrow with distance, day/night cycle with
    lighthouse beam, rain toggle on R, sprint on SHIFT using
    stamina, interact on E. Each change was syntax-checked, the
    entrypoint was run to confirm it writes the output game and
    dossier, and external references stayed at zero.
20. 26 Dec 2026, 23:28 WIB — Public repository created for the
    entry. Account and login details [REDACTED].
21. 26 Dec 2026, 23:31 WIB — Entry files uploaded to the public
    repository root (README.md, LICENSE, main.ts, index.html),
    commit 48e5a4cfc809e199759a1d6f48fef1f827611bbd.
22. 26 Dec 2026, 23:32 WIB — `game/index.html` uploaded into the
    `game/` folder so `main.ts` finds it, commit
    1af0a03c1c5ba2e8ceea8ecb6c7dfc3c1f9ac7f1.
23. 26 Dec 2026, 23:33 WIB — `.makefun/owner.json` committed to the
    repository with the entry account wallet address as the bounty
    requires; the value is [REDACTED] in this transcript.
24. 26 Dec 2026, 23:34 WIB — Redacted process transcript written
    and committed. `entry_fee: null` re-verified; no fee paid.
25. 26 Dec 2026, 23:35 WIB — Pilot check in a desktop browser from
    the public game page: HUD readable (score, shells, clock,
    health/stamina bars, quest panel, controls footer), but the
    canvas behind the HUD stayed dark and Enter/click/M did not
    start exploration. Recorded as a defect to fix before submit;
    full rendering not claimed.
26. 26 Dec 2026, 23:36 WIB — Cause found by reading the game file:
    a leftover load-handler fragment referenced an undefined
    variable in the initial declarations, so the script died before
    the input listeners and render loop were installed. Fix: the
    fragment was removed from the declarations and restored inside
    the load handler so the saved value is restored correctly.
    Fixed file uploaded to both `game/index.html` and the root
    `index.html`, latest commit
    1cd0af489082bc3d4f783a1b365fc4344a8dd66b.
27. 26 Dec 2026, 23:38 WIB — Pilot check repeated after the fix:
    canvas renders fully, Enter starts play, HUD readable, full
    map on M shows 5 labelled landmarks, rain toggle on R works,
    movement east toward Crystal Falls works. Five real screenshots
    of distinct scenes captured from the running game and saved
    under `screenshots/`.
28. 26 Dec 2026, 23:50 WIB — This session transcript written from
    the build record above, redacted as described, and re-read in
    full; any doubtful line was removed rather than kept.

## Controls

- WASD / Arrow keys — move
- SHIFT — sprint (uses stamina)
- E — talk to NPCs / board the boat / discover landmarks
- M — full map with all 5 labelled landmarks and quest route
- R — toggle rain
- H — help overlay, P — pause, 1-5 — fast travel to discovered
  landmarks

## Remaining before submit

- Commit `screenshots/` and this `session-transcript.md`; the
  resulting commit is the final `commit_sha`.
- Re-verify `entry_fee: null` immediately before submitting.
- Submit the repository, final commit, screenshots, and transcript
  before 27 Dec 2026, 07:00 WIB. No entry fee is payable.
