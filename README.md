# Banished Alphabet — word-game-20261205

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/mekmek02/word-game-20261205/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/mekmek02/word-game-20261205/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A small original word game for desktop Chrome. Each round deals a letter chunk
(like `AR`) and you play any real word containing it — but **your word's first
letter is banished for the rest of the game**. Sacrifice letters you won't miss
(play `QUARTZ`, lose Q), survive 10 rounds as the alphabet shrinks from 26
letters to 16, and mind the 40-second clock: three strikes and you lose. Long
words, rare letters and each round's golden letter score more; hints and chunk
swaps cost points.

## Play it

No install, no network, no build step. Serve `game/` with any static server:

```sh
node serve.ts
# then open http://localhost:8080
```

Controls: type on the keyboard or click the letter keys, **Enter** plays the
word, **Backspace** erases, **H** takes a hint and **N** deals a new chunk
(while the word box is empty). The rules and controls are also on screen in
the game's how-to-play panel. `?seed=N` deals a fixed game.

## Layout

- `game/index.html` + `game/styles.css` — the page and its parchment-and-ink look
- `game/src/rules.js` — the pure rules: dealing chunks, judging words, scoring, banishing
- `game/src/words.js` — the game's own 3,600-word dictionary and chunk list
- `game/src/render.js` — painting chunk, typed word, alphabet keyboard, feedback, history
- `game/src/main.js` — keyboard/mouse input and the round clock
- `game/src/shots.js` — deterministic screenshot scenes (`?shot=cover|start|play|end`)
- `main.ts` — hands the entry in: copies `game/` + `screenshots/` to `/output`
  and writes `dossier.json` with the vendored make.fun library
  (`MAKEFUN_OUTPUT_DIR=out node main.ts` to try it locally)
- `screenshots/` — real renders of the game; the first by name is the cover

---

<sub>Entered on [make.fun](https://make.fun/?ref=dxrvhdam&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
