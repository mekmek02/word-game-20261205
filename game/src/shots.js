// Screenshot scenes behind ?shot=cover|start|play|end. Each one plays the real
// rules forward with a sensible autopilot — it prefers words whose first letter
// is disposable (Q, Z, X, J, K, V, Y) and that catch the golden letter — so a
// frame is what a real game looks like, and a seed always gives the same frame.

import { createGame, legalWords, submitWord } from './rules.js';

const DISPOSABLE = 'QZXJKVYFUGWM';
const SHOT_SEED = 20261205;

function autopilotWord(game) {
  const answers = legalWords(game.round.chunk, game.banished, game.usedWords);
  const rank = (word) => {
    const disposable = DISPOSABLE.indexOf(word[0]);
    return (disposable === -1 ? 40 : disposable)
      - (word.includes(game.round.golden) ? 6 : 0)
      + Math.abs(word.length - 6);
  };
  return answers.sort((a, b) => rank(a) - rank(b))[0];
}

function playRounds(game, rounds) {
  game.screen = 'play';
  for (let i = 0; i < rounds && game.screen === 'play'; i += 1) {
    game.secondsLeft = 24 + (i % 4) * 3;
    submitWord(game, autopilotWord(game));
  }
}

/** Stage one named scene; returns { game, typed } ready to render. */
export function stageShot(name) {
  const game = createGame(SHOT_SEED);
  if (name === 'start') {
    return { game, typed: '' };
  }
  if (name === 'end') {
    playRounds(game, 10);
    return { game, typed: '' };
  }
  if (name === 'play') {
    playRounds(game, 6);
    game.secondsLeft = 18;
    const next = autopilotWord(game) ?? '';
    // Type far enough that the required chunk is already on screen, highlighted.
    const chunkEnd = next.indexOf(game.round.chunk) + game.round.chunk.length;
    return { game, typed: next.slice(0, Math.max(chunkEnd, next.length - 2)) };
  }
  // cover: three words banked, a fourth typed in full, feedback still showing.
  playRounds(game, 3);
  game.secondsLeft = 27;
  return { game, typed: autopilotWord(game) ?? '' };
}
