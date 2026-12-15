// main.js — The Tide Ledger, a spot-the-difference hunt in eight pages.
// The keeper copied each harbour scene into the ledger twice, and the tide
// changed things between copies. Find every change before the lantern oil
// burns down. A wrong click spills 8 seconds of oil and 150 points, so
// guessing is dear; a hint costs 300 points and there are only 2–3 a page.

import { SCENES, TOTAL_DIFFS, diffSpot, mutated } from './scenes.js';
import { paintPanel } from './paint.js';
import { chimeFound, thudWrong, hintBell, pageTurn, lanternOut } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const W = 1280;
const H = 720;
const LEFT = { x: 24, y: 148 };
const RIGHT = { x: 656, y: 148 };
const WRONG_OIL = 8;
const WRONG_POINTS = 150;
const HINT_POINTS = 300;

const params = new URLSearchParams(location.search);
const shot = params.get('shot');

const game = {
  mode: 'title', // title | play | page-done | game-over | victory | paused
  page: 0,
  found: new Set(),
  oil: 0,
  score: 0,
  combo: 0,
  bestCombo: 0,
  wrong: 0,
  hintsLeft: 0,
  hintsUsed: 0,
  totalFound: 0,
  toast: '',
  toastUntil: 0,
  hintSpot: null,
  hintUntil: 0,
  rings: [],
  sparks: [],
  cursor: { x: 300, y: 250 },
  mouse: { x: -999, y: -999 },
  lens: false,
  startedAt: 0,
  elapsed: 0,
  lastTick: performance.now(),
};

function scene() { return SCENES[game.page]; }
function remaining() { return scene().diffs.length - game.found.size; }

function startPage(index, keepScore) {
  game.page = index;
  game.found = new Set();
  game.oil = scene().oil;
  game.hintsLeft = scene().hints;
  game.combo = 0;
  game.hintSpot = null;
  game.rings = [];
  game.sparks = [];
  if (!keepScore) {
    game.score = 0; game.wrong = 0; game.hintsUsed = 0;
    game.totalFound = 0; game.bestCombo = 0; game.elapsed = 0;
  }
  game.mode = 'play';
  toast(scene().name + ' — ' + scene().diffs.length + ' changes to find', 2600);
}

function toast(text, ms = 2200) {
  game.toast = text;
  game.toastUntil = performance.now() + ms;
}

function burst(x, y, colour) {
  for (let i = 0; i < 22; i++) {
    const a = Math.random() * Math.PI * 2;
    const v = 40 + Math.random() * 130;
    game.sparks.push({
      x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 50,
      life: 0.75, colour,
    });
  }
}

function claim(diffIndex, px, py) {
  const diff = scene().diffs[diffIndex];
  game.found.add(diffIndex);
  game.totalFound += 1;
  game.combo += 1;
  game.bestCombo = Math.max(game.bestCombo, game.combo);
  const gained = 200 + (game.combo - 1) * 60 + Math.ceil(game.oil);
  game.score += gained;
  const spot = diffSpot(scene(), diff);
  game.rings.push({ x: spot.x, y: spot.y, born: performance.now() });
  burst(LEFT.x + spot.x, LEFT.y + spot.y, '#ffd166');
  burst(RIGHT.x + spot.x, RIGHT.y + spot.y, '#7bf1a8');
  chimeFound(game.combo - 1);
  toast('Found: ' + diff.label + '  +' + gained + (game.combo > 1 ? '  (combo x' + game.combo + ')' : ''));
  if (remaining() === 0) {
    const bonus = Math.ceil(game.oil) * 10;
    game.score += bonus;
    pageTurn();
    game.mode = game.page === SCENES.length - 1 ? 'victory' : 'page-done';
    toast('Page complete — oil bonus +' + bonus, 4000);
  }
}

function miss(px, py) {
  game.wrong += 1;
  game.combo = 0;
  game.oil = Math.max(0, game.oil - WRONG_OIL);
  game.score = Math.max(0, game.score - WRONG_POINTS);
  game.sparks.push({ x: px, y: py, vx: 0, vy: -30, life: 0.9, colour: '#ef476f', cross: true });
  thudWrong();
  toast('Not a change — spilled ' + WRONG_OIL + 's of oil, -' + WRONG_POINTS + ' pts');
  if (game.oil <= 0) lanternDies();
}

function lanternDies() {
  game.mode = 'game-over';
  lanternOut();
}

