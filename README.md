# spot-diff — The Tide Ledger

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/miskaanr/spot-diff/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/miskaanr/spot-diff/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Entry for [Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400) on make.fun.

## The game

**The Tide Ledger — 8 harbour pages, 76 changes, and every wrong click
burns 8 seconds of lantern oil.**

A lighthouse keeper copied each harbour scene into his ledger twice, and
the tide changed things between copies: a gull vanished, a cottage was
repainted, the cat changed its coat, a second cat crept in. Two
near-identical painted panels sit side by side; click a change on either
one and both pages ring it in red with a green tick, the STILL TO FIND
counter drops, and the harbour bell rings a step higher for every combo.

The risk is the oil. Each page burns down in real time (150s on page 1,
120s on the storm-lit last page), a wrong click spills another 8 seconds
and 150 points, and a hint — a pulsing gold ring on both panels — costs
300 points with only 2–3 per page. Pages raise the stakes as they turn:
7 differences at dawn in Gullharbour, then the market, the lamp room, the
salt garden, the night ferry, Bakery Row, the clocktower steps, and 12
changes in the final storm light, with a tighter click radius each time.
Finishing a page banks the oil you saved at 10 points a second.

Keyboard hunters are first-class: arrow keys move the lens, Enter claims,
H hints, P pauses, R restarts. Sound is tiny WebAudio bells and thuds —
no audio files, no network, no libraries.

## Layout

- `game/index.html` — the page; opens in desktop Chrome, fully offline.
- `game/src/scenes.js` — the eight ledger pages: elements and differences.
- `game/src/paint.js` — one flat-vector painter per element kind.
- `game/src/main.js` — HUD, oil, scoring, combos, hints, input, overlays.
- `game/src/audio.js` — WebAudio chimes.
- `main.ts` — Node 22 standard-library hand-in: copies `game/` and
  `screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes
  `dossier.json` with the kit's vendored `vendor/makefun-game.ts`.
- `screenshots/` — four renders of the game itself; the first is the cover.

## Run it

```sh
# play: serve game/ with any static server, e.g.
python3 -m http.server 8080 --directory game
# hand in:
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=miska-nr&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
