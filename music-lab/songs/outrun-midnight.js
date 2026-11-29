(function (rootScope) {
  'use strict';

  const PULSE25 = [0, 0.45, 0.318, 0.15, 0, -0.09, -0.106, -0.064, 0, 0.05, 0.064, 0.041];
  const PAD_MAIN = '[A3,C4,E4,B4]:15.5+16 | [F3,A3,C4,E4]:15.5+16 | [G3,C4,E4,G4]:15.5+16 | [G3,B3,D4,G4]:15.5+16';
  const PAD_BRIDGE = '[D3,A3,D4,F4]:15.5+16 | [F3,A3,C4,F4]:15.5+16 | [E3,G#3,B3,E4]:15.5+16 | [E3,G#3,B3,D4]:15.5+16';
  const LEAD_MAIN = 'E5:4 G5:4 C6:4 B5:4 | A5:4 G5:4 E5:6 D5:2 | E5:4 G5:4 B5:4 C6:4 | D6:6 B5:2 G5:8';

  rootScope.AudioEngine.registerSong({
    id: 'outrun-midnight',
    title: 'Outrun Midnight',
    style: '80s Synthwave',
    keyLabel: 'A minor',
    synthesisSummary: 'String-score DSP kernel: 16th-note octave bass, pulse arpeggiator, supersaw pads and lead, big reverb snare with clap',
    reverbSend: 0.36,
    delaySend: 0.24,
    instruments: {
      pad: {
        source: { type: 'osc', wave: 'sawtooth', detuneCents: [-12, 0, 12] },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 1800, qFactor: 1.2 }],
        env: { attack: 0.12, holdRatio: 0.72, sustainRatio: 0.85, release: 0.08 },
        bus: 'wet',
        pan: -0.18,
      },
      bass: {
        source: { type: 'osc', wave: 'sawtooth', mainMix: 0.55, bodyWave: 'sine', bodyMix: 0.65, bodyRatio: 1.0 },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 950, freqEnd: 240, qFactor: 2.0 }],
        env: { attack: 0.006, holdRatio: 0.65, sustainRatio: 0.85, release: 0.04 },
        bus: 'dry',
      },
      arp: {
        source: { type: 'periodic', harmonics: PULSE25 },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 3600 }],
        env: { attack: 0.003, holdRatio: 0.6, sustainRatio: 0.8, release: 0.03 },
        bus: 'delay',
        pan: 0.32,
      },
      lead: {
        source: { type: 'osc', wave: 'sawtooth', detuneCents: [-7, 0, 7] },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 3400, qFactor: 1.4 }],
        env: { attack: 0.02, holdRatio: 0.72, sustainRatio: 0.85, release: 0.06 },
        bus: 'delay',
        pan: -0.1,
      },
      bell: {
        source: { type: 'fm', modRatio: 2, modIndexPeak: 1.4, modDecay: 0.25 },
        env: { attack: 0.015, holdRatio: 0.65, sustainRatio: 0.8, release: 0.06 },
        bus: 'wet',
        pan: 0.22,
      },
      kick: {
        source: { type: 'osc', wave: 'sine', startHz: 150, endHz: 44, pitchDecay: 0.07 },
        env: { attack: 0.003, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.24,
        bus: 'dry',
      },
      snare: {
        source: { type: 'noise', gain: 0.85 },
        layer: { type: 'tone', wave: 'triangle', startHz: 180, endHz: 110, gain: 0.5, decay: 0.09, bypassChain: true },
        chain: [{ type: 'filter', filterType: 'highpass', freq: 1300 }],
        env: { attack: 0.002, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.3,
        bus: 'wet',
      },
      clap: {
        source: { type: 'noise' },
        chain: [{ type: 'filter', filterType: 'bandpass', freq: 1650, qFactor: 1.2 }],
        env: { attack: 0.004, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.16,
        bus: 'wet',
      },
      hat: {
        source: { type: 'metal', ratios: [263, 400, 421, 474, 587, 845], multiplier: 1, clusterGain: 1 },
        chain: [{ type: 'filter', filterType: 'bandpass', freq: 8500, qFactor: 1.1 }, { type: 'filter', filterType: 'highpass', freq: 6800 }],
        env: { attack: 0.002, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.05,
        bus: 'dry',
        pan: 0.18,
      },
      tom: {
        source: { type: 'osc', wave: 'sine', startHz: 180, endHz: 95, pitchDecay: 0.12 },
        env: { attack: 0.003, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.17,
        bus: 'wet',
      },
      crash: {
        source: { type: 'noise', loop: true },
        chain: [{ type: 'filter', filterType: 'highpass', freq: 4500 }],
        env: { attack: 0.004, holdRatio: 0, release: 0.02 },
        defaultDurSec: 1.35,
        bus: 'wet',
        pan: 0.3,
      },
    },
    score: {
      bpm: 118,
      swing: 0,
      jitterSeconds: 0.003,
      patterns: {
        padMain: { inst: 'pad', vel: 0.05, notes: PAD_MAIN },
        padSoft: { inst: 'pad', vel: 0.035, notes: PAD_MAIN },
        padFinal: { inst: 'pad', vel: 0.06, notes: PAD_MAIN },
        padBridge: { inst: 'pad', vel: 0.05, notes: PAD_BRIDGE },
        bass16: {
          inst: 'bass',
          vel: 0.18,
          gate: 0.85,
          notes:
            'A1 A1 A2 A1 A1 A1 A2 A1 A1 A1 A2 A1 A1 A1 A2 A1 | ' +
            'F1 F1 F2 F1 F1 F1 F2 F1 F1 F1 F2 F1 F1 F1 F2 F1 | ' +
            'C2 C2 C3 C2 C2 C2 C3 C2 C2 C2 C3 C2 C2 C2 C3 C2 | ' +
            'G1 G1 G2 G1 G1 G1 G2 G1 G1 G1 G2 G1 G1 G1 G2 G1',
        },
        bass8: {
          inst: 'bass',
          vel: 0.18,
          notes:
            'A1:0.85+2 A2:0.85+2 A1:0.85+2 A2:0.85+2 A1:0.85+2 A2:0.85+2 A1:0.85+2 A2:0.85+2 | ' +
            'F1:0.85+2 F2:0.85+2 F1:0.85+2 F2:0.85+2 F1:0.85+2 F2:0.85+2 F1:0.85+2 F2:0.85+2 | ' +
            'C2:0.85+2 C3:0.85+2 C2:0.85+2 C3:0.85+2 C2:0.85+2 C3:0.85+2 C2:0.85+2 C3:0.85+2 | ' +
            'G1:0.85+2 G2:0.85+2 G1:0.85+2 G2:0.85+2 G1:0.85+2 G2:0.85+2 G1:0.85+2 G2:0.85+2',
        },
        bassBridge8: {
          inst: 'bass',
          vel: 0.18,
          notes:
            'D2:0.85+2 D3:0.85+2 D2:0.85+2 D3:0.85+2 D2:0.85+2 D3:0.85+2 D2:0.85+2 D3:0.85+2 | ' +
            'F1:0.85+2 F2:0.85+2 F1:0.85+2 F2:0.85+2 F1:0.85+2 F2:0.85+2 F1:0.85+2 F2:0.85+2 | ' +
            'E1:0.85+2 E2:0.85+2 E1:0.85+2 E2:0.85+2 E1:0.85+2 E2:0.85+2 E1:0.85+2 E2:0.85+2 | ' +
            'E1:0.85+2 E2:0.85+2 E1:0.85+2 E2:0.85+2 E1:0.85+2 E2:0.85+2 E1:0.85+2 E2:0.85+2',
        },
        bassBridge16: {
          inst: 'bass',
          vel: 0.18,
          gate: 0.85,
          notes:
            'D2 D2 D3 D2 D2 D2 D3 D2 D2 D2 D3 D2 D2 D2 D3 D2 | ' +
            'F1 F1 F2 F1 F1 F1 F2 F1 F1 F1 F2 F1 F1 F1 F2 F1 | ' +
            'E1 E1 E2 E1 E1 E1 E2 E1 E1 E1 E2 E1 E1 E1 E2 E1 | ' +
            'E1 E1 E2 E1 E1 E1 E2 E1 E1 E1 E2 E1 E1 E1 E2 E1',
        },
        arpMain: {
          inst: 'arp',
          vel: 0.042,
          gate: 0.8,
          notes:
            'A4 C5 E5 B5 E5 C5 E5 B5 A4 C5 E5 B5 E5 C5 E5 B5 | ' +
            'F4 A4 C5 E5 C5 A4 C5 E5 F4 A4 C5 E5 C5 A4 C5 E5 | ' +
            'G4 C5 E5 G5 E5 C5 E5 G5 G4 C5 E5 G5 E5 C5 E5 G5 | ' +
            'G4 B4 D5 G5 D5 B4 D5 G5 G4 B4 D5 G5 D5 B4 D5 G5',
        },
        arpBridge: {
          inst: 'arp',
          vel: 0.042,
          gate: 0.8,
          notes:
            'D4 A4 D5 F5 D5 A4 D5 F5 D4 A4 D5 F5 D5 A4 D5 F5 | ' +
            'F4 A4 C5 F5 C5 A4 C5 F5 F4 A4 C5 F5 C5 A4 C5 F5 | ' +
            'E4 G#4 B4 E5 B4 G#4 B4 E5 E4 G#4 B4 E5 B4 G#4 B4 E5 | ' +
            'E4 G#4 B4 D5 B4 G#4 B4 D5 E4 G#4 B4 D5 B4 G#4 B4 D5',
        },
        leadMain: { inst: 'lead', vel: 0.11, gate: 0.94, notes: LEAD_MAIN },
        leadVerse: { inst: 'lead', vel: 0.11, gate: 0.94, notes: '.16 | E5:3 .1 G5:3 .1 D5:6 .2 | .16 | G5:3 .1 A5:3 .1 G5:6 .2' },
        leadBridge: { inst: 'lead', vel: 0.11, gate: 0.94, notes: 'A5:6 .2 G5:6 .2 | A5:6 .2 C6:6 .2 | G#5:6 .2 B5:6 .2 | D6:6 .2 E6:6 .2' },
        bellFinal: { inst: 'bell', vel: 0.045, gate: 0.94, notes: 'E6:4 G6:4 C7:4 B6:4 | A6:4 G6:4 E6:6 D6:2 | E6:4 G6:4 B6:4 C7:4 | D7:6 B6:2 G6:8' },
        drumsVerse: {
          tracks: [
            { inst: 'kick', vel: 0.44, grid: 'x.......x.x.....' },
            { inst: 'snare', vel: 0.27, grid: '....x.......x...' },
            { inst: 'clap', vel: 0.12, grid: '....x.......x...' },
            { inst: 'hat', vel: 0.07, grid: '..x...x...x...x.' },
          ],
        },
        drumsChorus: {
          tracks: [
            { inst: 'kick', vel: 0.44, grid: 'x...x...x...x...' },
            { inst: 'snare', vel: 0.27, grid: '....x.......x...' },
            { inst: 'clap', vel: 0.12, grid: '....x.......x...' },
            { inst: 'hat', vel: 0.07, ghostVel: 0.03, ghostDurSec: 0.03, grid: '.gxg.gxg.gxg.gxg' },
          ],
        },
        hatsOnly: { inst: 'hat', vel: 0.07, grid: '..x...x...x...x.' },
        rockFill: {
          tracks: [
            { inst: 'tom', vel: 0.30, pan: -0.35, grid: '............x...' },
            { inst: 'tom', vel: 0.30, pan: 0, grid: '.............x..' },
            { inst: 'tom', vel: 0.26, pan: 0.35, grid: '..............x.' },
            { inst: 'snare', vel: 0.31, durSec: 0.18, softVel: 0.25, softDurSec: 0.14, grid: '..............ox' },
          ],
        },
        crashHit: { inst: 'crash', vel: 0.09, grid: 'x...............' },
      },
      sections: [
        { name: 'hookIntro', bars: 4, tracks: ['padMain', 'bass16', 'arpMain', 'drumsChorus', 'leadMain', { pattern: 'crashHit', fromBar: 0, toBar: 1 }, { pattern: 'rockFill', fromBar: 3, toBar: 4 }] },
        { name: 'verseA', bars: 4, tracks: ['padSoft', 'bass8', 'drumsVerse', 'leadVerse', { pattern: 'rockFill', fromBar: 3, toBar: 4 }] },
        { name: 'verseB', bars: 4, tracks: ['padMain', 'bass16', 'arpMain', 'drumsVerse', 'leadVerse', { pattern: 'rockFill', fromBar: 3, toBar: 4 }] },
        { name: 'chorusA', bars: 8, tracks: ['padMain', 'bass16', 'arpMain', 'drumsChorus', 'leadMain', { pattern: 'crashHit', fromBar: 0, toBar: 1 }, { pattern: 'rockFill', fromBar: 7, toBar: 8 }] },
        { name: 'bridge', bars: 4, tracks: ['padBridge', { pattern: 'bassBridge8', fromBar: 0, toBar: 2 }, { pattern: 'bassBridge16', fromBar: 2, toBar: 4 }, { pattern: 'arpBridge', fromBar: 2, toBar: 4 }, { pattern: 'hatsOnly', fromBar: 0, toBar: 2 }, { pattern: 'drumsVerse', fromBar: 2, toBar: 4 }, 'leadBridge', { pattern: 'rockFill', fromBar: 3, toBar: 4 }] },
        { name: 'chorusFinal', bars: 8, tracks: ['padFinal', 'bass16', 'arpMain', 'drumsChorus', 'leadMain', 'bellFinal', { pattern: 'crashHit', fromBar: 0, toBar: 1 }, { pattern: 'rockFill', fromBar: 7, toBar: 8 }] },
      ],
    },
  });
}(typeof window !== 'undefined' ? window : globalThis));
