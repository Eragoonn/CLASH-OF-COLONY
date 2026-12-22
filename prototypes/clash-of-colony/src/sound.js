// ---------- ses: dosya yok, hepsi tarayıcıda üretilir ----------
const Snd = (() => {
  let ac = null, out = null, eng = null, on = true, noiseB = null;
  function wake() {
    if (!on) return;
    try {
      if (!ac) {
        ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createGain(); out.gain.value = .5;
        const cp = ac.createDynamicsCompressor(); out.connect(cp); cp.connect(ac.destination);
        noiseB = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = noiseB.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { l = (l + .03 * (Math.random() * 2 - 1)) / 1.02; d[i] = l * 4; }
        const s = ac.createBufferSource(); s.buffer = noiseB; s.loop = true; const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 300; const g = ac.createGain(); g.gain.value = 0; s.connect(f); f.connect(g); g.connect(out); s.start(); eng = { f, g };
      }
      if (ac.state === 'suspended') ac.resume();
    } catch (e) { ac = null; }
  }
  function note(fr, t0, d, type = 'triangle', v = .2, to = 0) {
    if (!ac || !on) return; const t = ac.currentTime + t0, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(fr, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(g); g.connect(out); o.start(t); o.stop(t + d + .02);
  }
  function hiss(t0, d, v, fr, type = 'bandpass') {
    if (!ac || !on) return; const t = ac.currentTime + t0, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noiseB; f.type = type; f.frequency.setValueAtTime(fr, t); f.frequency.exponentialRampToValueAtTime(Math.max(40, fr * .25), t + d);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); s.connect(f); f.connect(g); g.connect(out); s.start(t, Math.random()); s.stop(t + d + .02);
  }
  const SET = {
    ui: () => note(520, 0, .07, 'triangle', .12), no: () => note(170, 0, .14, 'square', .06),
    go: () => { hiss(0, 1.6, 1.4, 500, 'lowpass'); note(60, 0, 1.2, 'sine', .4, 40); },
    buy: () => { note(660, 0, .1); note(990, .08, .18); },
    coin: () => { note(1180, 0, .06, 'square', .05); note(1570, .05, .14, 'square', .05); },
    build: () => { hiss(0, .35, 1.2, 380, 'lowpass'); note(130, 0, .25, 'sine', .4, 60); [523, 659, 784].forEach((f, i) => note(f, .22 + i * .09, .25)); },
    win: () => [523, 659, 784, 1047].forEach((f, i) => note(f, i * .1, .35, 'triangle', .2)),
    bad: () => [330, 277, 220].forEach((f, i) => note(f, i * .16, .3, 'triangle', .18)),
    land: () => { hiss(0, .7, 1.2, 420, 'lowpass'); [392, 523, 659, 784].forEach((f, i) => note(f, .15 + i * .09, .4, 'triangle', .2)); },
    sep: () => { note(120, 0, .12, 'square', .16, 50); hiss(0, .12, 2.2, 1400); hiss(.08, .7, .9, 2600, 'highpass'); note(210, .02, .35, 'triangle', .12, 70); },
    alarm: () => [0, .22, .44].forEach(t => { note(740, t, .12, 'square', .07); note(554, t + .11, .12, 'square', .07); }),
    gem: () => [1320, 1760, 2217].forEach((f, i) => note(f, i * .06, .22, 'triangle', .13)),
    zap: () => { note(900, 0, .3, 'sawtooth', .12, 90); hiss(0, .3, .8, 1800); }
  };
  return {
    wake, play(k) { if (SET[k]) SET[k](); },
    hit(q, combo) { if (q === 'perfect' || q === 'great' || q === 'good') { const b = (q === 'perfect' ? 660 : q === 'great' ? 554 : 494) * Math.pow(1.0595, Math.min(6, combo) * 2); note(b, 0, .16, 'triangle', .26); note(b * 1.5, .06, .24, 'triangle', .18); } else note(180, 0, .22, 'square', .08, 110); hiss(0, .28, 1, 900); },
    boom(k) { hiss(0, 1.4 * k, 2.4 * k, 700, 'lowpass'); note(90, 0, .9 * k, 'sine', .6, 28); },
    engine(v) { if (eng && ac) { eng.g.gain.setTargetAtTime(on ? v * .9 : 0, ac.currentTime, .08); eng.f.frequency.setTargetAtTime(180 + v * 520, ac.currentTime, .1); } },
    set on(v) { on = v; if (!v && eng) eng.g.gain.value = 0; if (v) wake(); }, get on() { return on; }
  };
})();
