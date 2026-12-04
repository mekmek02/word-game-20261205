// Painting the game into the page: chunk tiles, the typed word with its chunk
// highlighted, the alphabet keyboard with banished letters crossed out, the
// feedback line, the played-word history and the start / end overlay.

import { ALPHABET, MAX_STRIKES, ROUNDS_TO_WIN, ROUND_SECONDS } from './rules.js';

const el = (id) => document.getElementById(id);

/** Build the 26 letter keys once; clicks are wired up in main.js. */
export function buildKeyboard(onLetter) {
  const keyboard = el('keyboard');
  for (const letter of ALPHABET) {
    const key = document.createElement('button');
    key.type = 'button';
    key.className = 'key';
    key.dataset.letter = letter;
    key.textContent = letter;
    key.addEventListener('click', () => onLetter(letter));
    keyboard.appendChild(key);
  }
}

function paintChunk(game) {
  const tiles = el('chunk-tiles');
  tiles.replaceChildren(...[...game.round.chunk].map((letter) => {
    const tile = document.createElement('div');
    tile.className = 'chunk-tile';
    tile.textContent = letter;
    return tile;
  }));
  el('golden-letter').textContent = game.round.golden;
}

function paintTyped(game, typed) {
  const row = el('typed-row');
  if (!typed) {
    row.innerHTML = '<span class="typed-empty">Type a word containing the chunk…</span><span class="caret"></span>';
    return;
  }
  const chunkStart = typed.indexOf(game.round.chunk);
  const tiles = [...typed].map((letter, index) => {
    const tile = document.createElement('div');
    tile.className = 'typed-tile';
    if (chunkStart >= 0 && index >= chunkStart && index < chunkStart + game.round.chunk.length) {
      tile.classList.add('in-chunk');
    }
    if (game.banished.includes(letter)) tile.classList.add('banished-letter');
    tile.textContent = letter;
    return tile;
  });
  const caret = document.createElement('span');
  caret.className = 'caret';
  row.replaceChildren(...tiles, caret);
}

function paintKeyboard(game) {
  for (const key of el('keyboard').children) {
    const letter = key.dataset.letter;
    const banished = game.banished.includes(letter);
    key.classList.toggle('banished', banished);
    key.classList.toggle('golden', letter === game.round.golden && !banished);
    key.disabled = banished || game.screen !== 'play';
    key.title = banished ? `${letter} is banished` : `Type ${letter}`;
  }
}

function paintHistory(game) {
  const history = el('history');
  if (game.usedWords.length === 0) {
    history.innerHTML = '<span id="history-empty">None yet — your first word banishes its first letter.</span>';
    return;
  }
  history.replaceChildren(...game.usedWords.map((word) => {
    const chip = document.createElement('span');
    chip.className = 'history-chip';
    chip.innerHTML = `<b>${word[0]}</b>${word.slice(1)}`;
    chip.title = `${word} banished ${word[0]}`;
    return chip;
  }));
}

function paintOverlay(game) {
  const overlay = el('overlay');
  if (game.screen === 'play') {
    overlay.hidden = true;
    return;
  }
  overlay.hidden = false;
  const title = el('overlay-title');
  const text = el('overlay-text');
  const stats = el('overlay-stats');
  const button = el('btn-start');
  if (game.screen === 'start') {
    title.textContent = 'Banished Alphabet';
    text.innerHTML = 'Each round, play a word containing the dealt chunk — ' +
      'but <strong>your word\'s first letter is banished forever</strong>. ' +
      'Sacrifice letters you won\'t miss, survive 10 rounds, and mind the clock.';
    stats.innerHTML = 'Example: chunk <strong>AR</strong> → play <strong>QUARTZ</strong>, lose <strong>Q</strong>. ' +
      'Play <strong>HARBOR</strong> instead and H is gone all game.';
    button.textContent = 'Start playing';
  } else if (game.screen === 'won') {
    title.textContent = '🏆 Alphabet Saved!';
    text.textContent = game.message;
    stats.innerHTML = `Final score <strong>${game.score}</strong> · strikes ${game.strikes} of ${MAX_STRIKES}<br>` +
      game.usedWords.map((w) => `<span class="history-chip"><b>${w[0]}</b>${w.slice(1)}</span>`).join(' ');
    button.textContent = 'Play again';
  } else {
    title.textContent = 'The Alphabet Wins';
    text.textContent = game.message;
    stats.innerHTML = `Final score <strong>${game.score}</strong> · rounds survived ${game.usedWords.length} of ${ROUNDS_TO_WIN}<br>` +
      (game.usedWords.length
        ? game.usedWords.map((w) => `<span class="history-chip"><b>${w[0]}</b>${w.slice(1)}</span>`).join(' ')
        : 'No words banked.');
    button.textContent = 'Try again';
  }
}

/** Repaint everything from the game state and the half-typed word. */
export function render(game, typed) {
  el('pill-round').textContent = `${Math.min(game.usedWords.length + 1, ROUNDS_TO_WIN)} / ${ROUNDS_TO_WIN}`;
  el('pill-score').textContent = String(game.score);
  el('pill-letters').textContent = String(26 - game.banished.length);
  el('pill-strikes').textContent =
    Array.from({ length: MAX_STRIKES }, (_, i) => (i < game.strikes ? '✕' : '○')).join(' ');
  paintChunk(game);
  paintTyped(game, typed);
  paintKeyboard(game);
  paintHistory(game);
  const message = el('message');
  message.textContent = game.message || 'Type a word, then press Enter.';
  message.className = game.messageKind;
  const bar = el('timer-bar');
  bar.style.width = `${Math.max(0, (game.secondsLeft / ROUND_SECONDS) * 100)}%`;
  bar.classList.toggle('low', game.secondsLeft <= 10);
  el('timer-text').textContent = `${Math.ceil(game.secondsLeft)}s`;
  el('btn-hint').disabled = game.screen !== 'play' || game.hintUsed;
  el('btn-swap').disabled = game.screen !== 'play' || game.score < 10;
  el('btn-play').disabled = game.screen !== 'play';
  el('btn-erase').disabled = game.screen !== 'play' || !typed;
  paintOverlay(game);
}

/** A quick shake of the typed row when a word is refused. */
export function shakeTyped() {
  const row = el('typed-row');
  row.classList.remove('shake');
  void row.offsetWidth;
  row.classList.add('shake');
}
