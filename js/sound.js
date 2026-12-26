// Small synthesised sounds, so there are no audio files to load.
(function () {
  'use strict';
  let ctx = null, on = true;
  const note = (f, at, len, type, vol, to) => {
    const o = ctx.createOscillator(), g = ctx.createGain(), s = ctx.currentTime + at;
    o.type = type || 'triangle'; o.frequency.setValueAtTime(f, s); if (to) o.frequency.exponentialRampToValueAtTime(to, s + len);
    g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(vol || .16, s + .012); g.gain.exponentialRampToValueAtTime(0.0001, s + len);
    o.connect(g).connect(ctx.destination); o.start(s); o.stop(s + len + .03);
  };
  const S = {
    tap: () => note(420, 0, .07, 'triangle', .12, 560),
    lock: () => { note(330, 0, .09, 'square', .05); note(495, .07, .12, 'square', .05); },
    tick: () => note(1150, 0, .04, 'square', .03),
    right: () => [523, 659, 784, 1047].forEach((f, i) => note(f, i * .08, .22, 'triangle', .17)),
    wrong: () => { note(233, 0, .22, 'sawtooth', .07, 196); note(175, .18, .34, 'sawtooth', .07, 130); },
    round: () => [392, 392, 523, 784].forEach((f, i) => note(f, [0, .13, .26, .42][i], .24, 'square', .05)),
    buzz: () => note(185, 0, .32, 'sawtooth', .12, 165),
    ice: () => [1800, 2300, 2900].forEach((f, i) => note(f, i * .05, .25, 'sine', .07)),
    joker: () => [440, 660, 880].forEach((f, i) => note(f, i * .06, .14, 'square', .05)),
    pop: () => note(300, 0, .1, 'sine', .14, 720),
    drum: () => { for (let i = 0; i < 16; i++) note(110 + i * 3, i * .055, .06, 'square', .05); },
    win: () => { [523, 523, 523, 698, 880, 784, 880, 1047].forEach((f, i) => note(f, [0, .14, .28, .42, .62, .82, .96, 1.12][i], i > 6 ? .8 : .24, 'triangle', .17)); [262, 349, 523].forEach((f) => note(f, 1.12, .9, 'triangle', .08)); }
  };
  window.Sound = {
    play(n) { if (!on || !S[n]) return; try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state !== 'running') { ctx.resume(); if (!navigator.userActivation || !navigator.userActivation.hasBeenActive) return; } S[n](); } catch (e) { /* no audio here */ } },
    buzz(ms) { if (on) try { navigator.vibrate && navigator.userActivation && navigator.userActivation.hasBeenActive && navigator.vibrate(ms); } catch (e) { /* no motor */ } },
    get on() { return on; }, set on(v) { on = !!v; }
  };
})();
