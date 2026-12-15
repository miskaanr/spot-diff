// paint.js — every brushstroke of The Tide Ledger.
// One painter per element kind, all flat vector shapes with ink outlines,
// so the two panels read as pages from the same keeper's ledger.

const INK = '#243447';

function shape(ctx, fill, draw) {
  ctx.beginPath();
  draw();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = INK;
  ctx.stroke();
}

function circle(ctx, x, y, r, fill) {
  shape(ctx, fill, () => ctx.arc(x, y, r, 0, Math.PI * 2));
}

function rect(ctx, x, y, w, h, fill) {
  shape(ctx, fill, () => ctx.rect(x, y, w, h));
}

function tri(ctx, x1, y1, x2, y2, x3, y3, fill) {
  shape(ctx, fill, () => { ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3); ctx.closePath(); });
}

function line(ctx, x1, y1, x2, y2, colour, width = 3) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineWidth = width;
  ctx.strokeStyle = colour;
  ctx.lineCap = 'round';
  ctx.stroke();
}

const PAINTERS = {
  sun(ctx, e) {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      line(ctx, Math.cos(a) * 30, Math.sin(a) * 30, Math.cos(a) * 44, Math.sin(a) * 44, '#f4a259', 5);
    }
    circle(ctx, 0, 0, 27, e.c);
    circle(ctx, -9, -3, 3.4, INK); circle(ctx, 9, -3, 3.4, INK);
    ctx.beginPath(); ctx.arc(0, 4, 11, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  },
  moon(ctx, e) {
    // A true crescent path — no erasing, so stars behind it stay painted.
    ctx.beginPath();
    ctx.arc(0, 0, 26, Math.PI * 0.32, Math.PI * 1.68, false);
    ctx.quadraticCurveTo(16, 0, Math.cos(Math.PI * 0.32) * 26, Math.sin(Math.PI * 0.32) * 26);
    ctx.closePath();
    ctx.fillStyle = e.c;
    ctx.fill();
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = INK;
    ctx.stroke();
    circle(ctx, -13, 9, 4.2, '#ddd6bd');
    circle(ctx, -7, -14, 3.2, '#ddd6bd');
    circle(ctx, -17, -4, 2.6, '#ddd6bd');
  },
  cloud(ctx, e) {
    circle(ctx, -26, 6, 19, e.c); circle(ctx, 2, -6, 25, e.c); circle(ctx, 30, 7, 18, e.c);
    rect(ctx, -42, 2, 86, 18, e.c);
  },
  bird(ctx, e) {
    ctx.beginPath();
    ctx.moveTo(-20, 2); ctx.quadraticCurveTo(-10, -12, 0, 0);
    ctx.quadraticCurveTo(10, -12, 20, 2);
    ctx.lineWidth = 4; ctx.strokeStyle = e.c; ctx.lineCap = 'round'; ctx.stroke();
    circle(ctx, 0, 1, 4, e.c);
  },
  star(ctx, e) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 11 : 4.6;
      const a = -Math.PI / 2 + (i / 10) * Math.PI * 2;
      const x = Math.cos(a) * r; const y = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = e.c; ctx.fill();
    ctx.lineWidth = 1.8; ctx.strokeStyle = INK; ctx.stroke();
  },
  lighthouse(ctx, e) {
    tri(ctx, -26, 84, 26, 84, 15, -58, '#f4f1de');
    ctx.save();
    ctx.beginPath(); ctx.moveTo(-26, 84); ctx.lineTo(26, 84); ctx.lineTo(15, -58); ctx.lineTo(-15, -58); ctx.closePath(); ctx.clip();
    rect(ctx, -30, 38, 60, 26, e.c); rect(ctx, -30, -14, 60, 26, e.c);
    ctx.restore();
    rect(ctx, -19, -84, 38, 28, '#ffd166');
    tri(ctx, -24, -84, 24, -84, 0, -108, INK);
    circle(ctx, 0, -70, 8, '#fff3b0');
    rect(ctx, -8, 52, 16, 32, INK);
  },
  house(ctx, e) {
    rect(ctx, -38, -34, 76, 68, e.c);
    tri(ctx, -46, -34, 46, -34, 0, -74, '#9c4a2f');
    rect(ctx, 18, -66, 13, 26, '#7a5a44');
    rect(ctx, -10, -2, 20, 36, '#6b4f35');
    circle(ctx, 5, 16, 2.6, '#ffd166');
    rect(ctx, -30, -22, 17, 17, '#ffe9a8');
    rect(ctx, 14, -22, 17, 17, '#ffe9a8');
    line(ctx, -21.5, -22, -21.5, -5, INK, 2); line(ctx, 22.5, -22, 22.5, -5, INK, 2);
  },
  stall(ctx, e) {
    rect(ctx, -42, -6, 84, 44, '#c99a5c');
    for (let i = 0; i < 5; i++) {
      rect(ctx, -48 + i * 19.2, -44, 19.2, 30, i % 2 === 0 ? e.c : '#fff8ec');
    }
    tri(ctx, -52, -14, 52, -14, 44, -44, 'rgba(0,0,0,0)');
    line(ctx, -42, -14, -42, 38, INK, 4); line(ctx, 42, -14, 42, 38, INK, 4);
    circle(ctx, -24, 8, 9, '#ef476f'); circle(ctx, -4, 10, 9, '#ffd166');
    circle(ctx, 16, 8, 9, '#2a9d8f'); circle(ctx, 32, 12, 8, '#f4845f');
  },
  tree(ctx, e) {
    rect(ctx, -6, 6, 12, 40, '#6b4f35');
    circle(ctx, 0, -26, 32, e.c);
    circle(ctx, -26, -6, 22, e.c); circle(ctx, 26, -6, 22, e.c);
    circle(ctx, -14, -34, 4.5, '#ef476f'); circle(ctx, 16, -18, 4.5, '#ef476f');
    circle(ctx, 2, -6, 4.5, '#ffd166');
  },
  lamp(ctx, e) {
    line(ctx, 0, 44, 0, -26, INK, 5);
    rect(ctx, -13, -48, 26, 30, e.c);
    tri(ctx, -17, -48, 17, -48, 0, -64, INK);
    circle(ctx, 0, -33, 7, '#fff3b0');
    rect(ctx, -14, 42, 28, 6, INK);
  },
  boat(ctx, e) {
    ctx.beginPath();
    ctx.moveTo(-52, 0); ctx.lineTo(52, 0); ctx.lineTo(36, 26); ctx.lineTo(-36, 26); ctx.closePath();
    ctx.fillStyle = e.c; ctx.fill(); ctx.lineWidth = 2.4; ctx.strokeStyle = INK; ctx.stroke();
    line(ctx, 0, 0, 0, -56, '#6b4f35', 5);
    tri(ctx, 3, -54, 3, -6, 38, -6, '#fff8ec');
    tri(ctx, -3, -48, -3, -6, -30, -6, '#f2e3c6');
    circle(ctx, -26, 12, 5, '#fff8ec'); circle(ctx, 0, 12, 5, '#fff8ec'); circle(ctx, 26, 12, 5, '#fff8ec');
  },
  cat(ctx, e) {
    ctx.beginPath(); ctx.ellipse(0, 10, 24, 15, 0, 0, Math.PI * 2);
    ctx.fillStyle = e.c; ctx.fill(); ctx.lineWidth = 2.4; ctx.strokeStyle = INK; ctx.stroke();
    circle(ctx, 20, -4, 13, e.c);
    tri(ctx, 10, -13, 14, -26, 20, -14, e.c);
    tri(ctx, 22, -14, 29, -25, 31, -11, e.c);
    circle(ctx, 16, -6, 2.2, INK); circle(ctx, 25, -6, 2.2, INK);
    ctx.beginPath(); ctx.moveTo(-22, 8); ctx.quadraticCurveTo(-40, -2, -34, -20);
    ctx.lineWidth = 6; ctx.strokeStyle = e.c; ctx.lineCap = 'round'; ctx.stroke();
    line(ctx, -12, 22, -12, 28, INK, 4); line(ctx, 12, 22, 12, 28, INK, 4);
  },
  barrel(ctx, e) {
    ctx.beginPath(); ctx.ellipse(0, 0, 19, 25, 0, 0, Math.PI * 2);
    ctx.fillStyle = e.c; ctx.fill(); ctx.lineWidth = 2.4; ctx.strokeStyle = INK; ctx.stroke();
    line(ctx, -18, -12, 18, -12, INK, 3); line(ctx, -19, 10, 19, 10, INK, 3);
    line(ctx, 0, -25, 0, 25, 'rgba(36,52,71,0.45)', 2);
  },
  crate(ctx, e) {
    rect(ctx, -22, -22, 44, 44, e.c);
    line(ctx, -22, -22, 22, 22, 'rgba(36,52,71,0.55)', 3);
    line(ctx, 22, -22, -22, 22, 'rgba(36,52,71,0.55)', 3);
  },
  flag(ctx, e) {
    line(ctx, 0, 34, 0, -34, INK, 4);
    ctx.beginPath();
    ctx.moveTo(0, -34); ctx.quadraticCurveTo(20, -28, 38, -34);
    ctx.quadraticCurveTo(20, -18, 0, -14); ctx.closePath();
    ctx.fillStyle = e.c; ctx.fill(); ctx.lineWidth = 2.2; ctx.strokeStyle = INK; ctx.stroke();
    circle(ctx, 0, -37, 4, '#ffd166');
  },
  window(ctx, e) {
    rect(ctx, -20, -26, 40, 52, e.c);
    line(ctx, 0, -26, 0, 26, INK, 3); line(ctx, -20, 0, 20, 0, INK, 3);
    rect(ctx, -25, 26, 50, 7, '#8a5a33');
    circle(ctx, -14, 22, 5, '#ef476f'); circle(ctx, 14, 22, 5, '#ffd166');
  },
  sign(ctx, e) {
    line(ctx, 0, 40, 0, -8, '#6b4f35', 6);
    rect(ctx, -34, -38, 68, 32, e.c);
    line(ctx, -24, -27, 24, -27, '#fff8ec', 4);
    line(ctx, -24, -16, 12, -16, '#fff8ec', 4);
    tri(ctx, 34, -38, 46, -22, 34, -6, e.c);
  },
  shelf(ctx, e) {
    rect(ctx, -52, 22, 104, 9, e.c);
    rect(ctx, -52, -24, 104, 9, e.c);
    line(ctx, -48, -15, -48, 22, INK, 4); line(ctx, 48, -15, 48, 22, INK, 4);
    circle(ctx, -30, 8, 11, '#bfe3ec'); circle(ctx, 2, 8, 11, '#f2e3c6');
    rect(ctx, 24, -4, 18, 26, '#2a9d8f');
  },
  book(ctx, e) {
    rect(ctx, -11, -26, 22, 52, e.c);
    rect(ctx, -11, -26, 6, 52, 'rgba(255,255,255,0.35)');
    line(ctx, -2, -14, 8, -14, '#fff8ec', 3);
    line(ctx, -2, -4, 8, -4, '#fff8ec', 3);
  },
  candle(ctx, e) {
    rect(ctx, -8, -6, 16, 34, '#fff8ec');
    ctx.beginPath(); ctx.ellipse(0, -18, 7, 12, 0, 0, Math.PI * 2);
    ctx.fillStyle = e.c; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
    circle(ctx, 0, -16, 3.4, '#fff3b0');
    rect(ctx, -16, 28, 32, 6, '#8a5a33');
  },
  clock(ctx, e) {
    rect(ctx, -14, 30, 28, 66, '#8a5a33');
    circle(ctx, 0, 0, 34, e.c);
    circle(ctx, 0, 0, 27, '#fff8ec');
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      line(ctx, Math.cos(a) * 21, Math.sin(a) * 21, Math.cos(a) * 25, Math.sin(a) * 25, INK, 2.4);
    }
    line(ctx, 0, 0, 0, -19, INK, 4);
    line(ctx, 0, 0, 14, 7, '#e4572e', 4);
    circle(ctx, 0, 0, 3.6, INK);
  },
  flower(ctx, e) {
    line(ctx, 0, 16, 0, 2, '#2f6b3c', 3.4);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
      circle(ctx, Math.cos(a) * 8, -6 + Math.sin(a) * 8, 6.4, e.c);
    }
    circle(ctx, 0, -6, 4.6, '#ffd166');
  },
  wave(ctx, e) {
    ctx.beginPath();
    ctx.moveTo(-26, 0);
    ctx.quadraticCurveTo(-13, -11, 0, 0);
    ctx.quadraticCurveTo(13, 11, 26, 0);
    ctx.lineWidth = 4.4; ctx.strokeStyle = e.c; ctx.lineCap = 'round'; ctx.stroke();
  },
  stone(ctx, e) {
    ctx.beginPath(); ctx.ellipse(0, 0, 15, 9, 0, 0, Math.PI * 2);
    ctx.fillStyle = e.c; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-4, -3, 6, 3.4, -0.4, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.fill();
  },
};

