(function (rootScope) {
  'use strict';

  const E5 = '[E3,B3,E4]';
  const B5 = '[B2,F#3,B3]';
  const CS5 = '[C#3,G#3,C#4]';
  const A5 = '[A2,E3,A3]';

  rootScope.AudioEngine.registerSong({
    id: 'highway-anthems',
    title: 'Highway Anthems',
    style: 'Pop-Rock / Classic Rock',
    keyLabel: 'E major',
    synthesisSummary: 'String-score DSP kernel: palm-muted verse chugs, ringing I-V-vi-IV chorus chords, 8th-note bass, rock kit with crash',
    reverbSend: 0.22,
    delaySend: 0.08,
    instruments: {
      bass: {
        source: { type: 'osc', wave: 'sawtooth', mainMix: 0.55, bodyWave: 'sine', bodyMix: 0.65, bodyRatio: 1.0 },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 760, freqEnd: 230, qFactor: 1.2 }],
        env: { attack: 0.006, holdRatio: 0.68, sustainRatio: 0.85, release: 0.04 },
        bus: 'dry',
      },
      rhythmMuted: {
        source: { type: 'karplus', brightness: 0.50 },
        chain: [
          { type: 'shaper', drive: 6.5, curve: 'overdrive' },
          { type: 'filter', filterType: 'lowpass', freq: 2400, qFactor: 0.8 },
          { type: 'filter', filterType: 'peaking', freq: 1150, qFactor: 1.2, gainDb: 3.5 },
        ],
        busGain: 0.28,
        env: { attack: 0.004, holdRatio: 0.65, sustainRatio: 0.85, release: 0.06 },
        bus: 'wet',
        pan: -0.3,
      },
      rhythmOpen: {
        source: { type: 'karplus', brightness: 0.70 },
        chain: [
          { type: 'shaper', drive: 8.5, curve: 'overdrive' },
          { type: 'filter', filterType: 'lowpass', freq: 2600, qFactor: 0.8 },
          { type: 'filter', filterType: 'peaking', freq: 1150, qFactor: 1.2, gainDb: 3.5 },
        ],
        busGain: 0.30,
        env: { attack: 0.005, holdRatio: 0.72, sustainRatio: 0.9, release: 0.12 },
        bus: 'wet',
        pan: -0.25,
      },
      lead: {
        source: { type: 'karplus', brightness: 0.78 },
        chain: [
          { type: 'shaper', drive: 8.0, curve: 'overdrive' },
          { type: 'filter', filterType: 'lowpass', freq: 2700, qFactor: 0.8 },
          { type: 'filter', filterType: 'peaking', freq: 1180, qFactor: 1.2, gainDb: 4.0 },
        ],
        busGain: 0.28,
        env: { attack: 0.005, holdRatio: 0.72, sustainRatio: 0.9, release: 0.12 },
        bus: 'delay',
        pan: 0.26,
      },
      kick: {
        source: { type: 'osc', wave: 'sine', startHz: 140, endHz: 48, pitchDecay: 0.06 },
        env: { attack: 0.003, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.18,
        bus: 'dry',
      },
      snare: {
        source: { type: 'noise', gain: 0.85 },
        layer: { type: 'tone', wave: 'triangle', startHz: 190, endHz: 115, gain: 0.5, decay: 0.08, bypassChain: true },
        chain: [{ type: 'filter', filterType: 'highpass', freq: 1650 }],
        env: { attack: 0.002, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.18,
        bus: 'wet',
      },
      hat: {
        source: { type: 'metal', ratios: [263, 400, 421, 474, 587, 845], multiplier: 1, clusterGain: 1 },
        chain: [{ type: 'filter', filterType: 'bandpass', freq: 8500, qFactor: 1.1 }, { type: 'filter', filterType: 'highpass', freq: 6800 }],
        env: { attack: 0.002, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.04,
        bus: 'dry',
        pan: 0.25,
      },
      tom: {
        source: { type: 'osc', wave: 'sine', startHz: 175, endHz: 88, pitchDecay: 0.12 },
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
      bpm: 128,
      swing: 0,
      jitterSeconds: 0.004,
      patterns: {
        bassChorus: {
          inst: 'bass',
          vel: 0.23,
          notes:
            'E2:1.6+2 E2:1.6+2 E2:1.6+2 E2:1.6+2 E2:1.6+2 E2:1.6+2 E2:1.6+2 E2:1.6+2 | ' +
            'B1:1.6+2 B1:1.6+2 B1:1.6+2 B1:1.6+2 B1:1.6+2 B1:1.6+2 B1:1.6+2 B1:1.6+2 | ' +
            'C#2:1.6+2 C#2:1.6+2 C#2:1.6+2 C#2:1.6+2 C#2:1.6+2 C#2:1.6+2 C#2:1.6+2 C#2:1.6+2 | ' +
            'A1:1.6+2 A1:1.6+2 A1:1.6+2 A1:1.6+2 A1:1.6+2 A1:1.6+2 A1:1.6+2 A1:1.6+2',
        },
        bassVerse: {
          inst: 'bass',
          vel: 0.23,
          notes:
            'E2:1.6+2 E2:1.6+2 E2:1.6+2 E2:1.6+2 E2:1.6+2 E2:1.6+2 E2:1.6+2 E2:1.6+2 | ' +
            'A1:1.6+2 A1:1.6+2 A1:1.6+2 A1:1.6+2 A1:1.6+2 A1:1.6+2 A1:1.6+2 A1:1.6+2 | ' +
            'E2:1.6+2 E2:1.6+2 E2:1.6+2 E2:1.6+2 E2:1.6+2 E2:1.6+2 E2:1.6+2 E2:1.6+2 | ' +
            'B1:1.6+2 B1:1.6+2 B1:1.6+2 B1:1.6+2 B1:1.6+2 B1:1.6+2 B1:1.6+2 B1:1.6+2',
        },
        bassBridgeWhole: { inst: 'bass', vel: 0.23, notes: 'C#2:14+16 | A1:14+16 | B1:14+16 | B1:14+16' },
        bassBridge8: {
          inst: 'bass',
          vel: 0.23,
          notes:
            'C#2:1.6+2 C#2:1.6+2 C#2:1.6+2 C#2:1.6+2 C#2:1.6+2 C#2:1.6+2 C#2:1.6+2 C#2:1.6+2 | ' +
            'A1:1.6+2 A1:1.6+2 A1:1.6+2 A1:1.6+2 A1:1.6+2 A1:1.6+2 A1:1.6+2 A1:1.6+2 | ' +
            'B1:1.6+2 B1:1.6+2 B1:1.6+2 B1:1.6+2 B1:1.6+2 B1:1.6+2 B1:1.6+2 B1:1.6+2 | ' +
            'B1:1.6+2 B1:1.6+2 B1:1.6+2 B1:1.6+2 B1:1.6+2 B1:1.6+2 B1:1.6+2 B1:1.6+2',
        },
        gtrVerse: {
          inst: 'rhythmMuted',
          vel: 0.14,
          notes: [
            [E5, E5, E5, E5, E5, E5, E5, E5].map(function (ch) { return ch + ':0.55+2'; }).join(' '),
            [A5, A5, A5, A5, A5, A5, A5, A5].map(function (ch) { return ch + ':0.55+2'; }).join(' '),
            [E5, E5, E5, E5, E5, E5, E5, E5].map(function (ch) { return ch + ':0.55+2'; }).join(' '),
            [B5, B5, B5, B5, B5, B5, B5, B5].map(function (ch) { return ch + ':0.55+2'; }).join(' '),
          ].join(' | '),
        },
        gtrChorus: {
          inst: 'rhythmOpen',
          strum: 0.008,
          vel: 0.16,
          notes:
            E5 + ':6.6+6 ' + E5 + ':1.9+2 ' + E5 + ':5.7+6 ' + E5 + ':1.9+2 | ' +
            B5 + ':6.6+6 ' + B5 + ':1.9+2 ' + B5 + ':5.7+6 ' + B5 + ':1.9+2 | ' +
            CS5 + ':6.6+6 ' + CS5 + ':1.9+2 ' + CS5 + ':5.7+6 ' + CS5 + ':1.9+2 | ' +
            A5 + ':6.6+6 ' + A5 + ':1.9+2 ' + A5 + ':5.7+6 ' + A5 + ':1.9+2',
        },
        gtrBridgeWhole: { inst: 'rhythmOpen', strum: 0.01, vel: 0.15, notes: CS5 + ':15+16 | ' + A5 + ':15+16 | ' + B5 + ':15+16 | ' + B5 + ':15+16' },
        gtrBridgeChorus: {
          inst: 'rhythmOpen',
          strum: 0.008,
          vel: 0.16,
          notes:
            CS5 + ':6.6+6 ' + CS5 + ':1.9+2 ' + CS5 + ':5.7+6 ' + CS5 + ':1.9+2 | ' +
            A5 + ':6.6+6 ' + A5 + ':1.9+2 ' + A5 + ':5.7+6 ' + A5 + ':1.9+2 | ' +
            B5 + ':6.6+6 ' + B5 + ':1.9+2 ' + B5 + ':5.7+6 ' + B5 + ':1.9+2 | ' +
            B5 + ':6.6+6 ' + B5 + ':1.9+2 ' + B5 + ':5.7+6 ' + B5 + ':1.9+2',
        },
        leadMain: { inst: 'lead', vel: 0.20, gate: 0.94, notes: 'E5:4 D#5:2 C#5:4 B4:4+6 | C#5:4 E5:4 D#5:6+8 | F#5:4 E5:2 D#5:4 C#5:4+6 | B4:6 C#5:2 E5:6+8' },
        leadFinalOct: { inst: 'lead', vel: 0.12, gate: 0.94, notes: 'E6:4 D#6:2 C#6:4 B5:4+6 | C#6:4 E6:4 D#6:6+8 | F#6:4 E6:2 D#6:4 C#6:4+6 | B5:6 C#6:2 E6:6+8' },
        leadVerse: { inst: 'lead', vel: 0.20, gate: 0.94, notes: '.16 | C#5:4+8 B4:6+8 | .16 | D#5:4+8 E5:6+8' },
        leadBridge: { inst: 'lead', vel: 0.20, gate: 0.94, notes: 'G#5:6+8 F#5:6+8 | E5:6+8 A5:6+8 | F#5:6+8 B5:6+8 | C#6:6+8 B5:6+8' },
        drumsVerse: {
          tracks: [
            { inst: 'kick', vel: 0.43, grid: 'x.......x.x.....' },
            { inst: 'snare', vel: 0.28, grid: '....x.......x...' },
            { inst: 'hat', vel: 0.07, grid: 'x.x.x.x.x.x.x.x.' },
          ],
        },
        drumsChorus: {
          tracks: [
            { inst: 'kick', vel: 0.43, grid: 'x.....x.x.....x.' },
            { inst: 'snare', vel: 0.28, grid: '....x.......x...' },
            { inst: 'hat', vel: 0.06, durSec: 0.13, grid: 'x.x.x.x.x.x.x.x.' },
          ],
        },
        rockFill: {
          tracks: [
            { inst: 'tom', vel: 0.30, pan: -0.35, grid: '............x...' },
            { inst: 'tom', vel: 0.30, pan: 0, grid: '.............x..' },
            { inst: 'tom', vel: 0.26, pan: 0.35, grid: '..............x.' },
            { inst: 'snare', vel: 0.31, softVel: 0.25, grid: '..............ox' },
          ],
        },
        crashHit: { inst: 'crash', vel: 0.10, grid: 'x...............' },
      },
      sections: [
        { name: 'hookIntro', bars: 4, tracks: ['bassChorus', 'gtrChorus', 'drumsChorus', 'leadMain', { pattern: 'crashHit', fromBar: 0, toBar: 1 }, { pattern: 'rockFill', fromBar: 3, toBar: 4 }] },
        { name: 'verseA', bars: 8, tracks: ['bassVerse', 'gtrVerse', 'drumsVerse', 'leadVerse', { pattern: 'rockFill', fromBar: 7, toBar: 8 }] },
        { name: 'verseB', bars: 4, tracks: ['bassVerse', 'gtrVerse', 'drumsVerse', 'leadVerse', { pattern: 'rockFill', fromBar: 3, toBar: 4 }] },
        { name: 'chorusA', bars: 8, tracks: ['bassChorus', 'gtrChorus', 'drumsChorus', 'leadMain', { pattern: 'crashHit', fromBar: 0, toBar: 1 }, { pattern: 'rockFill', fromBar: 7, toBar: 8 }] },
        { name: 'bridge', bars: 4, tracks: [{ pattern: 'bassBridgeWhole', fromBar: 0, toBar: 2 }, { pattern: 'bassBridge8', fromBar: 2, toBar: 4 }, { pattern: 'gtrBridgeWhole', fromBar: 0, toBar: 2 }, { pattern: 'gtrBridgeChorus', fromBar: 2, toBar: 4 }, { pattern: 'drumsChorus', fromBar: 2, toBar: 4 }, 'leadBridge', { pattern: 'rockFill', fromBar: 3, toBar: 4 }] },
        { name: 'chorusFinal', bars: 8, tracks: ['bassChorus', 'gtrChorus', 'drumsChorus', 'leadMain', 'leadFinalOct', { pattern: 'crashHit', fromBar: 0, toBar: 1 }, { pattern: 'rockFill', fromBar: 7, toBar: 8 }] },
      ],
    },
  });
}(typeof window !== 'undefined' ? window : globalThis));
