(function (rootScope) {
  'use strict';

  const STR_MAIN = '[B4,D5,F#5,A5]:15.5+16 | [G4,B4,D5,F#5]:15.5+16 | [E4,B4,D5,F#5]:15.5+16 | [F#4,A4,C#5,E5]:15.5+16';
  const STR_BRIDGE = '[D4,A4,D5,F#5]:15.5+16 | [A4,C#5,E5,A5]:15.5+16 | [E4,B4,E5,G5]:15.5+16 | [F#4,Bb4,C#5,F#5]:15.5+16';
  const PIANO_MAIN =
    '[B3,D4,F#4,A4]:1.6+3 [B3,D4,F#4,A4]:1.6+3 [B3,D4,F#4,A4]:1.6+4 [B3,D4,F#4,A4]:1.6+2 [B3,D4,F#4,A4]:1.6+4 | ' +
    '[G3,B3,D4,F#4]:1.6+3 [G3,B3,D4,F#4]:1.6+3 [G3,B3,D4,F#4]:1.6+4 [G3,B3,D4,F#4]:1.6+2 [G3,B3,D4,F#4]:1.6+4 | ' +
    '[E3,B3,D4,F#4]:1.6+3 [E3,B3,D4,F#4]:1.6+3 [E3,B3,D4,F#4]:1.6+4 [E3,B3,D4,F#4]:1.6+2 [E3,B3,D4,F#4]:1.6+4 | ' +
    '[F#3,A3,C#4,E4]:1.6+3 [F#3,A3,C#4,E4]:1.6+3 [F#3,A3,C#4,E4]:1.6+4 [F#3,A3,C#4,E4]:1.6+2 [F#3,A3,C#4,E4]:1.6+4';
  const PIANO_BRIDGE =
    '[D3,A3,D4,F#4]:1.6+3 [D3,A3,D4,F#4]:1.6+3 [D3,A3,D4,F#4]:1.6+4 [D3,A3,D4,F#4]:1.6+2 [D3,A3,D4,F#4]:1.6+4 | ' +
    '[A3,C#4,E4,A4]:1.6+3 [A3,C#4,E4,A4]:1.6+3 [A3,C#4,E4,A4]:1.6+4 [A3,C#4,E4,A4]:1.6+2 [A3,C#4,E4,A4]:1.6+4 | ' +
    '[E3,B3,E4,G4]:1.6+3 [E3,B3,E4,G4]:1.6+3 [E3,B3,E4,G4]:1.6+4 [E3,B3,E4,G4]:1.6+2 [E3,B3,E4,G4]:1.6+4 | ' +
    '[F#3,Bb3,C#4,F#4]:1.6+3 [F#3,Bb3,C#4,F#4]:1.6+3 [F#3,Bb3,C#4,F#4]:1.6+4 [F#3,Bb3,C#4,F#4]:1.6+2 [F#3,Bb3,C#4,F#4]:1.6+4';

  rootScope.AudioEngine.registerSong({
    id: 'mirrorball-pulse',
    title: 'Mirrorball Pulse',
    style: 'Dance-Pop / Disco-Pop',
    keyLabel: 'B minor',
    synthesisSummary: 'String-score DSP kernel: four-on-the-floor kick, octave disco bass, sidechain-pumped strings, open hats, piano stabs',
    reverbSend: 0.26,
    delaySend: 0.18,
    instruments: {
      strings: {
        source: { type: 'osc', wave: 'sawtooth', detuneCents: [-14, 0, 14] },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 2400, qFactor: 0.9 }],
        env: { attack: 0.08, holdRatio: 0.75, sustainRatio: 0.85, release: 0.08 },
        bus: 'pump',
        pan: 0.16,
      },
      bass: {
        source: { type: 'osc', wave: 'sawtooth', mainMix: 0.55, bodyWave: 'sine', bodyMix: 0.65, bodyRatio: 1.0 },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 1150, freqEnd: 290, qFactor: 1.8 }],
        env: { attack: 0.006, holdRatio: 0.65, sustainRatio: 0.85, release: 0.04 },
        bus: 'dry',
      },
      piano: {
        source: { type: 'fm', modRatio: 1, modIndexPeak: 1.7, modDecay: 0.22 },
        env: { attack: 0.004, holdRatio: 0.65, sustainRatio: 0.8, release: 0.05 },
        bus: 'wet',
        pan: -0.18,
      },
      lead: {
        source: { type: 'osc', wave: 'sawtooth', detuneCents: [-8, 0, 8] },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 3600, qFactor: 1.4 }],
        env: { attack: 0.015, holdRatio: 0.72, sustainRatio: 0.85, release: 0.05 },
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
        stringsMain: { inst: 'strings', vel: 0.045, notes: STR_MAIN },
        stringsSoft: { inst: 'strings', vel: 0.03, notes: STR_MAIN },
        stringsBridge: { inst: 'strings', vel: 0.045, notes: STR_BRIDGE },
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
        pianoFull: { inst: 'piano', vel: 0.07, notes: PIANO_MAIN },
        pianoVerse: {
          inst: 'piano',
          vel: 0.07,
          notes:
            '[B3,D4,F#4,A4]:1.6+10 [B3,D4,F#4,A4]:1.6+6 | [G3,B3,D4,F#4]:1.6+10 [G3,B3,D4,F#4]:1.6+6 | ' +
            '[E3,B3,D4,F#4]:1.6+10 [E3,B3,D4,F#4]:1.6+6 | [F#3,A3,C#4,E4]:1.6+10 [F#3,A3,C#4,E4]:1.6+6',
        },
        pianoBridge: { inst: 'piano', vel: 0.07, notes: PIANO_BRIDGE },
        leadMain: { inst: 'lead', vel: 0.11, gate: 0.94, notes: 'F#5:3 A5:3 B5:4 A5:2 F#5:4 | G5:3 F#5:3 D5:4 F#5:4+6 | E5:3 G5:3 B5:4 A5:2 G5:4 | F#5:4 E5:4 D5:4 E5:4' },
        leadVerse: { inst: 'lead', vel: 0.11, gate: 0.94, notes: 'D5:3+6 F#5:4+10 | E5:3+6 G5:4+10 | D5:3+6 F#5:4+10 | C#5:4+8 E5:4+8' },
        leadBridge: { inst: 'lead', vel: 0.11, gate: 0.94, notes: 'A5:6+8 B5:6+8 | C#6:6+8 B5:6+8 | B5:6+8 D6:6+8 | C#6:6+8 E6:6+8' },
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
        { name: 'hookIntro', bars: 4, tracks: ['stringsMain', 'bassFull', 'pianoFull', 'drumsDisco', 'leadMain', { pattern: 'crashHit', fromBar: 0, toBar: 1 }, { pattern: 'funkFill', fromBar: 3, toBar: 4 }] },
        { name: 'verseA', bars: 4, tracks: ['stringsSoft', 'bassFull', 'pianoVerse', 'drumsDisco', 'leadVerse', { pattern: 'funkFill', fromBar: 3, toBar: 4 }] },
        { name: 'verseB', bars: 4, tracks: ['stringsMain', 'bassFull', 'pianoFull', 'drumsDisco', 'leadVerse', { pattern: 'funkFill', fromBar: 3, toBar: 4 }] },
        { name: 'chorusA', bars: 8, tracks: ['stringsMain', 'bassFull', 'pianoFull', 'drumsDisco', 'leadMain', { pattern: 'crashHit', fromBar: 0, toBar: 1 }, { pattern: 'funkFill', fromBar: 7, toBar: 8 }] },
        { name: 'bridge', bars: 4, tracks: ['stringsBridge', { pattern: 'bassBridgeSparse', fromBar: 0, toBar: 2 }, { pattern: 'bassBridgeFull', fromBar: 2, toBar: 4 }, 'pianoBridge', { pattern: 'hatsShakerOnly', fromBar: 0, toBar: 2 }, { pattern: 'drumsDisco', fromBar: 2, toBar: 4 }, 'leadBridge', { pattern: 'funkFill', fromBar: 3, toBar: 4 }] },
        { name: 'chorusFinal', bars: 8, tracks: ['stringsMain', 'bassFull', 'pianoFull', 'drumsDisco', 'leadMain', 'bellFinal', { pattern: 'crashHit', fromBar: 0, toBar: 1 }, { pattern: 'funkFill', fromBar: 7, toBar: 8 }] },
      ],
    },
  });
}(typeof window !== 'undefined' ? window : globalThis));
