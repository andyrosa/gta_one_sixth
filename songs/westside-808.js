(function (rootScope) {
  'use strict';

  rootScope.AudioEngine.registerSong({
    id: 'westside-808',
    title: 'Westside 808',
    style: 'Rap / Hip-Hop',
    keyLabel: 'C minor',
    synthesisSummary: 'String-score DSP kernel: G-funk whistle glide lead, Moog bass with 808 sub, swung 16th hats, clap-snare backbeat',
    metrics: { engineHash: '22863c06', songHash: '3641a07c', integratedLufs: -11.1, maxMomentaryLufs: -5.2, spectrum: [56, 74, 80, 93, 100, 99, 93, 86, 78, 71, 72, 67, 59, 47, 51, 39, 38, 43, 25, 0, 1, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
    reverbSend: 0.22,
    delaySend: 0.20,
    instruments: {
      sub808: {
        source: { type: 'osc', wave: 'sine', pitchStartMult: 2.1, pitchDecay: 0.035 },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 190 }],
        env: { attack: 0.006, holdRatio: 0.45, sustainRatio: 0.85, release: 0.04 },
        bus: 'dry',
      },
      moogBass: {
        source: { type: 'osc', wave: 'sawtooth', mainMix: 0.55, bodyWave: 'sine', bodyMix: 0.65, bodyRatio: 1.0 },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 1100, freqEnd: 260, qFactor: 2.6 }],
        env: { attack: 0.006, holdRatio: 0.65, sustainRatio: 0.85, release: 0.04 },
        bus: 'dry',
      },
      rhodes: {
        source: { type: 'fm', modRatio: 1, modIndexPeak: 1.6, modDecay: 0.4 },
        env: { attack: 0.008, holdRatio: 0.7, sustainRatio: 0.85, release: 0.08 },
        bus: 'wet',
        pan: -0.18,
      },
      whistle: {
        source: { type: 'osc', wave: 'triangle' },
        vib: { rate: 5.5, startDepth: 0.5, depthRatio: 0.006, ramp: 0.14 },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 2000 }],
        env: { attack: 0.035, holdRatio: 0.72, sustainRatio: 0.85, release: 0.08 },
        bus: 'delay',
        pan: 0.2,
      },
      kick: {
        source: { type: 'osc', wave: 'sine', startHz: 140, endHz: 46, pitchDecay: 0.06 },
        env: { attack: 0.003, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.20,
        bus: 'dry',
      },
      snare: {
        source: { type: 'noise', gain: 0.85 },
        layer: { type: 'tone', wave: 'triangle', startHz: 200, endHz: 120, gain: 0.5, decay: 0.07, bypassChain: true },
        chain: [{ type: 'filter', filterType: 'highpass', freq: 1900 }],
        env: { attack: 0.002, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.14,
        bus: 'wet',
      },
      clap: {
        source: { type: 'noise' },
        chain: [{ type: 'filter', filterType: 'bandpass', freq: 1700, qFactor: 1.2 }],
        env: { attack: 0.004, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.14,
        bus: 'wet',
        pan: -0.1,
      },
      rim: {
        source: { type: 'osc', wave: 'triangle', startHz: 960, endHz: 450, pitchDecay: 0.025 },
        env: { attack: 0.001, holdRatio: 0, release: 0.008 },
        defaultDurSec: 0.04,
        bus: 'wet',
        pan: -0.2,
      },
      hat: {
        source: { type: 'metal', ratios: [263, 400, 421, 474, 587, 845], multiplier: 1, clusterGain: 1 },
        chain: [{ type: 'filter', filterType: 'bandpass', freq: 8500, qFactor: 1.1 }, { type: 'filter', filterType: 'highpass', freq: 6800 }],
        env: { attack: 0.002, holdRatio: 0, release: 0.006 },
        defaultDurSec: 0.03,
        bus: 'dry',
        pan: 0.18,
      },
    },
    score: {
      bpm: 94,
      swing: 0.14,
      jitterSeconds: 0.006,
      patterns: {
        bassMain: {
          tracks: [
            { inst: 'sub808', vel: 0.30, notes: 'C2:6+16 | G#1:6+16 | F1:6+16 | G1:6+16' },
            {
              inst: 'moogBass',
              vel: 0.20,
              gate: 0.92,
              notes:
                'C2:3 C2:1+3 C3:1 Bb2:2+3 G2:2 C2:2 Eb2:2 | ' +
                'G#1:3 G#1:1+3 G#2:1 F#2:2+3 D#2:2 G#1:2 B1:2 | ' +
                'F1:3 F1:1+3 F2:1 Eb2:2+3 C2:2 F1:2 G#1:2 | ' +
                'G1:3 G1:1+3 G2:1 F2:2+3 D2:2 G1:2 Bb1:2',
            },
          ],
        },
        bassBridgeSparse: {
          tracks: [
            { inst: 'sub808', vel: 0.30, notes: 'D#2:6+16 | G#1:6+16 | D2:6+16 | G1:6+16' },
            { inst: 'moogBass', vel: 0.20, notes: 'D#2:2.7+16 | G#1:2.7+16 | D2:2.7+16 | G1:2.7+16' },
          ],
        },
        bassBridgeFull: {
          tracks: [
            { inst: 'sub808', vel: 0.30, notes: 'D#2:6+16 | G#1:6+16 | D2:6+16 | G1:6+16' },
            {
              inst: 'moogBass',
              vel: 0.20,
              gate: 0.92,
              notes:
                'D#2:3 D#2:1+3 D#3:1 C#3:2+3 Bb2:2 D#2:2 F#2:2 | ' +
                'G#1:3 G#1:1+3 G#2:1 F#2:2+3 D#2:2 G#1:2 B1:2 | ' +
                'D2:3 D2:1+3 D3:1 C3:2+3 A2:2 D2:2 F2:2 | ' +
                'G1:3 G1:1+3 G2:1 F2:2+3 D2:2 G1:2 Bb1:2',
            },
          ],
        },
        rhodesFull: {
          inst: 'rhodes',
          strum: 0.01,
          vel: 0.09,
          notes:
            '[D#3,G3,Bb3,D4]:6+10 [D#3,G3,Bb3,D4]:4+6 | [D#3,G3,G#3,C4]:6+10 [D#3,G3,G#3,C4]:4+6 | ' +
            '[D#3,G3,G#3,C4]:6+10 [D#3,G3,G#3,C4]:4+6 | [F3,B3,D4,Bb4]:6+10 [F3,B3,D4,Bb4]:4+6',
        },
        rhodesVerse: {
          inst: 'rhodes',
          strum: 0.01,
          vel: 0.09,
          notes: '[D#3,G3,Bb3,D4]:6+16 | [D#3,G3,G#3,C4]:6+16 | [D#3,G3,G#3,C4]:6+16 | [F3,B3,D4,Bb4]:6+16',
        },
        rhodesBridge: {
          inst: 'rhodes',
          strum: 0.01,
          vel: 0.09,
          notes:
            '[D3,G3,Bb3,D4]:6+10 [D3,G3,Bb3,D4]:4+6 | [D#3,G3,G#3,C4]:6+10 [D#3,G3,G#3,C4]:4+6 | ' +
            '[D3,F3,G#3,C4]:6+10 [D3,F3,G#3,C4]:4+6 | [F3,B3,D4,Bb4]:6+10 [F3,B3,D4,Bb4]:4+6',
        },
        glideMain: {
          inst: 'whistle',
          vel: 0.055,
          notes:
            'G5>C6~0.12:6+8 D6>C6~0.08:4 Bb5>G5~0.1:4 | ' +
            'G#5>C6~0.14:8 Bb5>G#5~0.08:8 | ' +
            'F5>G#5~0.12:6+8 C6>Bb5~0.1:4 G#5>F5~0.1:4 | ' +
            'G5>B5~0.14:8 D6>B5~0.1:8',
        },
        glideVerse: { inst: 'whistle', vel: 0.055, notes: '.16 | G#5>C6~0.14:8+16 | .16 | G5>B5~0.14:8+16' },
        glideBridge: { inst: 'whistle', vel: 0.055, notes: 'Bb5>D6~0.14:12+16 | G#5>C6~0.14:12+16 | G#5>F5~0.12:12+16 | B5>D6~0.14:12+16' },
        hats16: { inst: 'hat', vel: 0.07, softVel: 0.05, ghostVel: 0.03, grid: 'xgogxgogxgogxgog' },
        drumsVerse: {
          tracks: [
            { inst: 'kick', vel: 0.42, grid: 'x......x..x.....' },
            { inst: 'snare', vel: 0.22, grid: '....x.......x...' },
            { inst: 'clap', vel: 0.16, grid: '....x.......x...' },
          ],
        },
        chorusKickAdd: { inst: 'kick', vel: 0.42, grid: '.............x..' },
        rapFill: {
          tracks: [
            { inst: 'snare', vel: 0.24, grid: '............xx..' },
            { inst: 'rim', vel: 0.15, grid: '..............xx' },
          ],
        },
      },
      sections: [
        { name: 'hookIntro', bars: 4, tracks: ['bassMain', 'rhodesFull', 'drumsVerse', 'chorusKickAdd', 'hats16', 'glideMain', { pattern: 'rapFill', fromBar: 3, toBar: 4 }] },
        { name: 'verseA', bars: 4, tracks: ['bassMain', 'rhodesVerse', 'drumsVerse', 'hats16', 'glideVerse', { pattern: 'rapFill', fromBar: 3, toBar: 4 }] },
        { name: 'verseB', bars: 4, tracks: ['bassMain', 'rhodesFull', 'drumsVerse', 'hats16', 'glideVerse', { pattern: 'rapFill', fromBar: 3, toBar: 4 }] },
        { name: 'chorusA', bars: 4, tracks: ['bassMain', 'rhodesFull', 'drumsVerse', 'chorusKickAdd', 'hats16', 'glideMain', { pattern: 'rapFill', fromBar: 3, toBar: 4 }] },
        { name: 'bridge', bars: 4, tracks: [{ pattern: 'bassBridgeSparse', fromBar: 0, toBar: 2 }, { pattern: 'bassBridgeFull', fromBar: 2, toBar: 4 }, 'rhodesBridge', { pattern: 'drumsVerse', fromBar: 2, toBar: 4 }, 'hats16', 'glideBridge', { pattern: 'rapFill', fromBar: 3, toBar: 4 }] },
        { name: 'chorusFinal', bars: 4, tracks: ['bassMain', 'rhodesFull', 'drumsVerse', 'chorusKickAdd', 'hats16', 'glideMain', { pattern: 'rapFill', fromBar: 3, toBar: 4 }] },
      ],
    },
  });
}(typeof window !== 'undefined' ? window : globalThis));