// Paint one element at its panel position, honouring scale and flip.
export function paintElement(ctx, e) {
  const painter = PAINTERS[e.k];
  if (!painter) return;
  ctx.save();
  ctx.translate(e.x, e.y);
  ctx.scale((e.flip ? -1 : 1) * e.s, e.s);
  painter(ctx, e);
  ctx.restore();
}

// Paint a whole panel: sky, ground, distant hills, then every element.
export function paintPanel(ctx, scene, elements, ox, oy) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(ox, oy, 600, 500);
  ctx.clip();
  ctx.translate(ox, oy);
  const sky = ctx.createLinearGradient(0, 0, 0, scene.groundY);
  sky.addColorStop(0, scene.sky[0]);
  sky.addColorStop(1, scene.sky[1]);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 600, 500);
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.beginPath();
  ctx.moveTo(0, scene.groundY);
  ctx.quadraticCurveTo(150, scene.groundY - 92, 310, scene.groundY - 30);
  ctx.quadraticCurveTo(460, scene.groundY - 104, 600, scene.groundY - 44);
  ctx.lineTo(600, scene.groundY);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = scene.ground;
  ctx.fillRect(0, scene.groundY, 600, 500 - scene.groundY);
  ctx.fillStyle = 'rgba(0,0,0,0.10)';
  ctx.fillRect(0, scene.groundY, 600, 7);
  for (const e of elements) if (e) paintElement(ctx, e);
  ctx.restore();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#0e1622';
  ctx.strokeRect(ox, oy, 600, 500);
}