function trySpot(panelX, panelY, screenX, screenY) {
  if (game.mode !== 'play') return;
  const sc = scene();
  let best = -1;
  let bestDist = Infinity;
  sc.diffs.forEach((diff, i) => {
    if (game.found.has(i)) return;
    const spot = diffSpot(sc, diff);
    const d = Math.hypot(spot.x - panelX, spot.y - panelY);
    if (d < bestDist) { bestDist = d; best = i; }
  });
  if (best >= 0 && bestDist <= sc.radius) claim(best, screenX, screenY);
  else miss(screenX, screenY);
}

function useHint() {
  if (game.mode !== 'play') return;
  if (game.hintsLeft <= 0) { toast('No hints left on this page'); return; }
  const open = scene().diffs.map((d, i) => i).filter((i) => !game.found.has(i));
  if (!open.length) return;
  game.hintsLeft -= 1;
  game.hintsUsed += 1;
  game.score = Math.max(0, game.score - HINT_POINTS);
  game.combo = 0;
  const pick = open[Math.floor(Math.random() * open.length)];
  game.hintSpot = diffSpot(scene(), scene().diffs[pick]);
  game.hintUntil = performance.now() + 2600;
  hintBell();
  toast('Hint ringed on both pages — -' + HINT_POINTS + ' pts, ' + game.hintsLeft + ' left');
}

canvas.addEventListener('pointermove', (event) => {
  const rect = canvas.getBoundingClientRect();
  game.mouse.x = (event.clientX - rect.left) * (W / rect.width);
  game.mouse.y = (event.clientY - rect.top) * (H / rect.height);
});

canvas.addEventListener('pointerdown', (event) => {
  const rect = canvas.getBoundingClientRect();
  const x = (event.clientX - rect.left) * (W / rect.width);
  const y = (event.clientY - rect.top) * (H / rect.height);
  if (game.mode === 'title') { startPage(0, false); return; }
  if (game.mode === 'page-done') { startPage(game.page + 1, true); return; }
  if (game.mode === 'game-over' || game.mode === 'victory') { startPage(0, false); return; }
  if (game.mode === 'paused') { game.mode = 'play'; return; }
  if (y > 664 && x > 1010 && x < 1140) { useHint(); return; }
  if (y > 664 && x > 1150) { game.mode = 'paused'; return; }
  for (const panel of [LEFT, RIGHT]) {
    if (x >= panel.x && x <= panel.x + 600 && y >= panel.y && y <= panel.y + 500) {
      trySpot(x - panel.x, y - panel.y, x, y);
      return;
    }
  }
});

window.addEventListener('keydown', (event) => {
  const step = event.shiftKey ? 42 : 16;
  if (event.key === 'ArrowLeft') game.cursor.x = Math.max(8, game.cursor.x - step);
  else if (event.key === 'ArrowRight') game.cursor.x = Math.min(592, game.cursor.x + step);
  else if (event.key === 'ArrowUp') game.cursor.y = Math.max(8, game.cursor.y - step);
  else if (event.key === 'ArrowDown') game.cursor.y = Math.min(492, game.cursor.y + step);
  else if (event.key === 'Enter' || event.key === ' ') {
    if (game.mode === 'title') startPage(0, false);
    else if (game.mode === 'page-done') startPage(game.page + 1, true);
    else if (game.mode === 'game-over' || game.mode === 'victory') startPage(0, false);
    else trySpot(game.cursor.x, game.cursor.y, LEFT.x + game.cursor.x, LEFT.y + game.cursor.y);
    event.preventDefault();
  } else if (event.key === 'h' || event.key === 'H') useHint();
  else if (event.key === 'm' || event.key === 'M') {
    game.lens = !game.lens;
    toast(game.lens ? 'Keeper\'s lens on — 2x where your mouse rests' : 'Keeper\'s lens pocketed');
  }
  else if (event.key === 'p' || event.key === 'P' || event.key === 'Escape') {
    if (game.mode === 'play') game.mode = 'paused';
    else if (game.mode === 'paused') game.mode = 'play';
  } else if (event.key === 'r' || event.key === 'R') startPage(0, false);
});

function panelElements(rightSide) {
  const sc = scene();
  if (!rightSide) return sc.elements;
  const list = sc.elements.map((_, i) => mutated(sc, i));
  for (const diff of sc.diffs) if (diff.extra) list.push(diff.extra);
  return list;
}

