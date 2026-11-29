(function (rootScope) {
  'use strict';

  rootScope.AudioEngine.registerSong({
    id: 'velvet-groove',
    title: 'Velvet Groove',
    style: '70s Funk',
    keyLabel: 'E Dorian',
    synthesisSummary: 'String-score DSP kernel (Compact arrangement): analog sawtooth/sub bass, square funk stabs, sawtooth brass hits, tight 16th hats',
    metrics: { engineHash: '22863c06', songHash: 'ab4bf160', integratedLufs: -11.0, maxMomentaryLufs: -8.8, spectrum: [63, 81, 86, 92, 98, 100, 99, 95, 85, 71, 69, 70, 69, 68, 59, 49, 48, 45, 46, 39, 33, 27, 16, 12, 9, 9, 11, 10, 10, 9, 8] },
    reverbSend: 0.16,
    delaySend: 0.12,
    instruments: {
      bass: {
        source: { type: 'osc', wave: 'sawtooth', mainMix: 0.55, bodyWave: 'sine', bodyMix: 0.65, bodyRatio: 1.0 },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 1400, freqEnd: 448, qFactor: 1.0 }],
        env: { attack: 0.008, holdRatio: 0.7, sustainRatio: 0.86, release: 0.01 },
        bus: 'dry',
      },
      pad: {
        source: { type: 'osc', wave: 'square' },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 2600, freqEnd: 1170 }],
        env: { attack: 0.012, holdRatio: 0.72, sustainRatio: 0.85, release: 0.04 },
        bus: 'wet',
        pan: -0.25,
      },
      brass: {
        source: { type: 'osc', wave: 'sawtooth' },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 3000, freqEnd: 1350 }],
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
      bpm: 108,
      swing: 0.06,
      jitterSeconds: 0,
      patterns: {
        bassMain: { inst: 'bass', vel: 0.26, notes: 'E1:2+3 E1:1+3 B1 E2:2+3 D2:2+3 B1 A1:2 | A1:2+3 A1:1+3 E2 A2:2+3 G2:2+3 E2 D2:2' },
        bassBridgeSparse: { inst: 'bass', vel: 0.26, notes: 'C2:2+16 | B1:2+16' },
        bassBridgeFull: { inst: 'bass', vel: 0.26, notes: 'C2:2+4 C2:2+4 E2:2+4 D#2:2+4 | B1:2+4 B1:2+4 D#2:2+4 F#2:2+4' },
        padMain: { inst: 'pad', vel: 0.075, notes: '.2 [E3,B3,D4,F#4,G4]:1.8+4 [E3,B3,D4,F#4,G4]:1.8+5 [E3,B3,D4,F#4,G4]:1.8+3 [E3,B3,D4,F#4,G4]:1.8+2 | .2 [A3,C#4,E4,G4,B4]:1.8+4 [A3,C#4,E4,G4,B4]:1.8+5 [A3,C#4,E4,G4,B4]:1.8+3 [A3,C#4,E4,G4,B4]:1.8+2' },
        padVerseA: { inst: 'pad', vel: 0.075, notes: '.2 [E3,B3,D4,F#4,G4]:1.8+9 [E3,B3,D4,F#4,G4]:1.8+5 | .2 [A3,C#4,E4,G4,B4]:1.8+9 [A3,C#4,E4,G4,B4]:1.8+5' },
        padBridge: { inst: 'pad', vel: 0.075, notes: '.2 [C3,G3,B3,D4,E4]:1.8+4 [C3,G3,B3,D4,E4]:1.8+5 [C3,G3,B3,D4,E4]:1.8+3 [C3,G3,B3,D4,E4]:1.8+2 | .2 [B2,F#3,A3,D#4,F#4]:1.8+4 [B2,F#3,A3,D#4,F#4]:1.8+5 [B2,F#3,A3,D#4,F#4]:1.8+3 [B2,F#3,A3,D#4,F#4]:1.8+2' },
        leadMain: { inst: 'brass', vel: 0.09, gate: 0.92, notes: '[E4,G4,B4]:3+11 [G4,B4,D5]:2+5 | [A4,C#5,E5]:3+10 [G4,B4,D5]:2+6' },
        leadFinal: { inst: 'brass', vel: 0.09, gate: 0.92, notes: '[E4,G4,B5]:3+11 [G4,B4,D6]:2+5 | [A4,C#5,E6]:3+10 [G4,B4,D6]:2+6' },
        leadVerseA: { inst: 'brass', vel: 0.09, gate: 0.92, notes: '.11 [G4,B4,D5]:2+5 | .10 [E4,G4,B4]:2+6' },
        leadBridge: { inst: 'brass', vel: 0.09, gate: 0.92, notes: '[E4,G4,B4]:4+16 | [F#4,B4,D#5]:4+16' },
        drumsMain: {
          tracks: [
            { inst: 'kick', vel: 0.48, grid: 'x.....x...x.....' },
            { inst: 'snare', vel: 0.31, ghostVel: 0.11, ghostDurSec: 0.12, grid: '....x..g....x..g' },
          ],
        },
        hats16: { inst: 'hat', vel: 0.065, accentVel: 0.095, softVel: 0.11, softDurSec: 0.16, grid: 'XxxxXxxxXxxxXxox' },
        fillEnd: {
          tracks: [
            { inst: 'snare', vel: 0.24, durSec: 0.14, grid: '............x.x.' },
            { inst: 'tom', vel: 0.26, grid: '...............x' },
          ],
        },
      },
      sections: [
        { name: 'hookIntro', bars: 4, tracks: ['bassMain', 'padMain', 'leadMain', 'drumsMain', 'hats16', { pattern: 'fillEnd', fromBar: 3, toBar: 4 }] },
        { name: 'verseA', bars: 4, tracks: ['bassMain', 'padVerseA', 'leadVerseA', 'drumsMain', 'hats16', { pattern: 'fillEnd', fromBar: 3, toBar: 4 }] },
        { name: 'verseB', bars: 4, tracks: ['bassMain', 'padMain', 'leadMain', 'drumsMain', 'hats16', { pattern: 'fillEnd', fromBar: 3, toBar: 4 }] },
        { name: 'chorusA', bars: 8, tracks: ['bassMain', 'padMain', 'leadMain', 'drumsMain', 'hats16', { pattern: 'fillEnd', fromBar: 7, toBar: 8 }] },
        { name: 'bridge', bars: 4, tracks: [{ pattern: 'bassBridgeSparse', fromBar: 0, toBar: 2 }, { pattern: 'bassBridgeFull', fromBar: 2, toBar: 4 }, 'padBridge', 'leadBridge', { pattern: 'drumsMain', fromBar: 2, toBar: 4 }, 'hats16', { pattern: 'fillEnd', fromBar: 3, toBar: 4 }] },
        { name: 'chorusFinal', bars: 8, tracks: ['bassMain', 'padMain', 'leadFinal', 'drumsMain', 'hats16', { pattern: 'fillEnd', fromBar: 7, toBar: 8 }] },
      ],
    },
  });
}(typeof window !== 'undefined' ? window : globalThis));
