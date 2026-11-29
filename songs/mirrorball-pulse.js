(function (rootScope) {
  'use strict';

  const BM_TRIAD = '[D4,F#4,B4]';
  const GM_TRIAD = '[D4,G4,B4]';
  const EM_TRIAD = '[E4,G4,B4]';
  const FSM_TRIAD = '[C#4,F#4,A4]';
  const D_TRIAD = '[D4,F#4,A4]';
  const A_TRIAD = '[C#4,E4,A4]';
  const FS7_TRIAD = '[C#4,F#4,Bb4]';

  function makeFunkBar(triadText) {
    return [
      triadText + ':1.2+2@0.12',
      triadText + ':0.7+1@0.07',
      triadText + ':1.4+3@0.13',
      triadText + ':0.8+2@0.08',
      triadText + ':1.2+2@0.12',
      triadText + ':0.7+1@0.07',
      triadText + ':1.4+3@0.13',
      triadText + ':0.9+2@0.09',
    ].join(' ');
  }

  function makeFunkSoftBar(triadText) {
    return '.4 ' + triadText + ':1.4+4@0.09 .4 ' + triadText + ':1.4+4@0.09';
  }

  function makePianoBar(chordText) {
    return [
      chordText + ':1.8+3@0.12',
      chordText + ':1.5+3@0.09',
      chordText + ':1.8+4@0.11',
      chordText + ':1.4+2@0.08',
      chordText + ':1.7+4@0.11',
    ].join(' ');
  }

  const FUNK_MAIN = [makeFunkBar(BM_TRIAD), makeFunkBar(GM_TRIAD), makeFunkBar(EM_TRIAD), makeFunkBar(FSM_TRIAD)].join(' | ');
  const FUNK_SOFT = [makeFunkSoftBar(BM_TRIAD), makeFunkSoftBar(GM_TRIAD), makeFunkSoftBar(EM_TRIAD), makeFunkSoftBar(FSM_TRIAD)].join(' | ');
  const FUNK_BRIDGE = [makeFunkBar(D_TRIAD), makeFunkBar(A_TRIAD), makeFunkBar(EM_TRIAD), makeFunkBar(FS7_TRIAD)].join(' | ');

  const PIANO_MAIN = [
    makePianoBar('[B3,D4,F#4,A4]'),
    makePianoBar('[G3,B3,D4,F#4]'),
    makePianoBar('[E3,B3,D4,F#4]'),
    makePianoBar('[F#3,A3,C#4,E4]'),
  ].join(' | ');
  const PIANO_BRIDGE = [
    makePianoBar('[D3,A3,D4,F#4]'),
    makePianoBar('[A3,C#4,E4,A4]'),
    makePianoBar('[E3,B3,E4,G4]'),
    makePianoBar('[F#3,Bb3,C#4,F#4]'),
  ].join(' | ');

  rootScope.AudioEngine.registerSong({
    id: 'mirrorball-pulse',
    title: 'Mirrorball Pulse',
    style: 'Dance-Pop / Disco-Pop',
    keyLabel: 'B minor',
    synthesisSummary: 'String-score DSP kernel: four-on-the-floor kick, octave disco bass, Chic-style funk rhythm guitar, acoustic Karplus piano stabs, clean Stratocaster lead',
    metrics: { engineHash: '22863c06', songHash: '8a018e40', integratedLufs: -11.1, maxMomentaryLufs: -9.1, spectrum: [68, 84, 89, 97, 100, 96, 97, 98, 90, 73, 66, 63, 63, 63, 53, 51, 55, 52, 51, 52, 52, 51, 43, 36, 21, 9, 9, 6, 3, 2, 0] },
    reverbSend: 0.26,
    delaySend: 0.18,
    instruments: {
      funkGuitar: {
        source: { type: 'karplus', brightness: 0.68 },
        chain: [
          { type: 'filter', filterType: 'highpass', freq: 260 },
          { type: 'filter', filterType: 'peaking', freq: 1900, qFactor: 1.3, gainDb: 3.5 },
          { type: 'filter', filterType: 'lowpass', freq: 4400, qFactor: 0.8 },
          { type: 'filter', filterType: 'lowpass', freq: 4400, qFactor: 0.8 },
        ],
        busGain: 0.95,
        env: { attack: 0.002, holdRatio: 0.25, sustainRatio: 0.45, release: 0.055 },
        bus: 'pump',
        pan: 0.22,
      },
      bass: {
        source: { type: 'osc', wave: 'sawtooth', mainMix: 0.55, bodyWave: 'sine', bodyMix: 0.65, bodyRatio: 1.0 },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 1150, freqEnd: 290, qFactor: 1.8 }],
        env: { attack: 0.006, holdRatio: 0.65, sustainRatio: 0.85, release: 0.04 },
        bus: 'dry',
      },
      piano: {
        source: { type: 'karplus', brightness: 0.48 },
        chain: [
          { type: 'filter', filterType: 'highpass', freq: 140 },
          { type: 'filter', filterType: 'peaking', freq: 320, qFactor: 1.0, gainDb: 3.0 },
          { type: 'filter', filterType: 'peaking', freq: 1800, qFactor: 1.1, gainDb: 2.0 },
          { type: 'filter', filterType: 'lowpass', freq: 2800, qFactor: 0.75 },
          { type: 'filter', filterType: 'lowpass', freq: 2800, qFactor: 0.75 },
        ],
        busGain: 1.1,
        env: { attack: 0.003, holdRatio: 0.60, sustainRatio: 0.76, release: 0.09 },
        bus: 'wet',
        pan: -0.18,
      },
      lead: {
        source: { type: 'karplus', brightness: 0.62 },
        chain: [
          { type: 'filter', filterType: 'highpass', freq: 180 },
          { type: 'filter', filterType: 'peaking', freq: 520, qFactor: 1.2, gainDb: -3.0 },
          { type: 'filter', filterType: 'peaking', freq: 2600, qFactor: 1.2, gainDb: 4.0 },
          { type: 'filter', filterType: 'lowpass', freq: 4200, qFactor: 0.8 },
          { type: 'filter', filterType: 'lowpass', freq: 4200, qFactor: 0.8 },
        ],
        busGain: 1.15,
        env: { attack: 0.002, holdRatio: 0.68, sustainRatio: 0.82, release: 0.11 },
        bus: 'delay',
        pan: -0.12,
      },
      bell: {
        source: { type: 'fm', modRatio: 2, modIndexPeak: 1.5, modDecay: 0.2 },
        env: { attack: 0.01, holdRatio: 0.65, sustainRatio: 0.8, release: 0.05 },
        bus: 'wet',
        pan: 0.2,
      },
      kick: {
        source: { type: 'osc', wave: 'sine', startHz: 150, endHz: 46, pitchDecay: 0.06 },
        env: { attack: 0.003, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.20,
        bus: 'dry',
      },
      snare: {
        source: { type: 'noise', gain: 0.85 },
        layer: { type: 'tone', wave: 'triangle', startHz: 200, endHz: 120, gain: 0.5, decay: 0.07, bypassChain: true },
        chain: [{ type: 'filter', filterType: 'highpass', freq: 1800 }],
        env: { attack: 0.002, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.15,
        bus: 'wet',
      },
      clap: {
        source: { type: 'noise' },
        chain: [{ type: 'filter', filterType: 'bandpass', freq: 1700, qFactor: 1.2 }],
        env: { attack: 0.004, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.14,
        bus: 'wet',
        pan: 0.1,
      },
      openHat: {
        source: { type: 'metal', ratios: [263, 400, 421, 474, 587, 845], multiplier: 1, clusterGain: 1 },
        chain: [{ type: 'filter', filterType: 'bandpass', freq: 8500, qFactor: 1.1 }, { type: 'filter', filterType: 'highpass', freq: 6800 }],
        env: { attack: 0.002, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.14,
        bus: 'wet',
        pan: 0.22,
      },
      shaker: {
        source: { type: 'noise' },
        chain: [{ type: 'filter', filterType: 'bandpass', freq: 6500, qFactor: 1.8 }],
        env: { attack: 0.003, holdRatio: 0, release: 0.008 },
        defaultDurSec: 0.04,
        bus: 'dry',
        pan: -0.25,
      },
      crash: {
        source: { type: 'noise', loop: true },
        chain: [{ type: 'filter', filterType: 'highpass', freq: 4500 }],
        env: { attack: 0.004, holdRatio: 0, release: 0.02 },
        defaultDurSec: 1.35,
        bus: 'wet',
        pan: -0.3,
      },
    },
    score: {
      bpm: 120,
      swing: 0,
      jitterSeconds: 0.003,
      patterns: {
        funkMain: { inst: 'funkGuitar', strum: 0.009, vel: 0.11, notes: FUNK_MAIN },
        funkSoft: { inst: 'funkGuitar', strum: 0.009, vel: 0.09, notes: FUNK_SOFT },
        funkBridge: { inst: 'funkGuitar', strum: 0.009, vel: 0.11, notes: FUNK_BRIDGE },
        bassFull: {
          inst: 'bass',
          vel: 0.24,
          notes:
            'B1:1.4+2 B2:1.4+2 B1:1.4+2 B2:1.4+2 B1:1.4+2 B2:1.4+2 B1:1.4+2 B2:1.4+1 F#2:0.8+1@0.15 | ' +
            'G1:1.4+2 G2:1.4+2 G1:1.4+2 G2:1.4+2 G1:1.4+2 G2:1.4+2 G1:1.4+2 G2:1.4+1 D2:0.8+1@0.15 | ' +
            'E1:1.4+2 E2:1.4+2 E1:1.4+2 E2:1.4+2 E1:1.4+2 E2:1.4+2 E1:1.4+2 E2:1.4+1 B1:0.8+1@0.15 | ' +
            'F#1:1.4+2 F#2:1.4+2 F#1:1.4+2 F#2:1.4+2 F#1:1.4+2 F#2:1.4+2 F#1:1.4+2 F#2:1.4+1 C#2:0.8+1@0.15',
        },
        bassBridgeSparse: { inst: 'bass', vel: 0.24, notes: 'D2:1.4+8 D2:1.4+8 | A1:1.4+8 A1:1.4+8 | E1:1.4+8 E1:1.4+8 | F#1:1.4+8 F#1:1.4+8' },
        bassBridgeFull: {
          inst: 'bass',
          vel: 0.24,
          notes:
            'D2:1.4+2 D3:1.4+2 D2:1.4+2 D3:1.4+2 D2:1.4+2 D3:1.4+2 D2:1.4+2 D3:1.4+1 A2:0.8+1@0.15 | ' +
            'A1:1.4+2 A2:1.4+2 A1:1.4+2 A2:1.4+2 A1:1.4+2 A2:1.4+2 A1:1.4+2 A2:1.4+1 E2:0.8+1@0.15 | ' +
            'E1:1.4+2 E2:1.4+2 E1:1.4+2 E2:1.4+2 E1:1.4+2 E2:1.4+2 E1:1.4+2 E2:1.4+1 B1:0.8+1@0.15 | ' +
            'F#1:1.4+2 F#2:1.4+2 F#1:1.4+2 F#2:1.4+2 F#1:1.4+2 F#2:1.4+2 F#1:1.4+2 F#2:1.4+1 C#2:0.8+1@0.15',
        },
        pianoFull: { inst: 'piano', strum: 0.008, vel: 0.10, notes: PIANO_MAIN },
        pianoVerse: {
          inst: 'piano',
          strum: 0.008,
          vel: 0.10,
          notes:
            '[B3,D4,F#4,A4]:1.8+10@0.11 [B3,D4,F#4,A4]:1.6+6@0.09 | [G3,B3,D4,F#4]:1.8+10@0.11 [G3,B3,D4,F#4]:1.6+6@0.09 | ' +
            '[E3,B3,D4,F#4]:1.8+10@0.11 [E3,B3,D4,F#4]:1.6+6@0.09 | [F#3,A3,C#4,E4]:1.8+10@0.11 [F#3,A3,C#4,E4]:1.6+6@0.09',
        },
        pianoBridge: { inst: 'piano', strum: 0.008, vel: 0.10, notes: PIANO_BRIDGE },
        leadMain: {
          inst: 'lead',
          vel: 0.22,
          gate: 0.92,
          notes:
            'F#4:3@0.24 A4:3@0.21 B4:4@0.25 A4:2@0.19 F#4:4@0.22 | ' +
            'G4:3@0.24 F#4:3@0.21 D4:4@0.20 F#4:4+6@0.24 | ' +
            'E4:3@0.23 G4:3@0.21 B4:4@0.25 A4:2@0.20 G4:4@0.22 | ' +
            'F#4:4@0.23 E4:4@0.21 D4:4@0.20 E4:4@0.22',
        },
        leadVerse: {
          inst: 'lead',
          vel: 0.20,
          gate: 0.92,
          notes: 'D4:3+6@0.20 F#4:4+10@0.22 | E4:3+6@0.20 G4:4+10@0.22 | D4:3+6@0.20 F#4:4+10@0.22 | C#4:4+8@0.20 E4:4+8@0.22',
        },
        leadBridge: {
          inst: 'lead',
          vel: 0.22,
          gate: 0.92,
          notes: 'A4:6+8@0.23 B4:6+8@0.24 | C#5:6+8@0.24 B4:6+8@0.22 | B4:6+8@0.23 D5:6+8@0.25 | C#5:6+8@0.24 E5:6+8@0.25',
        },
        bellFinal: { inst: 'bell', vel: 0.04, gate: 0.94, notes: 'F#6:3 A6:3 B6:4 A6:2 F#6:4 | G6:3 F#6:3 D6:4 F#6:4+6 | E6:3 G6:3 B6:4 A6:2 G6:4 | F#6:4 E6:4 D6:4 E6:4' },
        drumsDisco: {
          tracks: [
            { inst: 'kick', vel: 0.46, duck: { bus: 'pump', depth: 0.65, release: 0.375 }, grid: 'x...x...x...x...' },
            { inst: 'snare', vel: 0.22, grid: '....x.......x...' },
            { inst: 'clap', vel: 0.14, grid: '....x.......x...' },
            { inst: 'openHat', vel: 0.10, grid: '..x...x...x...x.' },
            { inst: 'shaker', vel: 0.035, grid: '.x.x.x.x.x.x.x.x' },
          ],
        },
        hatsShakerOnly: {
          tracks: [
            { inst: 'openHat', vel: 0.10, grid: '..x...x...x...x.' },
            { inst: 'shaker', vel: 0.035, grid: '.x.x.x.x.x.x.x.x' },
          ],
        },
        funkFill: { inst: 'snare', vel: 0.23, softVel: 0.15, accentVel: 0.28, grid: '............ooxX' },
        crashHit: { inst: 'crash', vel: 0.08, grid: 'x...............' },
      },
      sections: [
        { name: 'hookIntro', bars: 4, tracks: ['funkMain', 'bassFull', 'pianoFull', 'drumsDisco', 'leadMain', { pattern: 'crashHit', fromBar: 0, toBar: 1 }, { pattern: 'funkFill', fromBar: 3, toBar: 4 }] },
        { name: 'verseA', bars: 4, tracks: ['funkSoft', 'bassFull', 'pianoVerse', 'drumsDisco', 'leadVerse', { pattern: 'funkFill', fromBar: 3, toBar: 4 }] },
        { name: 'verseB', bars: 4, tracks: ['funkMain', 'bassFull', 'pianoFull', 'drumsDisco', 'leadVerse', { pattern: 'funkFill', fromBar: 3, toBar: 4 }] },
        { name: 'chorusA', bars: 8, tracks: ['funkMain', 'bassFull', 'pianoFull', 'drumsDisco', 'leadMain', { pattern: 'crashHit', fromBar: 0, toBar: 1 }, { pattern: 'funkFill', fromBar: 7, toBar: 8 }] },
        { name: 'bridge', bars: 4, tracks: ['funkBridge', { pattern: 'bassBridgeSparse', fromBar: 0, toBar: 2 }, { pattern: 'bassBridgeFull', fromBar: 2, toBar: 4 }, 'pianoBridge', { pattern: 'hatsShakerOnly', fromBar: 0, toBar: 2 }, { pattern: 'drumsDisco', fromBar: 2, toBar: 4 }, 'leadBridge', { pattern: 'funkFill', fromBar: 3, toBar: 4 }] },
        { name: 'chorusFinal', bars: 8, tracks: ['funkMain', 'bassFull', 'pianoFull', 'drumsDisco', 'leadMain', 'bellFinal', { pattern: 'crashHit', fromBar: 0, toBar: 1 }, { pattern: 'funkFill', fromBar: 7, toBar: 8 }] },
      ],
    },
  });
}(typeof window !== 'undefined' ? window : globalThis));
