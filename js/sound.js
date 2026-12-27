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
  // A struck bar: the tone itself plus a quiet, short overtone.
  const bar = (f, at, len, vol) => { note(f, at, len, 'sine', vol); note(f * 3.93, at, len * .3, 'sine', vol * .16); };
  const S = {
    tap: () => bar(660, 0, .07, .06),
    lock: () => { bar(392, 0, .16, .13); bar(587, .08, .24, .11); },
    tick: () => note(880, 0, .035, 'sine', .05),
    right: () => [523, 659, 784].forEach((f, i) => bar(f, i * .09, .45, .14)),
    wrong: () => { bar(247, 0, .3, .15); bar(208, .15, .5, .13); },
    round: () => [392, 523].forEach((f, i) => bar(f, i * .16, .5, .12)),
    buzz: () => { note(330, 0, .28, 'triangle', .16); note(415, 0, .28, 'triangle', .08); },
    ice: () => [1568, 1976].forEach((f, i) => note(f, i * .07, .35, 'sine', .05)),
    joker: () => [440, 587].forEach((f, i) => bar(f, i * .08, .28, .11)),
    pop: () => bar(494, 0, .14, .08),
    drum: () => { for (let i = 0; i < 5; i++) note(98, i * .19, .16, 'sine', .1 + i * .02); },
    win: () => { [392, 523, 659, 784].forEach((f, i) => bar(f, i * .15, .7, .14)); [262, 392, 523].forEach((f) => note(f, .62, 1.3, 'sine', .07)); }
  };
  window.Sound = {
    play(n) { if (!on || !S[n]) return; try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state !== 'running') { ctx.resume(); if (!navigator.userActivation || !navigator.userActivation.hasBeenActive) return; } S[n](); } catch (e) { /* no audio here */ } },
    buzz(ms) { if (on) try { navigator.vibrate && navigator.userActivation && navigator.userActivation.hasBeenActive && navigator.vibrate(ms); } catch (e) { /* no motor */ } },
    get on() { return on; }, set on(v) { on = !!v; }
  };
})();
