// The rules of Banished Alphabet, as pure functions the page and the tests share.
// The twist: every accepted word banishes its own first letter for the rest of the
// game, so a good play is a word that sacrifices a letter you will not miss.

import { CHUNKS, WORDS, WORD_SET } from './words.js';

export const ROUNDS_TO_WIN = 10;
export const MAX_STRIKES = 3;
export const ROUND_SECONDS = 40;
export const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

const RARE_POINTS = { J: 4, Q: 4, X: 4, Z: 4, K: 2, V: 2, Y: 2 };

/** A small deterministic random source, so a seed always deals the same game. */
export function createRandom(seed) {
  let state = (seed >>> 0) || 1;
  return function nextRandom() {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

/** Every dictionary word that could legally be played right now. */
export function legalWords(chunk, banished, usedWords) {
  return WORDS.filter((word) =>
    word.includes(chunk) &&
    !usedWords.includes(word) &&
    ![...word].some((letter) => banished.includes(letter)));
}

/**
 * Deal the next round: a chunk with at least five legal answers left, plus one
 * golden bonus letter that is still in the alphabet. Falls back to the chunk
 * with the most answers if the alphabet has shrunk too far for five.
 */
export function dealRound(random, banished, usedWords) {
  const candidates = CHUNKS
    .filter((chunk) => ![...chunk].some((letter) => banished.includes(letter)))
    .map((chunk) => ({ chunk, answers: legalWords(chunk, banished, usedWords) }))
    .filter((entry) => entry.answers.length > 0);
  const roomy = candidates.filter((entry) => entry.answers.length >= 5);
  const pool = roomy.length > 0 ? roomy : candidates;
  pool.sort((a, b) => b.answers.length - a.answers.length);
  const pick = pool[Math.floor(random() * Math.min(pool.length, 8))] ?? pool[0];
  const living = ALPHABET.filter((letter) => !banished.includes(letter));
  const golden = living[Math.floor(random() * living.length)];
  return { chunk: pick.chunk, golden, answerCount: pick.answers.length };
}

/**
 * Judge one submitted word. Returns { ok, code, message } where code names the
 * outcome: 'accepted', or the rule that broke. An unknown word costs no strike,
 * because the dictionary is the game's limit, not the player's fault.
 */
export function judgeWord(rawWord, round, banished, usedWords) {
  const word = String(rawWord).trim().toUpperCase();
  if (word.length < 4) {
    return { ok: false, strike: true, code: 'short', word, message: 'Too short — words need at least 4 letters. Strike!' };
  }
  if (!/^[A-Z]+$/.test(word)) {
    return { ok: false, strike: true, code: 'letters', word, message: 'Letters only, please. Strike!' };
  }
  const bannedLetter = [...word].find((letter) => banished.includes(letter));
  if (bannedLetter) {
    return { ok: false, strike: true, code: 'banished', word, message: `${bannedLetter} is banished — ${word} cannot be played. Strike!` };
  }
  if (!word.includes(round.chunk)) {
    return { ok: false, strike: true, code: 'chunk', word, message: `${word} does not contain ${round.chunk}. Strike!` };
  }
  if (usedWords.includes(word)) {
    return { ok: false, strike: true, code: 'repeat', word, message: `${word} was already played. Strike!` };
  }
  if (!WORD_SET.has(word)) {
    return { ok: false, strike: false, code: 'unknown', word, message: `${word} is not in this game's dictionary — no strike, try another.` };
  }
  return { ok: true, strike: false, code: 'accepted', word, message: `${word} accepted!` };
}

/** Points for an accepted word: length, rare letters, the golden letter, speed. */
export function scoreWord(word, round, secondsLeft) {
  const rare = [...word].reduce((sum, letter) => sum + (RARE_POINTS[letter] ?? 0), 0);
  const goldenBonus = word.includes(round.golden) ? 10 : 0;
  const speedBonus = Math.max(0, Math.floor(secondsLeft / 4));
  const total = 10 + 2 * (word.length - 4) + rare + goldenBonus + speedBonus;
  return { total, rare, goldenBonus, speedBonus };
}

/** A fresh game state. Screens: 'start', 'play', 'won', 'lost'. */
export function createGame(seed) {
  const random = createRandom(seed);
  const game = {
    random,
    screen: 'start',
    score: 0,
    strikes: 0,
    banished: [],
    usedWords: [],
    round: null,
    secondsLeft: ROUND_SECONDS,
    hintUsed: false,
    message: '',
    messageKind: 'info',
    lastPlay: null,
  };
  game.round = dealRound(random, game.banished, game.usedWords);
  return game;
}

function nextRoundOrWin(game) {
  if (game.usedWords.length >= ROUNDS_TO_WIN) {
    game.screen = 'won';
    game.message = `You survived all ${ROUNDS_TO_WIN} rounds with ${26 - game.banished.length} letters still standing!`;
    game.messageKind = 'good';
    return;
  }
  game.round = dealRound(game.random, game.banished, game.usedWords);
  game.secondsLeft = ROUND_SECONDS;
  game.hintUsed = false;
}

function takeStrike(game, message) {
  game.strikes += 1;
  game.message = message;
  game.messageKind = 'bad';
  if (game.strikes >= MAX_STRIKES) {
    game.screen = 'lost';
    game.message = `Three strikes — the alphabet wins this time. You banked ${game.usedWords.length} word${game.usedWords.length === 1 ? '' : 's'}.`;
  }
}

/** Submit the player's word; mutates the game and returns the verdict. */
export function submitWord(game, rawWord) {
  if (game.screen !== 'play') return null;
  const verdict = judgeWord(rawWord, game.round, game.banished, game.usedWords);
  if (!verdict.ok) {
    if (verdict.strike) takeStrike(game, verdict.message);
    else { game.message = verdict.message; game.messageKind = 'warn'; }
    return verdict;
  }
  const points = scoreWord(verdict.word, game.round, game.secondsLeft);
  const sacrificed = verdict.word[0];
  game.score += points.total;
  game.usedWords.push(verdict.word);
  game.banished.push(sacrificed);
  game.lastPlay = { word: verdict.word, points, sacrificed };
  const goldenNote = points.goldenBonus ? ` Golden ${game.round.golden} +10.` : '';
  game.message = `${verdict.word} +${points.total} — and ${sacrificed} is banished forever.${goldenNote}`;
  game.messageKind = 'good';
  nextRoundOrWin(game);
  return verdict;
}

/** The clock ran out on this round: a strike, and a fresh chunk is dealt. */
export function expireRound(game) {
  if (game.screen !== 'play') return;
  takeStrike(game, `Time! No word for ${game.round.chunk} — strike ${game.strikes} of ${MAX_STRIKES}.`);
  if (game.screen === 'play') {
    game.round = dealRound(game.random, game.banished, game.usedWords);
    game.secondsLeft = ROUND_SECONDS;
    game.hintUsed = false;
  }
}

/** One hint per round: a legal answer with its letters shuffled, for 15 points. */
export function takeHint(game) {
  if (game.screen !== 'play' || game.hintUsed) return null;
  const answers = legalWords(game.round.chunk, game.banished, game.usedWords);
  if (answers.length === 0) return null;
  const answer = answers[Math.floor(game.random() * answers.length)];
  const shuffled = [...answer].sort(() => game.random() - 0.5).join('');
  game.hintUsed = true;
  game.score = Math.max(0, game.score - 15);
  game.message = `Hint (−15): unscramble ${shuffled} — it contains ${game.round.chunk}.`;
  game.messageKind = 'warn';
  return answer;
}

/** Swap the chunk for a new one, for 10 points. The golden letter stays. */
export function swapChunk(game) {
  if (game.screen !== 'play' || game.score < 10) return false;
  const dealt = dealRound(game.random, game.banished, game.usedWords);
  game.round = { ...dealt, golden: game.round.golden };
  game.score -= 10;
  game.message = `New chunk dealt (−10): find a word containing ${game.round.chunk}.`;
  game.messageKind = 'warn';
  return true;
}
