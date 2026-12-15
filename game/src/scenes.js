// scenes.js — the eight ledger pages of The Tide Ledger.
// Each scene is a list of painted elements in panel coordinates (600 x 500).
// A difference names one element and how the right-hand panel betrays it:
// remove it, recolour it, shrink it, flip it, shift it, or add a stranger.
// Difficulty rises page by page: more differences, less lantern oil,
// smaller forgiving radius, and mutations that whisper instead of shout.

function mulberry(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const el = (k, x, y, s, c, v = 0) => ({ k, x, y, s, c, v });

// Scatter a row of small things (crates, flowers, stars…) with seeded jitter
// so every panel feels hand-painted yet identical on both sides.
function scatter(seed, kind, n, x0, x1, y0, y1, s, palette) {
  const rnd = mulberry(seed);
  const out = [];
  for (let i = 0; i < n; i++) {
    out.push(el(kind,
      Math.round(x0 + rnd() * (x1 - x0)),
      Math.round(y0 + rnd() * (y1 - y0)),
      s * (0.8 + rnd() * 0.45),
      palette[i % palette.length],
      Math.floor(rnd() * 3)));
  }
  return out;
}

export const PANEL_W = 600;
export const PANEL_H = 500;

export const SCENES = [
  {
    name: 'Page 1 · Gullharbour at Dawn',
    sky: ['#f7c873', '#fde9c8'], ground: '#3e7d8c', groundY: 380,
    oil: 150, radius: 46, hints: 3,
    elements: [
      el('sun', 96, 84, 1.15, '#ffdf6b'), el('cloud', 250, 70, 1.1, '#ffffff'),
      el('cloud', 452, 52, 0.85, '#fff4e0'), el('bird', 356, 112, 1, '#33566b'),
      el('bird', 402, 92, 0.8, '#33566b'), el('bird', 170, 140, 0.9, '#4a7089'),
      el('lighthouse', 520, 300, 1.25, '#e4572e'), el('house', 92, 330, 1.15, '#f2e3c6'),
      el('house', 214, 338, 0.95, '#e8b4a0'), el('house', 322, 330, 1.05, '#cfe3d8'),
      el('tree', 160, 356, 1.05, '#3f7d4e'), el('tree', 282, 362, 0.9, '#356b42'),
      el('tree', 420, 352, 1.1, '#47875a'), el('lamp', 262, 384, 1, '#ffd166'),
      el('lamp', 452, 384, 1, '#ffd166'), el('boat', 150, 448, 1.15, '#b23a48'),
      el('boat', 372, 462, 0.95, '#2a6f97'), el('boat', 500, 440, 0.8, '#e9c46a'),
      el('cat', 300, 402, 1, '#5b4a68'), el('barrel', 56, 404, 1, '#8a5a33'),
      el('barrel', 84, 404, 0.9, '#75502e'), el('crate', 470, 404, 1, '#c99a5c'),
      el('flag', 214, 268, 1, '#e4572e'), el('flag', 322, 258, 1, '#2a9d8f'),
      ...scatter(11, 'wave', 14, 30, 570, 420, 486, 1, ['#bfe3ec', '#8fc7d6']),
      ...scatter(12, 'flower', 10, 30, 570, 388, 414, 0.9, ['#ef476f', '#ffd166', '#ffffff']),
    ],
    diffs: [
      { i: 0, how: 'scale', label: 'the sun shrank' },
      { i: 3, how: 'remove', label: 'a gull vanished' },
      { i: 7, how: 'color', to: '#b8d8e8', label: 'a cottage was repainted' },
      { i: 13, how: 'remove', label: 'a harbour lamp went dark' },
      { i: 15, how: 'flip', label: 'the red boat turned about' },
      { i: 18, how: 'color', to: '#e8e3d8', label: 'the cat changed its coat' },
      { i: 22, how: 'color', to: '#2a9d8f', label: 'a flag changed colours' },
    ],
  },
  {
    name: 'Page 2 · The Net-Menders\' Market',
    sky: ['#a8d8ea', '#eaf7fb'], ground: '#c9a876', groundY: 392,
    oil: 150, radius: 44, hints: 3,
    elements: [
      el('sun', 528, 76, 1, '#ffe08a'), el('cloud', 130, 64, 1.05, '#ffffff'),
      el('cloud', 330, 48, 0.8, '#f4fbff'), el('bird', 240, 104, 0.9, '#3d5a73'),
      el('stall', 104, 330, 1.2, '#e4572e'), el('stall', 262, 336, 1.1, '#2a9d8f'),
      el('stall', 420, 330, 1.2, '#e9c46a'), el('house', 536, 322, 0.95, '#f2e3c6'),
      el('tree', 196, 352, 1, '#3f7d4e'), el('tree', 352, 356, 0.9, '#47875a'),
      el('lamp', 182, 392, 1, '#ffd166'), el('lamp', 492, 392, 1, '#ffd166'),
      el('barrel', 60, 420, 1, '#8a5a33'), el('barrel', 330, 424, 0.95, '#75502e'),
      el('crate', 150, 426, 1, '#c99a5c'), el('crate', 452, 426, 1, '#b98a4e'),
      el('crate', 478, 426, 0.85, '#c99a5c'), el('cat', 300, 414, 1, '#d98e4a'),
      el('flag', 104, 238, 1, '#ef476f'), el('flag', 420, 238, 1, '#4361ee'),
      el('sign', 262, 262, 1, '#8a5a33'), el('window', 536, 306, 1, '#ffe9a8'),
      ...scatter(21, 'flower', 12, 24, 576, 436, 486, 0.95, ['#ef476f', '#ffd166', '#9b5de5', '#ffffff']),
      ...scatter(22, 'stone', 10, 24, 576, 404, 492, 0.9, ['#b8a88f', '#a08e72']),
    ],
    diffs: [
      { i: 1, how: 'shift', dx: 46, dy: 10, label: 'a cloud drifted' },
      { i: 4, how: 'color', to: '#4361ee', label: 'an awning was re-dyed' },
      { i: 8, how: 'scale', label: 'a tree was pruned' },
      { i: 11, how: 'remove', label: 'a lamp went missing' },
      { i: 14, how: 'remove', label: 'a crate was carried off' },
      { i: 17, how: 'flip', label: 'the market cat turned' },
      { i: 19, how: 'color', to: '#ef476f', label: 'a pennant swapped sides' },
      { i: 21, how: 'color', to: '#33566b', label: 'a window went dark' },
    ],
  },
  {
    name: 'Page 3 · Inside the Lamp Room',
    sky: ['#2b3a55', '#46587a'], ground: '#6b4f35', groundY: 404,
    oil: 145, radius: 42, hints: 3,
    elements: [
      el('moon', 508, 78, 1.05, '#f4f1de'), el('window', 110, 130, 1.5, '#ffe9a8'),
      el('window', 300, 118, 1.3, '#cfe8f5'), el('window', 452, 150, 1.2, '#ffe9a8'),
      el('lamp', 300, 320, 2.1, '#ffd166'), el('shelf', 104, 300, 1.25, '#8a5a33'),
      el('shelf', 496, 308, 1.15, '#75502e'), el('clock', 196, 196, 1.1, '#f2e3c6'),
      el('cat', 420, 430, 1.15, '#3d405b'), el('barrel', 64, 440, 1.05, '#8a5a33'),
      el('crate', 150, 446, 1, '#c99a5c'), el('crate', 528, 446, 0.95, '#b98a4e'),
      el('book', 84, 272, 1, '#b23a48'), el('book', 110, 272, 1, '#2a9d8f'),
      el('book', 136, 272, 1, '#e9c46a'), el('book', 478, 282, 1, '#4361ee'),
      el('book', 504, 282, 1, '#ef476f'), el('candle', 210, 428, 1, '#ffd166'),
      el('candle', 392, 428, 1, '#ffd166'), el('sign', 300, 210, 1.1, '#c99a5c'),
      ...scatter(31, 'star', 16, 24, 576, 30, 210, 0.85, ['#ffffff', '#ffe9a8']),
      ...scatter(32, 'stone', 8, 24, 576, 452, 492, 0.85, ['#8a6f4d', '#75502e']),
    ],
    diffs: [
      { i: 0, how: 'flip', label: 'the moon turned its face' },
      { i: 2, how: 'color', to: '#ffe9a8', label: 'a pane caught the light' },
      { i: 5, how: 'shift', dx: 0, dy: -34, label: 'a shelf was raised' },
      { i: 7, how: 'color', to: '#e4572e', label: 'the clock was repainted' },
      { i: 8, how: 'remove', label: 'the lamp-room cat slipped out' },
      { i: 13, how: 'color', to: '#9b5de5', label: 'a ledger changed its cover' },
      { i: 17, how: 'remove', label: 'a candle was snuffed' },
      { i: 19, how: 'flip', label: 'the tide sign was reversed' },
      { extra: el('bird', 452, 96, 0.9, '#dfe9f5'), label: 'a night gull appeared' },
    ],
  },
  {
    name: 'Page 4 · The Salt Garden',
    sky: ['#bfe8c9', '#f2fbf0'], ground: '#5d9c59', groundY: 386,
    oil: 140, radius: 42, hints: 3,
    elements: [
      el('sun', 84, 78, 1.05, '#ffdf6b'), el('cloud', 300, 62, 1, '#ffffff'),
      el('cloud', 486, 88, 0.8, '#f4fff6'), el('bird', 404, 140, 0.9, '#3d5a73'),
      el('house', 500, 322, 1.1, '#f6ead2'), el('tree', 110, 330, 1.3, '#2f6b3c'),
      el('tree', 238, 344, 1.05, '#3f7d4e'), el('tree', 372, 338, 1.15, '#356b42'),
      el('lamp', 176, 392, 1, '#ffd166'), el('lamp', 438, 392, 1, '#ffd166'),
      el('cat', 306, 420, 1, '#e8e3d8'), el('barrel', 52, 424, 1, '#8a5a33'),
      el('crate', 548, 424, 1, '#c99a5c'), el('flag', 500, 240, 1, '#2a9d8f'),
      el('window', 500, 306, 1, '#ffe9a8'), el('sign', 176, 300, 1, '#8a5a33'),
      ...scatter(41, 'flower', 20, 24, 576, 404, 490, 1, ['#ef476f', '#ffd166', '#9b5de5', '#ffffff', '#f4845f']),
      ...scatter(42, 'stone', 8, 24, 576, 396, 492, 0.85, ['#cbbfa5', '#b3a284']),
    ],
    diffs: [
      { i: 3, how: 'remove', label: 'the garden bird flew off' },
      { i: 5, how: 'scale', label: 'the old apple tree shrank' },
      { i: 8, how: 'color', to: '#bfe3ec', label: 'a garden lamp cooled' },
      { i: 10, how: 'color', to: '#5b4a68', label: 'the white cat rolled in ash' },
      { i: 13, how: 'remove', label: 'the cottage flag came down' },
      { i: 15, how: 'flip', label: 'the garden sign was turned' },
      { i: 20, how: 'remove', label: 'one flower was picked' },
      { i: 27, how: 'color', to: '#4361ee', label: 'a bloom changed colour' },
      { extra: el('cat', 84, 452, 0.9, '#d98e4a'), label: 'a second cat crept in' },
    ],
  },
  {
    name: 'Page 5 · The Night Ferry',
    sky: ['#1d2a4a', '#33477a'], ground: '#173a52', groundY: 368,
    oil: 135, radius: 40, hints: 2,
    elements: [
      el('moon', 92, 80, 1.1, '#f4f1de'), el('cloud', 300, 66, 1, '#5a6f9e'),
      el('cloud', 486, 52, 0.85, '#4a5f8c'), el('lighthouse', 540, 292, 1.2, '#e4572e'),
      el('boat', 240, 420, 1.9, '#7a3b2e'), el('lamp', 150, 392, 1.1, '#ffd166'),
      el('lamp', 330, 392, 1.1, '#ffd166'), el('flag', 240, 300, 1.2, '#ffd166'),
      el('window', 196, 386, 0.9, '#ffe9a8'), el('window', 240, 386, 0.9, '#ffe9a8'),
      el('window', 284, 386, 0.9, '#cfe8f5'), el('cat', 452, 452, 1, '#e8e3d8'),
      el('barrel', 66, 448, 1, '#8a5a33'), el('crate', 112, 452, 0.95, '#c99a5c'),
      el('bird', 392, 128, 0.9, '#dfe9f5'), el('bird', 440, 104, 0.8, '#dfe9f5'),
      ...scatter(51, 'star', 20, 24, 576, 26, 220, 0.85, ['#ffffff', '#ffe9a8']),
      ...scatter(52, 'wave', 14, 24, 576, 440, 490, 1, ['#7fb8cc', '#4a7d99']),
    ],
    diffs: [
      { i: 0, how: 'scale', label: 'the moon waned' },
      { i: 3, how: 'color', to: '#2a9d8f', label: 'the lighthouse was repainted' },
      { i: 5, how: 'remove', label: 'a deck lamp went out' },
      { i: 7, how: 'color', to: '#ef476f', label: 'the ferry flag changed' },
      { i: 9, how: 'color', to: '#33566b', label: 'a cabin window darkened' },
      { i: 11, how: 'flip', label: 'the quay cat turned' },
      { i: 14, how: 'remove', label: 'a night gull vanished' },
      { i: 20, how: 'remove', label: 'one star went out' },
      { i: 30, how: 'color', to: '#ffd166', label: 'a wave caught lamplight' },
      { extra: el('boat', 492, 462, 0.75, '#2a6f97'), label: 'a rowboat drifted in' },
    ],
  },
  {
    name: 'Page 6 · Bakery Row, First Light',
    sky: ['#f9d5a7', '#fff3e0'], ground: '#a98a68', groundY: 396,
    oil: 130, radius: 40, hints: 2,
    elements: [
      el('sun', 540, 70, 0.95, '#ffdf6b'), el('cloud', 150, 58, 0.95, '#ffffff'),
      el('house', 96, 326, 1.15, '#f2e3c6'), el('house', 236, 334, 1.05, '#e8b4a0'),
      el('house', 376, 326, 1.15, '#cfe3d8'), el('house', 512, 334, 1, '#f6ead2'),
      el('stall', 166, 392, 0.95, '#e4572e'), el('stall', 446, 392, 0.95, '#2a9d8f'),
      el('tree', 306, 356, 1, '#3f7d4e'), el('lamp', 52, 400, 1, '#ffd166'),
      el('lamp', 306, 400, 1, '#ffd166'), el('lamp', 560, 400, 1, '#ffd166'),
      el('cat', 236, 440, 1, '#d98e4a'), el('barrel', 120, 448, 1, '#8a5a33'),
      el('crate', 376, 448, 1, '#c99a5c'), el('crate', 404, 448, 0.85, '#b98a4e'),
      el('flag', 96, 240, 1, '#ef476f'), el('flag', 376, 240, 1, '#4361ee'),
      el('window', 236, 318, 1, '#ffe9a8'), el('window', 512, 318, 1, '#ffe9a8'),
      el('sign', 306, 286, 1, '#8a5a33'), el('bird', 430, 116, 0.9, '#4a7089'),
      ...scatter(61, 'flower', 12, 24, 576, 452, 492, 0.9, ['#ef476f', '#ffd166', '#ffffff']),
      ...scatter(62, 'stone', 10, 24, 576, 420, 494, 0.85, ['#c4ae8d', '#a98a68']),
    ],
    diffs: [
      { i: 2, how: 'color', to: '#b8d8e8', label: 'a bakery was repainted' },
      { i: 6, how: 'flip', label: 'an awning was mirrored' },
      { i: 8, how: 'scale', label: 'the row tree was trimmed' },
      { i: 10, how: 'remove', label: 'the middle lamp vanished' },
      { i: 12, how: 'shift', dx: 52, dy: 0, label: 'the bakery cat moved' },
      { i: 15, how: 'remove', label: 'a crate was taken in' },
      { i: 17, how: 'color', to: '#ef476f', label: 'a pennant matched its twin' },
      { i: 18, how: 'color', to: '#33566b', label: 'an oven window went cold' },
      { i: 21, how: 'remove', label: 'the dawn gull left' },
      { i: 26, how: 'color', to: '#9b5de5', label: 'a window-box bloom changed' },
    ],
  },
  {
    name: 'Page 7 · The Clocktower Steps',
    sky: ['#8fb8d8', '#e3f0f8'], ground: '#8d99ae', groundY: 400,
    oil: 125, radius: 38, hints: 2,
    elements: [
      el('cloud', 110, 60, 1, '#ffffff'), el('cloud', 470, 48, 0.9, '#f4fbff'),
      el('clock', 300, 150, 1.9, '#f2e3c6'), el('house', 92, 336, 1.05, '#e8b4a0'),
      el('house', 508, 336, 1.05, '#cfe3d8'), el('tree', 176, 356, 1.05, '#3f7d4e'),
      el('tree', 424, 356, 1.05, '#356b42'), el('lamp', 228, 402, 1, '#ffd166'),
      el('lamp', 372, 402, 1, '#ffd166'), el('cat', 300, 448, 1.05, '#5b4a68'),
      el('barrel', 140, 446, 1, '#8a5a33'), el('crate', 452, 446, 1, '#c99a5c'),
      el('flag', 300, 52, 1.15, '#e4572e'), el('bird', 196, 108, 0.9, '#33566b'),
      el('bird', 404, 92, 0.85, '#33566b'), el('window', 92, 320, 1, '#ffe9a8'),
      el('window', 508, 320, 1, '#cfe8f5'), el('sign', 300, 330, 1.1, '#8a5a33'),
      ...scatter(71, 'flower', 14, 24, 576, 438, 490, 0.9, ['#ef476f', '#ffd166', '#9b5de5', '#ffffff']),
      ...scatter(72, 'stone', 10, 24, 576, 412, 494, 0.85, ['#aab4c4', '#8d99ae']),
    ],
    diffs: [
      { i: 2, how: 'color', to: '#ffd166', label: 'the clock face was gilded' },
      { i: 3, how: 'flip', label: 'a house mirrored itself' },
      { i: 6, how: 'scale', label: 'a steps tree shrank' },
      { i: 7, how: 'color', to: '#bfe3ec', label: 'a step lamp cooled' },
      { i: 9, how: 'color', to: '#e8e3d8', label: 'the steps cat changed coat' },
      { i: 12, how: 'color', to: '#2a9d8f', label: 'the tower flag changed' },
      { i: 13, how: 'remove', label: 'a tower gull vanished' },
      { i: 16, how: 'color', to: '#ffe9a8', label: 'a pane caught the sun' },
      { i: 17, how: 'shift', dx: 0, dy: 36, label: 'the notice board slipped' },
      { i: 22, how: 'remove', label: 'one flower was picked' },
      { extra: el('bird', 300, 252, 0.85, '#33566b'), label: 'a gull landed on the tower' },
    ],
  },
  {
    name: 'Page 8 · The Last Entry, Storm Light',
    sky: ['#54677f', '#93a7bd'], ground: '#2e5a6b', groundY: 376,
    oil: 120, radius: 36, hints: 2,
    elements: [
      el('moon', 540, 70, 0.9, '#f4f1de'), el('cloud', 140, 64, 1.15, '#6d8099'),
      el('cloud', 360, 50, 1, '#5d7089'), el('lighthouse', 96, 298, 1.3, '#e4572e'),
      el('house', 250, 334, 1.05, '#f2e3c6'), el('house', 392, 342, 0.95, '#e8b4a0'),
      el('house', 512, 334, 1.05, '#cfe3d8'), el('tree', 182, 356, 1, '#2f6b3c'),
      el('tree', 452, 360, 0.95, '#356b42'), el('lamp', 318, 390, 1, '#ffd166'),
      el('lamp', 560, 390, 1, '#ffd166'), el('boat', 190, 452, 1.1, '#b23a48'),
      el('boat', 420, 464, 0.95, '#2a6f97'), el('cat', 318, 418, 1, '#3d405b'),
      el('barrel', 52, 414, 1, '#8a5a33'), el('crate', 540, 418, 1, '#c99a5c'),
      el('flag', 250, 258, 1, '#ffd166'), el('flag', 512, 258, 1, '#ef476f'),
      el('bird', 300, 120, 0.9, '#2b3a55'), el('bird', 352, 100, 0.8, '#2b3a55'),
      el('window', 392, 326, 1, '#ffe9a8'), el('sign', 182, 300, 1, '#8a5a33'),
      ...scatter(81, 'wave', 16, 24, 576, 428, 490, 1.05, ['#bfe3ec', '#7fb8cc']),
      ...scatter(82, 'star', 10, 24, 576, 26, 160, 0.8, ['#ffffff', '#ffe9a8']),
    ],
    diffs: [
      { i: 0, how: 'remove', label: 'the moon hid entirely' },
      { i: 3, how: 'color', to: '#4361ee', label: 'the lighthouse changed stripes' },
      { i: 4, how: 'flip', label: 'a storm cottage mirrored' },
      { i: 7, how: 'scale', label: 'a pine was storm-pruned' },
      { i: 9, how: 'remove', label: 'a quay lamp drowned' },
      { i: 11, how: 'color', to: '#e9c46a', label: 'the red boat was repainted' },
      { i: 13, how: 'shift', dx: -54, dy: 6, label: 'the harbour cat relocated' },
      { i: 16, how: 'color', to: '#ef476f', label: 'a flag matched its neighbour' },
      { i: 18, how: 'remove', label: 'a storm gull vanished' },
      { i: 20, how: 'color', to: '#33566b', label: 'a cottage window darkened' },
      { i: 26, how: 'color', to: '#ffd166', label: 'a wave caught the beam' },
      { extra: el('cat', 470, 452, 0.9, '#e8e3d8'), label: 'a white cat appeared' },
    ],
  },
];

// Where a difference sits in panel coordinates (for clicks, rings, hints).
export function diffSpot(scene, diff) {
  if (diff.extra) return { x: diff.extra.x, y: diff.extra.y };
  const base = scene.elements[diff.i];
  if (diff.how === 'shift') {
    return { x: base.x + (diff.dx || 0) / 2, y: base.y + (diff.dy || 0) / 2 };
  }
  return { x: base.x, y: base.y };
}

// The right panel's version of one element, after its difference is applied.
// Returns null when the difference removes it.
export function mutated(scene, index) {
  const base = scene.elements[index];
  const diff = scene.diffs.find((d) => d.i === index);
  if (!diff) return base;
  if (diff.how === 'remove') return null;
  const copy = { ...base };
  if (diff.how === 'color') copy.c = diff.to;
  if (diff.how === 'scale') copy.s = base.s * 0.62;
  if (diff.how === 'flip') copy.flip = true;
  if (diff.how === 'shift') { copy.x += diff.dx || 0; copy.y += diff.dy || 0; }
  return copy;
}

export const TOTAL_DIFFS = SCENES.reduce((n, s) => n + s.diffs.length, 0);
