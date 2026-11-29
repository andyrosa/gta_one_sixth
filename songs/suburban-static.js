(function (rootScope) {
  'use strict';

  const D5 = '[D3,A3,D4]';
  const A5 = '[A2,E3,A3]';
  const B5 = '[B2,F#3,B3]';
  const G5 = '[G2,D3,G3]';

  rootScope.AudioEngine.registerSong({
    id: 'suburban-static',
    title: 'Suburban Static',
    style: 'Alt-Rock / Pop-Punk',
    keyLabel: 'D major',
    synthesisSummary: 'String-score DSP kernel: palm-muted verse eighths, open power-chord chorus over skate beat, half-time bridge, octave hook',
    metrics: { engineHash: '22863c06', songHash: '9e681ad5', integratedLufs: -7.1, maxMomentaryLufs: -4.9, spectrum: [71, 74, 75, 90, 99, 100, 91, 79, 77, 73, 66, 62, 62, 66, 64, 65, 75, 69, 70, 68, 65, 58, 49, 37, 24, 14, 9, 6, 3, 1, 0] },
    reverbSend: 0.16,
    delaySend: 0.08,
    instruments: {
      bass: {
        source: { type: 'osc', wave: 'sawtooth', mainMix: 0.55, bodyWave: 'sine', bodyMix: 0.65, bodyRatio: 1.0 },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 860, freqEnd: 260, qFactor: 1.3 }],
        env: { attack: 0.005, holdRatio: 0.68, sustainRatio: 0.85, release: 0.04 },
        bus: 'dry',
      },
      rhythmMuted: {
        source: { type: 'karplus', brightness: 0.50 },
        chain: [
          { type: 'shaper', drive: 7.0, curve: 'overdrive' },
          { type: 'filter', filterType: 'lowpass', freq: 2400, qFactor: 0.8 },
          { type: 'filter', filterType: 'peaking', freq: 1150, qFactor: 1.2, gainDb: 3.5 },
        ],
        busGain: 0.28,
        env: { attack: 0.004, holdRatio: 0.65, sustainRatio: 0.85, release: 0.05 },
        bus: 'wet',
        pan: -0.32,
      },
      rhythmOpen: {
        source: { type: 'karplus', brightness: 0.72 },
        chain: [
          { type: 'shaper', drive: 9.0, curve: 'overdrive' },
          { type: 'filter', filterType: 'lowpass', freq: 2600, qFactor: 0.8 },
          { type: 'filter', filterType: 'peaking', freq: 1150, qFactor: 1.2, gainDb: 3.5 },
        ],
        busGain: 0.30,
        env: { attack: 0.005, holdRatio: 0.72, sustainRatio: 0.9, release: 0.10 },
        bus: 'wet',
        pan: -0.24,
      },
      lead: {
        source: { type: 'karplus', brightness: 0.80 },
        chain: [
          { type: 'shaper', drive: 8.5, curve: 'overdrive' },
          { type: 'filter', filterType: 'lowpass', freq: 2700, qFactor: 0.8 },
          { type: 'filter', filterType: 'peaking', freq: 1180, qFactor: 1.2, gainDb: 4.0 },
        ],
        busGain: 0.28,
        env: { attack: 0.005, holdRatio: 0.72, sustainRatio: 0.9, release: 0.10 },
        bus: 'delay',
        pan: 0.3,
      },
      kick: {
        source: { type: 'osc', wave: 'sine', startHz: 155, endHz: 48, pitchDecay: 0.055 },
        env: { attack: 0.003, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.15,
        bus: 'dry',
      },
      snare: {
        source: { type: 'noise', gain: 0.85 },
        layer: { type: 'tone', wave: 'triangle', startHz: 210, endHz: 125, gain: 0.5, decay: 0.07, bypassChain: true },
        chain: [{ type: 'filter', filterType: 'highpass', freq: 1900 }],
        env: { attack: 0.002, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.14,
        bus: 'wet',
      },
      hat: {
        source: { type: 'metal', ratios: [263, 400, 421, 474, 587, 845], multiplier: 1, clusterGain: 1 },
        chain: [{ type: 'filter', filterType: 'bandpass', freq: 8500, qFactor: 1.1 }, { type: 'filter', filterType: 'highpass', freq: 6800 }],
        env: { attack: 0.002, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.08,
        bus: 'wet',
        pan: 0.25,
      },
      tom: {
        source: { type: 'osc', wave: 'sine', startHz: 175, endHz: 88, pitchDecay: 0.12 },
        env: { attack: 0.003, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.16,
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
      bpm: 158,
      swing: 0,
      jitterSeconds: 0.003,
      patterns: {
        bassMain: {
          inst: 'bass',
          vel: 0.24,
          notes:
            'D2:1.65+2 D2:1.65+2 D2:1.65+2 D2:1.65+2 D2:1.65+2 D2:1.65+2 D2:1.65+2 D2:1.65+2 | ' +
            'A1:1.65+2 A1:1.65+2 A1:1.65+2 A1:1.65+2 A1:1.65+2 A1:1.65+2 A1:1.65+2 A1:1.65+2 | ' +
            'B1:1.65+2 B1:1.65+2 B1:1.65+2 B1:1.65+2 B1:1.65+2 B1:1.65+2 B1:1.65+2 B1:1.65+2 | ' +
            'G1:1.65+2 G1:1.65+2 G1:1.65+2 G1:1.65+2 G1:1.65+2 G1:1.65+2 G1:1.65+2 G1:1.65+2',
        },
        bassBridgeHalf: { inst: 'bass', vel: 0.24, notes: 'B1:7+8 B1:7+8 | G1:7+8 G1:7+8 | D2:7+8 D2:7+8 | A1:7+8 A1:7+8' },
        bassBridge8: {
          inst: 'bass',
          vel: 0.24,
          notes:
            'B1:1.65+2 B1:1.65+2 B1:1.65+2 B1:1.65+2 B1:1.65+2 B1:1.65+2 B1:1.65+2 B1:1.65+2 | ' +
            'G1:1.65+2 G1:1.65+2 G1:1.65+2 G1:1.65+2 G1:1.65+2 G1:1.65+2 G1:1.65+2 G1:1.65+2 | ' +
            'D2:1.65+2 D2:1.65+2 D2:1.65+2 D2:1.65+2 D2:1.65+2 D2:1.65+2 D2:1.65+2 D2:1.65+2 | ' +
            'A1:1.65+2 A1:1.65+2 A1:1.65+2 A1:1.65+2 A1:1.65+2 A1:1.65+2 A1:1.65+2 A1:1.65+2',
        },
        gtrMuted: {
          inst: 'rhythmMuted',
          vel: 0.14,
          notes:
            (D5 + ':0.55+2 ').repeat(8).trim() + ' | ' + (A5 + ':0.55+2 ').repeat(8).trim() + ' | ' +
            (B5 + ':0.55+2 ').repeat(8).trim() + ' | ' + (G5 + ':0.55+2 ').repeat(8).trim(),
        },
        gtrOpen: {
          inst: 'rhythmOpen',
          vel: 0.16,
          notes:
            (D5 + ':1.8+2 ').repeat(8).trim() + ' | ' + (A5 + ':1.8+2 ').repeat(8).trim() + ' | ' +
            (B5 + ':1.8+2 ').repeat(8).trim() + ' | ' + (G5 + ':1.8+2 ').repeat(8).trim(),
        },
        gtrBridgeWhole: { inst: 'rhythmOpen', strum: 0.01, vel: 0.14, notes: B5 + ':15+16 | ' + G5 + ':15+16 | ' + D5 + ':15+16 | ' + A5 + ':15+16' },
        gtrBridgeOpen: {
          inst: 'rhythmOpen',
          vel: 0.16,
          notes:
            (B5 + ':1.8+2 ').repeat(8).trim() + ' | ' + (G5 + ':1.8+2 ').repeat(8).trim() + ' | ' +
            (D5 + ':1.8+2 ').repeat(8).trim() + ' | ' + (A5 + ':1.8+2 ').repeat(8).trim(),
        },
        leadMain: { inst: 'lead', vel: 0.18, gate: 0.94, notes: 'F#5:4 A5:4 F#5:4 E5:4 | D5:4 E5:4 F#5:8 | G5:4 F#5:4 E5:4 D5:4 | D5:6 E5:2 F#5:8' },
        leadFinalSub: { inst: 'lead', vel: 0.12, gate: 0.94, notes: 'F#4:4 A4:4 F#4:4 E4:4 | D4:4 E4:4 F#4:8 | G4:4 F#4:4 E4:4 D4:4 | D4:6 E4:2 F#4:8' },
        leadVerse: { inst: 'lead', vel: 0.18, gate: 0.94, notes: '.16 | D5:4+8 E5:6+8 | .16 | F#5:4+8 E5:6+8' },
        leadBridge: { inst: 'lead', vel: 0.18, gate: 0.94, notes: 'B5:6+8 A5:6+8 | G5:6+8 B5:6+8 | D6:6+8 B5:6+8 | A5:8 C#6:8' },
        drumsSkate: {
          tracks: [
            { inst: 'kick', vel: 0.44, grid: 'x...x...x...x...' },
            { inst: 'snare', vel: 0.26, durSec: 0.12, grid: '..x...x...x...x.' },
            { inst: 'hat', vel: 0.06, grid: 'x.x.x.x.x.x.x.x.' },
          ],
        },
        drumsPunk: {
          tracks: [
            { inst: 'kick', vel: 0.44, grid: 'x.....x.x.....x.' },
            { inst: 'snare', vel: 0.29, grid: '....x.......x...' },
            { inst: 'hat', vel: 0.07, grid: 'x.x.x.x.x.x.x.x.' },
          ],
        },
        drumsHalf: {
          tracks: [
            { inst: 'kick', vel: 0.44, grid: 'x.........x.....' },
            { inst: 'snare', vel: 0.30, durSec: 0.20, grid: '........x.......' },
            { inst: 'hat', vel: 0.06, grid: 'x...x...x...x...' },
          ],
        },
        buildRoll: {
          tracks: [
            { inst: 'kick', vel: 0.44, grid: 'x...x...x...x... | x...x...x...x...' },
            { inst: 'snare', vel: 0.20, durSec: 0.09, softVel: 0.15, accentVel: 0.26, grid: 'o.o.o.o.x.x.x.x. | xxxxxxxxXXXXXXXX' },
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
        { name: 'hookIntro', bars: 4, tracks: ['bassMain', 'gtrOpen', 'drumsSkate', 'leadMain', { pattern: 'crashHit', fromBar: 0, toBar: 1 }, { pattern: 'rockFill', fromBar: 3, toBar: 4 }] },
        { name: 'verseA', bars: 8, tracks: ['bassMain', 'gtrMuted', 'drumsPunk', 'leadVerse', { pattern: 'rockFill', fromBar: 7, toBar: 8 }] },
        { name: 'verseB', bars: 8, tracks: ['bassMain', 'gtrMuted', 'drumsPunk', 'leadVerse', { pattern: 'rockFill', fromBar: 7, toBar: 8 }] },
        { name: 'chorusA', bars: 8, tracks: ['bassMain', 'gtrOpen', 'drumsPunk', 'leadMain', { pattern: 'crashHit', fromBar: 0, toBar: 1 }, { pattern: 'rockFill', fromBar: 7, toBar: 8 }] },
        { name: 'bridge', bars: 8, tracks: [{ pattern: 'bassBridgeHalf', fromBar: 0, toBar: 6 }, { pattern: 'bassBridge8', fromBar: 6, toBar: 8 }, { pattern: 'gtrBridgeWhole', fromBar: 0, toBar: 6 }, { pattern: 'gtrBridgeOpen', fromBar: 6, toBar: 8 }, { pattern: 'drumsHalf', fromBar: 0, toBar: 6 }, { pattern: 'buildRoll', fromBar: 6, toBar: 8 }, 'leadBridge'] },
        { name: 'chorusFinal', bars: 8, tracks: ['bassMain', 'gtrOpen', 'drumsSkate', 'leadMain', 'leadFinalSub', { pattern: 'crashHit', fromBar: 0, toBar: 1 }, { pattern: 'rockFill', fromBar: 7, toBar: 8 }] },
      ],
    },
  });
}(typeof window !== 'undefined' ? window : globalThis));