function text(str, x, y, size, colour, align = 'left', weight = 700) {
  ctx.font = weight + ' ' + size + 'px Georgia, "Times New Roman", serif';
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = colour;
  ctx.fillText(str, x, y);
}

function pill(x, y, w, h, fill) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, h / 2);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(255,235,200,0.35)';
  ctx.stroke();
}

function drawHud(now) {
  const sc = scene();
  ctx.fillStyle = '#16222f';
  ctx.fillRect(0, 0, W, 136);
  ctx.fillStyle = '#0e1622';
  ctx.fillRect(0, 136, W, 5);
  text('THE TIDE LEDGER', 28, 34, 30, '#ffd166');
  text(sc.name, 28, 70, 20, '#f2e3c6');
  text('8 pages · ' + TOTAL_DIFFS + ' changes · wrong click burns ' + WRONG_OIL + 's of oil', 28, 102, 16, '#9fb4c7', 'left', 400);

  pill(560, 16, 236, 104, '#1e3045');
  text('STILL TO FIND', 678, 40, 15, '#9fb4c7', 'center');
  text(String(remaining()), 678, 82, 52, remaining() <= 2 ? '#7bf1a8' : '#ffffff', 'center');
  for (let i = 0; i < sc.diffs.length; i++) {
    ctx.beginPath();
    ctx.arc(606 + i * 17, 110, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = i < game.found.size ? '#7bf1a8' : 'rgba(255,255,255,0.22)';
    ctx.fill();
  }

  text('SCORE ' + game.score.toLocaleString('en-US'), 1252, 34, 24, '#ffffff', 'right');
  text('found ' + game.found.size + '/' + sc.diffs.length + '  ·  combo x' + Math.max(1, game.combo) +
    '  ·  wrong ' + game.wrong, 1252, 66, 17, '#cfe0ee', 'right', 400);
  const oilFrac = Math.max(0, game.oil / sc.oil);
  text('LANTERN OIL ' + Math.ceil(game.oil) + 's', 1252, 94, 16, oilFrac < 0.22 ? '#ef476f' : '#ffd166', 'right');
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.beginPath(); ctx.roundRect(952, 106, 300, 14, 7); ctx.fill();
  const flicker = oilFrac < 0.22 ? (Math.sin(now / 90) * 0.5 + 0.5) * 0.25 : 0;
  ctx.fillStyle = oilFrac < 0.22 ? '#ef476f' : '#f4a259';
  ctx.beginPath();
  ctx.roundRect(952, 106, Math.max(14, 300 * (oilFrac - flicker * 0.1)), 14, 7);
  ctx.fill();

  ctx.fillStyle = '#16222f';
  ctx.fillRect(0, 656, W, 64);
  if (now < game.toastUntil && game.toast) {
    text(game.toast, 28, 688, 20, '#ffe9a8');
  } else {
    text('Click a change on either page · arrows + Enter hunt · M keeper\'s lens 2x · H hint · P pause', 28, 688, 17, '#9fb4c7', 'left', 400);
  }
  pill(1010, 668, 130, 40, game.hintsLeft > 0 ? '#2a6f5e' : '#3a4656');
  text('HINT ×' + game.hintsLeft, 1075, 689, 18, '#ffffff', 'center');
  pill(1150, 668, 104, 40, '#33475f');
  text('PAUSE', 1202, 689, 18, '#ffffff', 'center');
}

function drawMarks(now) {
  for (const panel of [LEFT, RIGHT]) {
    for (const i of game.found) {
      const spot = diffSpot(scene(), scene().diffs[i]);
      const x = panel.x + spot.x;
      const y = panel.y + spot.y;
      ctx.beginPath();
      ctx.arc(x, y, 34, 0, Math.PI * 2);
      ctx.lineWidth = 5;
      ctx.strokeStyle = '#e4572e';
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x, y, 34, 0, Math.PI * 2);
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#ffffff';
      ctx.setLineDash([7, 9]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(x + 26, y - 26, 12, 0, Math.PI * 2);
      ctx.fillStyle = '#2a9d5e';
      ctx.fill();
      text('✓', x + 26, y - 25, 15, '#ffffff', 'center');
    }
    if (game.hintSpot && now < game.hintUntil) {
      const pulse = 46 + Math.sin(now / 160) * 9;
      ctx.beginPath();
      ctx.arc(panel.x + game.hintSpot.x, panel.y + game.hintSpot.y, pulse, 0, Math.PI * 2);
      ctx.lineWidth = 5;
      ctx.strokeStyle = '#ffd166';
      ctx.setLineDash([12, 8]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }
  // Keyboard hunter's lens on the left page.
  if (game.mode === 'play') {
    ctx.beginPath();
    ctx.arc(LEFT.x + game.cursor.x, LEFT.y + game.cursor.y, 20, 0, Math.PI * 2);
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(LEFT.x + game.cursor.x, LEFT.y + game.cursor.y, 2.6, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
  }
}

function drawSparks(dt) {
  game.sparks = game.sparks.filter((s) => s.life > 0);
  for (const s of game.sparks) {
    s.life -= dt;
    s.x += s.vx * dt;
    s.y += s.vy * dt;
    s.vy += 260 * dt;
    if (s.cross) {
      ctx.strokeStyle = s.colour;
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(s.x - 15, s.y - 15); ctx.lineTo(s.x + 15, s.y + 15);
      ctx.moveTo(s.x + 15, s.y - 15); ctx.lineTo(s.x - 15, s.y + 15);
      ctx.stroke();
      text('-' + WRONG_OIL + 's OIL', s.x, s.y - 34, 19, '#ef476f', 'center');
    } else {
      ctx.beginPath();
      ctx.arc(s.x, s.y, 4.2, 0, Math.PI * 2);
      ctx.fillStyle = s.colour;
      ctx.fill();
    }
  }
}

// The keeper's lens: a 2x magnifier that repaints whichever panel the
// mouse rests on, so the last shy differences can be studied up close.
// It costs nothing but the oil still burns while you peer through it.
function drawLens() {
  if (!game.lens || game.mode !== 'play') return;
  const { x, y } = game.mouse;
  for (const [panel, rightSide] of [[LEFT, false], [RIGHT, true]]) {
    if (x < panel.x || x > panel.x + 600 || y < panel.y || y > panel.y + 500) continue;
    const px = x - panel.x;
    const py = y - panel.y;
    const R = 92;
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, R, 0, Math.PI * 2);
    ctx.clip();
    ctx.translate(x, y);
    ctx.scale(2, 2);
    ctx.translate(-px, -py);
    paintPanel(ctx, scene(), panelElements(rightSide), 0, 0);
    ctx.restore();
    ctx.beginPath();
    ctx.arc(x, y, R, 0, Math.PI * 2);
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#c99a5c';
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, R + 4, 0, Math.PI * 2);
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = '#0e1622';
    ctx.stroke();
    const hx = x + R * 0.72;
    const hy = y + R * 0.72;
    ctx.beginPath();
    ctx.moveTo(hx, hy);
    ctx.lineTo(hx + 44, hy + 44);
    ctx.lineWidth = 15;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#8a5a33';
    ctx.stroke();
    text('2x', x - R + 22, y - R + 20, 19, '#ffd166', 'center');
  }
}

function overlay(title, lines, foot) {
  ctx.fillStyle = 'rgba(10,17,26,0.72)';
  ctx.fillRect(0, 141, W, 515);
  ctx.beginPath();
  ctx.roundRect(340, 216, 600, 300, 28);
  ctx.fillStyle = 'rgba(22,34,47,0.96)';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(255,235,200,0.35)';
  ctx.stroke();
  text(title, 640, 272, 42, '#ffd166', 'center');
  lines.forEach((line, i) => text(line, 640, 326 + i * 34, 21, '#f2e3c6', 'center', 400));
  text(foot, 640, 486, 19, '#7bf1a8', 'center');
}

function draw(now, dt) {
  ctx.fillStyle = '#101820';
  ctx.fillRect(0, 0, W, H);
  paintPanel(ctx, scene(), panelElements(false), LEFT.x, LEFT.y);
  paintPanel(ctx, scene(), panelElements(true), RIGHT.x, RIGHT.y);
  text('THE KEEPER\'S COPY', LEFT.x + 300, LEFT.y - 0 + 0, 1, 'rgba(0,0,0,0)', 'center');
  drawMarks(now);
  drawLens();
  drawHud(now);
  drawSparks(dt);
  if (game.mode === 'title') {
    overlay('THE TIDE LEDGER', [
      'Eight harbour scenes, each copied twice —',
      'and the tide changed ' + TOTAL_DIFFS + ' things between copies.',
      'Find every change before the lantern oil burns down.',
      'A wrong click spills ' + WRONG_OIL + ' seconds of oil. Hints cost ' + HINT_POINTS + '.',
    ], 'Click or press Enter to open page 1');
  } else if (game.mode === 'page-done') {
    overlay('PAGE ' + (game.page + 1) + ' COMPLETE', [
      'Every change on ' + scene().name.split('·')[1].trim() + ' is ringed.',
      'Score ' + game.score.toLocaleString('en-US') + ' · best combo x' + game.bestCombo +
        ' · wrong clicks ' + game.wrong,
      'Next page: ' + SCENES[game.page + 1].name,
      SCENES[game.page + 1].diffs.length + ' changes, ' + SCENES[game.page + 1].oil +
        's of oil, ' + SCENES[game.page + 1].hints + ' hints.',
    ], 'Click or press Enter to turn the page');
  } else if (game.mode === 'game-over') {
    overlay('THE LANTERN WENT OUT', [
      'The tide keeps its secrets on ' + scene().name + '.',
      remaining() + ' change' + (remaining() === 1 ? '' : 's') + ' still unfound · score ' +
        game.score.toLocaleString('en-US'),
      'Found ' + game.totalFound + ' of ' + TOTAL_DIFFS + ' across the ledger.',
      'Wrong clicks cost you ' + (game.wrong * WRONG_OIL) + ' seconds of oil.',
    ], 'Click or press Enter to relight and start again');
  } else if (game.mode === 'victory') {
    overlay('THE LEDGER IS TRUE AGAIN', [
      'All ' + TOTAL_DIFFS + ' changes found across eight pages.',
      'Final score ' + game.score.toLocaleString('en-US') + ' · best combo x' + game.bestCombo,
      'Wrong clicks ' + game.wrong + ' · hints used ' + game.hintsUsed,
      'The keeper signs the last page: no tide outwits a patient eye.',
    ], 'Click or press Enter to hunt again');
  } else if (game.mode === 'paused') {
    overlay('PAUSED', ['The lantern is shuttered. The oil holds.'], 'Click or press P to resume');
  }
}

function frame(now) {
  const dt = Math.min(0.05, (now - game.lastTick) / 1000);
  game.lastTick = now;
  if (game.mode === 'play' && !shot) {
    game.oil -= dt;
    game.elapsed += dt;
    if (game.oil <= 0) { game.oil = 0; lanternDies(); }
  }
  draw(now, shot ? 0 : dt);
  requestAnimationFrame(frame);
}

// Deterministic states for the maker's screenshots (?shot=cover|play|hint|end).
function setupShot() {
  if (shot === 'cover') {
    startPage(2, false);
    game.score = 2480; game.combo = 3; game.bestCombo = 4; game.wrong = 2;
    game.oil = 41; game.hintsLeft = 1; game.hintsUsed = 2;
    [0, 1, 3, 5, 6].forEach((i) => { game.found.add(i); game.totalFound += 1; });
    toast('Not a change — spilled 8s of oil, -150 pts', 60000);
    game.sparks.push({ x: RIGHT.x + 196, y: RIGHT.y + 386, vx: 0, vy: 0, life: 60, colour: '#ef476f', cross: true });
  } else if (shot === 'play') {
    startPage(0, false);
    game.score = 1120; game.combo = 2; game.oil = 118; game.wrong = 1;
    [2, 4, 5].forEach((i) => { game.found.add(i); game.totalFound += 1; });
    toast('Found: the cat changed its coat  +380  (combo x2)', 60000);
  } else if (shot === 'hint') {
    startPage(4, false);
    game.score = 3910; game.combo = 0; game.oil = 87; game.hintsLeft = 1; game.hintsUsed = 1;
    [1, 3, 4, 7].forEach((i) => { game.found.add(i); game.totalFound += 1; });
    game.hintSpot = diffSpot(scene(), scene().diffs[9]);
    game.hintUntil = performance.now() + 60000;
    toast('Hint ringed on both pages — -300 pts, 1 left', 60000);
  } else if (shot === 'end') {
    startPage(7, false);
    game.score = 9640; game.bestCombo = 7; game.wrong = 5; game.hintsUsed = 6;
    game.totalFound = TOTAL_DIFFS;
    scene().diffs.forEach((_, i) => game.found.add(i));
    game.mode = 'victory';
    game.oil = 63;
  }
}

if (shot) setupShot();
requestAnimationFrame(frame);
