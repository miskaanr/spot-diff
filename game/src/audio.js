// audio.js — tiny WebAudio chimes, no files, no network.
// A found difference rings a harbour bell a step higher each combo;
// a wrong click is a dull thud of oil sloshing out of the lantern.

let ctx = null;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type, gain) {
  const ac = ensure();
  if (!ac) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t = ac.currentTime + at;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(gain, t);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

export function chimeFound(combo) {
  const steps = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];
  const base = steps[Math.min(combo, steps.length - 1)];
  tone(base, 0, 0.34, 'sine', 0.16);
  tone(base * 2, 0.02, 0.22, 'sine', 0.05);
}

export function thudWrong() {
  tone(110, 0, 0.22, 'triangle', 0.2);
  tone(73, 0.03, 0.3, 'sine', 0.16);
}

export function hintBell() {
  tone(1567.98, 0, 0.4, 'sine', 0.1);
  tone(2093, 0.12, 0.4, 'sine', 0.08);
}

export function pageTurn() {
  tone(392, 0, 0.16, 'sine', 0.1);
  tone(523.25, 0.1, 0.2, 'sine', 0.1);
  tone(659.25, 0.2, 0.34, 'sine', 0.12);
}

export function lanternOut() {
  tone(330, 0, 0.4, 'triangle', 0.14);
  tone(247, 0.22, 0.5, 'triangle', 0.14);
  tone(165, 0.48, 0.8, 'sine', 0.14);
}
