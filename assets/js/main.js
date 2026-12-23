const folio = document.getElementById('folio');
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) folio.textContent = e.target.dataset.folio;
}), { rootMargin: '-45% 0px -54% 0px' });
document.querySelectorAll('[data-folio]').forEach(s => io.observe(s));

const flor = document.getElementById('flor');
for (let n = 0; n < 90; n++) {
  const r = 43 * Math.sqrt((n + .5) / 90), a = n * 2.39996, p = document.createElement('i');
  p.style.cssText = `left:${43.5 + r * Math.cos(a)}%;top:${43.5 + r * Math.sin(a)}%;rotate:${n * 37}deg;--l:${n % 5 * 4}`;
  flor.append(p);
}
const ph = document.getElementById('ph');
function tint() {
  const v = +ph.value, hue = 225 + (v - 4.5) / 3 * 105;
  document.getElementById('phv').textContent = v.toFixed(1);
  [...flor.children].forEach((p, n) => p.style.setProperty('--c', `hsl(${hue} 46% ${58 + n % 5 * 4}%)`));
}
ph.addEventListener('input', tint); tint();

function press(box, b) { box.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); }
const mam = document.getElementById('mam');
mam.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  press(mam, b);
  document.getElementById('ms').textContent = b.dataset.s;
  document.getElementById('mt').textContent = b.dataset.t;
});
let audio;
document.getElementById('notas').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  audio ||= new (window.AudioContext || window.webkitAudioContext)();
  audio.resume();
  const t = audio.currentTime, o = audio.createOscillator(), f = audio.createBiquadFilter(), g = audio.createGain();
  o.type = 'sawtooth'; o.frequency.value = +b.dataset.f;
  f.type = 'lowpass'; f.frequency.value = 1400;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(.18, t + .06);
  g.gain.exponentialRampToValueAtTime(.001, t + .9);
  o.connect(f).connect(g).connect(audio.destination);
  o.start(t); o.stop(t + .9);
});

const peonia = document.getElementById('peonia'), pe = document.getElementById('pe');
[[11, 34, 46, '#E9BFD0'], [9, 29, 37, '#E3A9C1'], [7, 23, 28, '#D98FAE'], [5, 16, 19, '#C9759A']].forEach(([n, w, h, c], ring) => {
  for (let k = 0; k < n; k++) {
    const p = document.createElement('i');
    p.style.cssText = `--w:${w}%;--h:${h}%;--c:${c}`;
    p.dataset.a = k * 360 / n + ring * 23;
    p.dataset.r = ring;
    peonia.append(p);
  }
});
function bloom() {
  const v = pe.value / 100;
  [...peonia.children].forEach(p => {
    const open = Math.min(1, Math.max(0, v * 1.6 - p.dataset.r * .2));
    p.style.transform = `rotate(${+p.dataset.a + open * 20}deg) scale(${.55 + open * .45},${.35 + open * .65})`;
  });
  document.getElementById('pev').textContent = v < .25 ? 'Botón' : v < .8 ? 'Abriendo' : 'En flor';
}
pe.addEventListener('input', bloom); bloom();
