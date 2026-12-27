// Hiệu ứng kiểu game: hạt bay (canvas) và âm thanh ngắn (tổng hợp bằng WebAudio, không cần tệp).
const FX = (() => {
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let muted = false, cv = null, cx = null, parts = [], raf = 0, last = 0, raining = 0, ac = null;
  const COL = ['#F0708E','#FFCB45','#8EC5EE','#8FC67E','#B9A5EA','#FFAE8A','#FFFFFF'];
  const SHAPE = {
    star: new Path2D('M0 -10 L3 -4 L10 -3 L5 2 L6 9 L0 5.500 L-6 9 L-5 2 L-10 -3 L-3 -4Z'),
    heart: new Path2D('M0 9 Q-10 2 -10 -4 Q-10 -9 -5 -9 Q-1.500 -9 0 -5.500 Q1.500 -9 5 -9 Q10 -9 10 -4 Q10 2 0 9Z'),
    flower: (() => { const p = new Path2D(); for (let i = 0; i < 5; i++) { const a = i * 1.2566, x = Math.sin(a) * 5, y = -Math.cos(a) * 5; p.moveTo(x + 4, y); p.arc(x, y, 4, 0, 6.284); } return p; })(),
    petal: new Path2D('M0 -9 Q8 -2 0 9 Q-8 -2 0 -9Z'),
    paper: new Path2D('M-5 -8 H5 V8 H-5Z'),
    dot: new Path2D('M5 0 A5 5 0 1 1 -5 0 A5 5 0 1 1 5 0Z')
  };
  const pick = a => a[Math.floor(Math.random() * a.length)], rnd = (a, b) => a + Math.random() * (b - a);
  function size() { const d = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * d; cv.height = innerHeight * d; cx.setTransform(d, 0, 0, d, 0, 0); }
  function wake() {
    if (!cv) { cv = document.createElement('canvas'); cv.id = 'fx'; cv.setAttribute('aria-hidden', 'true'); document.body.append(cv); cx = cv.getContext('2d'); addEventListener('resize', size); size(); }
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
  }
  function frame(now) {
    const dt = Math.min(.04, (now - last) / 1000); last = now;
    if (raining > now && parts.length < Math.max(70, Math.min(170, innerWidth / 6))) for (let i = 0; i < 2; i++) add({x: rnd(0, innerWidth), y: -14, vx: rnd(-26, 26), vy: rnd(90, 190), g: 26, life: 6, s: rnd(.7, 1.25), kind: pick(['paper','petal','heart','star','flower','dot'])});
    cx.clearRect(0, 0, innerWidth, innerHeight);
    parts = parts.filter(p => p.t < p.life && p.y < innerHeight + 30);
    for (const p of parts) {
      p.t += dt; p.vy += p.g * dt; p.vx *= 1 - p.drag * dt; if (p.g > 60) p.vy *= 1 - p.drag * .4 * dt;
      p.x += (p.vx + Math.sin(p.t * 3 + p.a) * p.sway) * dt; p.y += p.vy * dt; p.a += p.spin * dt;
      const k = p.t / p.life, z = p.s * Math.min(1, p.t * 12);
      cx.save(); cx.globalAlpha = k > .7 ? (1 - k) / .3 : 1; cx.translate(p.x, p.y); cx.rotate(p.a); cx.scale(z * (p.kind === 'paper' ? Math.cos(p.t * 6 + p.a) : 1), z); cx.fillStyle = p.c; cx.fill(SHAPE[p.kind]); cx.restore();
    }
    if (parts.length || raining > now) raf = requestAnimationFrame(frame); else { raf = 0; cx.clearRect(0, 0, innerWidth, innerHeight); }
  }
  const add = p => { if (parts.length < 320) parts.push({t: 0, a: rnd(0, 6.3), spin: rnd(-5, 5), sway: p.g < 60 ? 28 : 0, drag: p.g < 60 ? 0 : 1.6, c: pick(COL), ...p}); };
  function burst(x, y, n = 14, power = 260, kinds = ['star','heart','flower','dot'], colors) {
    if (calm()) return; wake();
    for (let i = 0; i < n; i++) { const a = i / n * 6.283 + rnd(-.2, .2), v = rnd(.45, 1) * power; add({x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - power * .35, g: 620, life: rnd(.55, 1), s: rnd(.55, 1.15), kind: pick(kinds), ...(colors ? {c: pick(colors)} : {})}); }
  }
  const at = (el, ...r) => { const b = el?.getBoundingClientRect(); if (b) burst(b.left + b.width / 2, b.top + b.height / 2, ...r); };
  const rain = (ms = 3200) => { if (calm()) return; wake(); raining = performance.now() + ms; };
  const stop = () => { raining = 0; };

  function note(f, when = 0, dur = .16, type = 'triangle', vol = .1, to) {
    const t = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + dur + .03);
  }
  const SFX = {
    tap: () => note(720, 0, .07, 'sine', .05, 980),
    flip: () => note(420, 0, .12, 'sine', .06, 760),
    right: n => { const u = 1 + Math.min(n || 0, 8) * .06; note(660 * u, 0, .12); note(990 * u, .09, .22); note(1980 * u, .09, .18, 'sine', .03); },
    wrong: () => { note(300, 0, .16, 'sine', .09, 240); note(230, .13, .22, 'sine', .08, 180); },
    star: n => { const f = [784, 988, 1319][n] || 784; note(f * .5, 0, .12, 'triangle', .12); note(f, .03, .34, 'triangle', .13); note(f * 2, .05, .42, 'sine', .05); note(f * 3, .1, .3, 'sine', .025); },
    win: () => { [523, 659, 784, 1047, 1319].forEach((f, i) => note(f, i * .1, .28, 'triangle', .1)); [523, 659, 784, 1047].forEach(f => note(f, .56, .9, 'triangle', .06)); },
    done: () => { [523, 659, 784].forEach((f, i) => note(f, i * .12, .3, 'triangle', .09)); },
    bloom: () => { [659, 784, 988].forEach((f, i) => note(f, i * .08, .3, 'sine', .07)); },
    fill: k => note(320 + k * 520, 0, .05, 'sine', .025)
  };
  function play(name, v) {
    if (muted || navigator.userActivation?.hasBeenActive === false) return; // chưa bấm gì thì chưa phát tiếng
    try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); SFX[name](v); } catch {}
  }
  return {calm, burst, at, rain, stop, play, get muted() { return muted; }, set muted(v) { muted = v; }, get count() { return parts.length; }};
})();
