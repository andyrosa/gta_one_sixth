(function (rootScope) {
  'use strict';

  rootScope.AudioEngine.registerSong({
    id: 'sol-de-verano',
    title: 'Sol de Verano',
    style: 'Latin Pop / Reggaeton',
    keyLabel: 'A minor',
    synthesisSummary: 'String-score DSP kernel (Compact arrangement): sine dembow bass, syncopated triangle chords, triangle melody, reggaeton snare-rim groove',
    metrics: { engineHash: '22863c06', songHash: 'd731add7', integratedLufs: -10.6, maxMomentaryLufs: -6.8, spectrum: [51, 78, 84, 95, 100, 96, 80, 71, 68, 59, 60, 59, 55, 47, 43, 54, 55, 42, 36, 28, 18, 10, 7, 5, 5, 4, 4, 3, 1, 0, 0] },
    reverbSend: 0.24,
    delaySend: 0.22,
    instruments: {
      bass: {
        source: { type: 'osc', wave: 'sine' },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 360, freqEnd: 180 }],
        env: { attack: 0.012, holdRatio: 0.72, sustainRatio: 0.85, release: 0.04 },
        bus: 'wet',
      },
      pad: {
        source: { type: 'osc', wave: 'triangle' },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 1900, freqEnd: 855 }],
        env: { attack: 0.012, holdRatio: 0.72, sustainRatio: 0.85, release: 0.04 },
        bus: 'wet',
        pan: -0.25,
      },
      lead: {
        source: { type: 'osc', wave: 'triangle' },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 2600, freqEnd: 1170 }],
        env: { attack: 0.012, holdRatio: 0.72, sustainRatio: 0.85, release: 0.04 },
        bus: 'delay',
        pan: 0.3,
      },
      kick: {
        source: { type: 'osc', wave: 'sine', startHz: 138, endHz: 46, pitchDecay: 0.065 },
        layer: { type: 'noise', filter: { filterType: 'bandpass', freq: 2800, qFactor: 1.4 }, gain: 0.35, decay: 0.022 },
        env: { attack: 0.002, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.2,
        bus: 'dry',
      },
      snare: {
        source: { type: 'noise', gain: 0.85 },
        layer: { type: 'tone', wave: 'triangle', startHz: 185, endHz: 107, gain: 0.55, decay: 0.07, bypassChain: true },
        chain: [{ type: 'filter', filterType: 'highpass', freq: 1600 }],
        env: { attack: 0.002, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.17,
        bus: 'wet',
      },
      rim: {
        source: { type: 'osc', wave: 'triangle' },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 2600, freqEnd: 1170 }],
        env: { attack: 0.012, holdRatio: 0.72, sustainRatio: 0.85, release: 0.04 },
        defaultDurSec: 0.04,
        bus: 'delay',
        pan: -0.2,
      },
      tom: {
        source: { type: 'osc', wave: 'sine', startHz: 175, endHz: 85, pitchDecay: 0.08 },
        env: { attack: 0.003, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.18,
        bus: 'wet',
        pan: 0.25,
      },
      hat: {
        source: { type: 'metal', ratios: [263, 400, 421, 474, 587, 845], multiplier: 1, clusterGain: 1 },
        chain: [{ type: 'filter', filterType: 'bandpass', freq: 8500, qFactor: 1.1 }, { type: 'filter', filterType: 'highpass', freq: 6800 }],
        env: { attack: 0.002, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.06,
        bus: 'dry',
        pan: 0.15,
      },
    },
    score: {
      bpm: 96,
      swing: 0,
      jitterSeconds: 0,
      patterns: {
        bassMain: { inst: 'bass', vel: 0.28, notes: 'A1:3.2+6 A1:3.2+2 A1:3.2+6 A1:3.2+2 | F1:3.2+6 F1:3.2+2 F1:3.2+6 F1:3.2+2 | C2:3.2+6 C2:3.2+2 C2:3.2+6 C2:3.2+2 | G1:3.2+6 G1:3.2+2 G1:3.2+6 G1:3.2+2' },
        bassBridge: { inst: 'bass', vel: 0.28, notes: 'D2:3.2+16 | F1:3.2+16 | E1:3.2+16 | E1:3.2+16' },
        padMain: { inst: 'pad', vel: 0.075, notes: '[A3,C4,E4,A4]:1.8+3 [A3,C4,E4,A4]:1.8+3 [A3,C4,E4,A4]:1.8+2 [A3,C4,E4,A4]:1.8+3 [A3,C4,E4,A4]:1.8+3 [A3,C4,E4,A4]:1.8+2 | [F3,A3,C4,F4]:1.8+3 [F3,A3,C4,F4]:1.8+3 [F3,A3,C4,F4]:1.8+2 [F3,A3,C4,F4]:1.8+3 [F3,A3,C4,F4]:1.8+3 [F3,A3,C4,F4]:1.8+2 | [C3,G3,C4,E4]:1.8+3 [C3,G3,C4,E4]:1.8+3 [C3,G3,C4,E4]:1.8+2 [C3,G3,C4,E4]:1.8+3 [C3,G3,C4,E4]:1.8+3 [C3,G3,C4,E4]:1.8+2 | [G3,B3,D4,G4]:1.8+3 [G3,B3,D4,G4]:1.8+3 [G3,B3,D4,G4]:1.8+2 [G3,B3,D4,G4]:1.8+3 [G3,B3,D4,G4]:1.8+3 [G3,B3,D4,G4]:1.8+2' },
        padBridge: { inst: 'pad', vel: 0.075, notes: '[D3,A3,C4,F4]:1.8+3 [D3,A3,C4,F4]:1.8+3 [D3,A3,C4,F4]:1.8+2 [D3,A3,C4,F4]:1.8+3 [D3,A3,C4,F4]:1.8+3 [D3,A3,C4,F4]:1.8+2 | [F3,A3,C4,F4]:1.8+3 [F3,A3,C4,F4]:1.8+3 [F3,A3,C4,F4]:1.8+2 [F3,A3,C4,F4]:1.8+3 [F3,A3,C4,F4]:1.8+3 [F3,A3,C4,F4]:1.8+2 | [E3,G#3,B3,E4]:1.8+3 [E3,G#3,B3,E4]:1.8+3 [E3,G#3,B3,E4]:1.8+2 [E3,G#3,B3,E4]:1.8+3 [E3,G#3,B3,E4]:1.8+3 [E3,G#3,B3,E4]:1.8+2 | [E3,G#3,B3,E4]:1.8+3 [E3,G#3,B3,E4]:1.8+3 [E3,G#3,B3,E4]:1.8+2 [E3,G#3,B3,E4]:1.8+3 [E3,G#3,B3,E4]:1.8+3 [E3,G#3,B3,E4]:1.8+2' },
        leadMain: { inst: 'lead', vel: 0.15, gate: 0.92, notes: 'E5:3 G5:3 A5:4 G5:3 E5:3 | F5:3 E5:3 C5:4 E5:6 | E5:3 G5:3 C6:4 B5:3 A5:3 | G5:6 E5:4 D5:6' },
        leadFinalOct: { inst: 'lead', vel: 0.07, gate: 0.92, notes: 'E6:3 G6:3 A6:4 G6:3 E6:3 | F6:3 E6:3 C6:4 E6:6 | E6:3 G6:3 C7:4 B6:3 A6:3 | G6:6 E6:4 D6:6' },
        leadVerseA: { inst: 'lead', vel: 0.15, gate: 0.92, notes: '.16 | F5:3+6 C5:4+10 | .16 | G5:4+8 D5:6+8' },
        leadBridge: { inst: 'lead', vel: 0.15, gate: 0.92, notes: 'A5:6+8 F5:6+8 | A5:6+8 G5:6+8 | E5:6+8 G#5:6+8 | B5:6+8 E6:6+8' },
        drumsMain: {
          tracks: [
            { inst: 'kick', vel: 0.48, grid: 'x...x...x...x...' },
            { inst: 'snare', vel: 0.31, grid: '...x..x....x..x.' },
            { inst: 'rim', note: 'G#5', vel: 0.2, grid: '...x..x....x..x.' },
          ],
        },
        hats8: { inst: 'hat', vel: 0.065, accentVel: 0.095, grid: 'X.x.X.x.X.x.X.x.' },
        fillEnd: {
          tracks: [
            { inst: 'snare', vel: 0.24, durSec: 0.14, grid: '............x.x.' },
            { inst: 'tom', vel: 0.26, grid: '...............x' },
          ],
        },
      },
      sections: [
        { name: 'hookIntro', bars: 4, tracks: ['bassMain', 'padMain', 'leadMain', 'drumsMain', 'hats8', { pattern: 'fillEnd', fromBar: 3, toBar: 4 }] },
        { name: 'verseA', bars: 4, tracks: ['bassMain', 'padMain', 'leadVerseA', 'drumsMain', 'hats8', { pattern: 'fillEnd', fromBar: 3, toBar: 4 }] },
        { name: 'verseB', bars: 4, tracks: ['bassMain', 'padMain', 'leadMain', 'drumsMain', 'hats8', { pattern: 'fillEnd', fromBar: 3, toBar: 4 }] },
        { name: 'chorusA', bars: 4, tracks: ['bassMain', 'padMain', 'leadMain', 'drumsMain', 'hats8', { pattern: 'fillEnd', fromBar: 3, toBar: 4 }] },
        { name: 'bridge', bars: 4, tracks: ['bassBridge', 'padBridge', 'leadBridge', { pattern: 'drumsMain', fromBar: 2, toBar: 4 }, 'hats8', { pattern: 'fillEnd', fromBar: 3, toBar: 4 }] },
        { name: 'chorusFinal', bars: 8, tracks: ['bassMain', 'padMain', 'leadMain', 'leadFinalOct', 'drumsMain', 'hats8', { pattern: 'fillEnd', fromBar: 7, toBar: 8 }] },
      ],
    },
  });
}(typeof window !== 'undefined' ? window : globalThis));
