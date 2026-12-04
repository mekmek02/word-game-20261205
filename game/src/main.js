// Boot and input for Banished Alphabet: physical keyboard and clickable letter
// keys feed one half-typed word, Enter submits it to the rules, and a quarter-
// second clock counts each round down. ?seed=N deals a fixed game;
// ?shot=cover|start|play|end stages a screenshot scene instead of playing.

import {
  createGame, expireRound, submitWord, swapChunk, takeHint,
} from './rules.js';
import { buildKeyboard, render, shakeTyped } from './render.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);

let game;
let typed = '';
let audio = null;

function beep(frequency, seconds = 0.09) {
  try {
    audio ??= new window.AudioContext();
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.06, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + seconds);
    oscillator.connect(gain).connect(audio.destination);
    oscillator.start();
    oscillator.stop(audio.currentTime + seconds);
  } catch {
    // Sound is a garnish; a browser that refuses it still plays the game.
  }
}

function newGame() {
  const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);
  game = createGame(seed);
  typed = '';
  render(game, typed);
}

function startPlaying() {
  if (game.screen !== 'play') {
    if (game.screen !== 'start') newGame();
    game.screen = 'play';
    game.message = `Round 1: a word containing ${game.round.chunk}. Its first letter will be banished!`;
    game.messageKind = 'info';
  }
  render(game, typed);
}

function addLetter(letter) {
  if (game.screen !== 'play' || typed.length >= 12) return;
  typed += letter;
  render(game, typed);
}

function eraseLetter() {
  typed = typed.slice(0, -1);
  render(game, typed);
}

function playTypedWord() {
  if (game.screen !== 'play' || !typed) return;
  const verdict = submitWord(game, typed);
  if (verdict?.ok) {
    typed = '';
    beep(660);
    if (game.screen === 'won') beep(880, 0.25);
  } else {
    shakeTyped();
    beep(180, 0.14);
    if (verdict?.code !== 'unknown') typed = '';
  }
  render(game, typed);
}

function useHint() {
  if (takeHint(game)) beep(520);
  render(game, typed);
}

function useSwap() {
  if (swapChunk(game)) {
    typed = '';
    beep(440);
  }
  render(game, typed);
}

buildKeyboard(addLetter);
document.getElementById('btn-play').addEventListener('click', playTypedWord);
document.getElementById('btn-hint').addEventListener('click', useHint);
document.getElementById('btn-swap').addEventListener('click', useSwap);
document.getElementById('btn-erase').addEventListener('click', eraseLetter);
document.getElementById('btn-start').addEventListener('click', startPlaying);

window.addEventListener('keydown', (event) => {
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  const key = event.key;
  if (key === 'Enter') {
    event.preventDefault();
    if (game.screen === 'play') playTypedWord();
    else startPlaying();
  } else if (key === 'Backspace') {
    event.preventDefault();
    eraseLetter();
  } else if (/^[a-zA-Z]$/.test(key)) {
    const letter = key.toUpperCase();
    // H, N and R are shortcuts only while nothing is being typed, so words
    // containing those letters still type normally.
    if (!typed && letter === 'H') useHint();
    else if (!typed && letter === 'N') useSwap();
    else if (!typed && letter === 'R' && game.screen !== 'play') { newGame(); startPlaying(); }
    else addLetter(letter);
  }
});

if (shot) {
  const scene = stageShot(shot);
  game = scene.game;
  typed = scene.typed;
  render(game, typed);
  requestAnimationFrame(() => requestAnimationFrame(() => { window.__shotReady = true; }));
} else {
  newGame();
  window.setInterval(() => {
    if (game.screen !== 'play') return;
    game.secondsLeft -= 0.25;
    if (game.secondsLeft <= 0) {
      expireRound(game);
      typed = '';
      beep(160, 0.2);
    }
    render(game, typed);
  }, 250);
}
