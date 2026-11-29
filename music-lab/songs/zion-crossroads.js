(function (rootScope) {
  'use strict';

  const ORGAN_HARM = [0, 1.0, 0.85, 0.65, 0.35, 0, 0.22, 0, 0.14];
  const BASS_MAIN =
    'B1:3+4 D2:2 F#2:2 B2:3+4 A2:2 F#2:2 | ' +
    'E2:3+4 G#2:2 B2:2 G#2:3+4 E2:2 D2:2 | ' +
    'G1:3+4 B1:2 D2:2 G2:3+4 F#2:2 D2:2 | ' +
    'F#1:3+4 A1:2 C#2:2 F#2:3+4 C#2:2 A1:2';
  const BASS_BRIDGE =
    'E2:4+6 G2:2 B2:4+6 G2:2 | ' +
    'F#2:4+6 A2:2 C#3:4+6 A2:2 | ' +
    'G2:4+6 B2:2 D3:4+6 B2:2 | ' +
    'F#2:4+6 Bb2:2 C#3:4+6 F#2:2';
  const HOOK =
    '.2 D5:2 F#5:3+4 E5:2 D5:3+4 B4:2 | ' +
    '.2 E5:3+4 D5:2 B4:4+6 D5:2 | ' +
    '.2 D5:2 F#5:3+4 A5:3+4 F#5:3+4 | ' +
    'E5:3+4 D5:2 C#5:3+4 B4:5+6';

  rootScope.AudioEngine.registerSong({
    id: 'zion-crossroads',
    title: 'Zion Crossroads',
    style: 'Roots-Rock Reggae',
    keyLabel: 'B minor',
    synthesisSummary: 'Original Zion Crossroads with flute replaced by a clean warm electric guitar lead',
    reverbSend: 0.25,
    delaySend: 0.24,
    instruments: {
      subBass: {
        source: { type: 'osc', wave: 'sine', pitchStartMult: 2.1, pitchDecay: 0.035 },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 190 }],
        env: { attack: 0.006, holdRatio: 0.45, sustainRatio: 0.85, release: 0.04 },
        bus: 'dry',
      },
      warmBass: {
        source: { type: 'osc', wave: 'sawtooth', mainMix: 0.55, bodyWave: 'sine', bodyMix: 0.65, bodyRatio: 1.0 },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 420, freqEnd: 140, qFactor: 1.0 }],
        env: { attack: 0.008, holdRatio: 0.65, sustainRatio: 0.85, release: 0.04 },
        bus: 'dry',
      },
      skank: {
        source: { type: 'karplus', brightness: 0.74 },
        env: { attack: 0.004, holdRatio: 0.68, sustainRatio: 0.85, release: 0.08 },
        bus: 'wet',
        pan: 0.34,
      },
      organ: {
        source: { type: 'periodic', harmonics: ORGAN_HARM },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 2100 }],
        env: { attack: 0.006, holdRatio: 0.65, sustainRatio: 0.85, release: 0.04 },
        bus: 'wet',
        pan: -0.34,
      },
      epiano: {
        source: { type: 'fm', modRatio: 1.5, modIndexPeak: 1.4, modDecay: 0.45 },
        env: { attack: 0.012, holdRatio: 0.7, sustainRatio: 0.8, release: 0.08 },
        bus: 'wet',
        pan: -0.24,
      },
      leadGuitar: {
        source: { type: 'karplus', brightness: 0.62 },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 2100, qFactor: 0.8 }],
        env: { attack: 0.005, holdRatio: 0.72, sustainRatio: 0.85, release: 0.09 },
        bus: 'wet',
        pan: 0.10,
      },
      bluesFill: {
        source: { type: 'karplus', brightness: 0.70 },
        chain: [
          { type: 'shaper', drive: 6.5, curve: 'overdrive' },
          { type: 'filter', filterType: 'lowpass', freq: 2600, qFactor: 0.8 },
          { type: 'filter', filterType: 'peaking', freq: 1150, qFactor: 1.2, gainDb: 3.5 },
        ],
        busGain: 0.28,
        env: { attack: 0.005, holdRatio: 0.72, sustainRatio: 0.9, release: 0.12 },
        bus: 'delay',
        pan: 0.28,
      },
      horn: {
        source: { type: 'fm', modRatio: 1.0, modIndexPeak: 3.2, modDecay: 0.22 },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 2800 }],
        env: { attack: 0.018, holdRatio: 0.72, sustainRatio: 0.85, release: 0.06 },
        bus: 'delay',
        pan: -0.26,
      },
      kick: {
        source: { type: 'osc', wave: 'sine', startHz: 128, endHz: 42, pitchDecay: 0.07 },
        env: { attack: 0.003, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.26,
        bus: 'dry',
      },
      snare: {
        source: { type: 'noise', gain: 0.85 },
        layer: { type: 'tone', wave: 'triangle', startHz: 185, endHz: 115, gain: 0.5, decay: 0.08, bypassChain: true },
        chain: [{ type: 'filter', filterType: 'highpass', freq: 1650 }],
        env: { attack: 0.002, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.14,
        bus: 'wet',
      },
      rim: {
        source: { type: 'osc', wave: 'triangle', startHz: 900, endHz: 420, pitchDecay: 0.025 },
        env: { attack: 0.001, holdRatio: 0, release: 0.008 },
        defaultDurSec: 0.04,
        bus: 'wet',
        pan: -0.16,
      },
      hat: {
        source: { type: 'metal', ratios: [263, 400, 421, 474, 587, 845], multiplier: 1, clusterGain: 1 },
        chain: [{ type: 'filter', filterType: 'bandpass', freq: 8500, qFactor: 1.1 }, { type: 'filter', filterType: 'highpass', freq: 6800 }],
        env: { attack: 0.002, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.045,
        bus: 'dry',
        pan: 0.24,
      },
      shaker: {
        source: { type: 'noise' },
        chain: [{ type: 'filter', filterType: 'bandpass', freq: 6500, qFactor: 1.8 }],
        env: { attack: 0.004, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.045,
        bus: 'wet',
        pan: -0.30,
      },
      tom: {
        source: { type: 'osc', wave: 'sine', startHz: 130, endHz: 65, pitchDecay: 0.14 },
        env: { attack: 0.003, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.20,
        bus: 'delay',
        pan: 0.25,
      },
      crash: {
        source: { type: 'noise', loop: true },
        chain: [{ type: 'filter', filterType: 'highpass', freq: 4500 }],
        env: { attack: 0.004, holdRatio: 0, release: 0.02 },
        defaultDurSec: 1.35,
        bus: 'wet',
        pan: -0.26,
      },
    },
    score: {
      bpm: 92,
      swing: 0.10,
      jitterSeconds: 0.006,
      patterns: {
        bassMain: { tracks: [{ inst: 'subBass', vel: 0.34, notes: BASS_MAIN }, { inst: 'warmBass', vel: 0.22, gate: 0.9, notes: BASS_MAIN }] },
        bassBridge: { tracks: [{ inst: 'subBass', vel: 0.34, notes: BASS_BRIDGE }, { inst: 'warmBass', vel: 0.22, gate: 0.9, notes: BASS_BRIDGE }] },
        skankMain: {
          inst: 'skank',
          strum: 0.006,
          vel: 0.135,
          notes:
            '.4 [B4,D5,F#5,A5]:0.88+8 [B4,D5,F#5,A5]:0.88+4 | ' +
            '.4 [G#4,B4,D5,E5]:0.88+8 [G#4,B4,D5,E5]:0.88+4 | ' +
            '.4 [G4,B4,D5,F#5]:0.88+8 [G4,B4,D5,F#5]:0.88+4 | ' +
            '.4 [F#4,A4,C#5,E5]:0.88+8 [F#4,A4,C#5,E5]:0.88+4',
        },
        skankChorus: {
          inst: 'skank',
          strum: 0.006,
          vel: 0.135,
          notes:
            '.4 [B4,D5,F#5,A5]:0.88+8 [B4,D5,F#5,A5]:0.88+1 [B4,D5,F#5,A5]:0.45+3@0.075 | ' +
            '.4 [G#4,B4,D5,E5]:0.88+8 [G#4,B4,D5,E5]:0.88+1 [G#4,B4,D5,E5]:0.45+3@0.075 | ' +
            '.4 [G4,B4,D5,F#5]:0.88+8 [G4,B4,D5,F#5]:0.88+1 [G4,B4,D5,F#5]:0.45+3@0.075 | ' +
            '.4 [F#4,A4,C#5,E5]:0.88+8 [F#4,A4,C#5,E5]:0.88+1 [F#4,A4,C#5,E5]:0.45+3@0.075',
        },
        skankBridge: {
          inst: 'skank',
          strum: 0.006,
          vel: 0.135,
          notes:
            '.4 [G4,B4,D5,E5]:0.88+8 [G4,B4,D5,E5]:0.88+4 | ' +
            '.4 [F#4,A4,C#5,E5]:0.88+8 [F#4,A4,C#5,E5]:0.88+4 | ' +
            '.4 [G4,B4,D5,F#5]:0.88+8 [G4,B4,D5,F#5]:0.88+4 | ' +
            '.4 [F#4,Bb4,C#5,E5]:0.88+8 [F#4,Bb4,C#5,E5]:0.88+4',
        },
        bubbleMain: {
          inst: 'organ',
          vel: 0.028,
          notes:
            '.3 [B3,D4,F#4,A4]:0.65+1 [B3,D4,F#4,A4]:0.65+2@0.044 [B3,D4,F#4,A4]:0.65+1 [B3,D4,F#4,A4]:0.65+4 [B3,D4,F#4,A4]:0.65+1 [B3,D4,F#4,A4]:0.65+2@0.044 [B3,D4,F#4,A4]:0.65+1 [B3,D4,F#4,A4]:0.65+1 | ' +
            '.3 [G#3,B3,D4,E4]:0.65+1 [G#3,B3,D4,E4]:0.65+2@0.044 [G#3,B3,D4,E4]:0.65+1 [G#3,B3,D4,E4]:0.65+4 [G#3,B3,D4,E4]:0.65+1 [G#3,B3,D4,E4]:0.65+2@0.044 [G#3,B3,D4,E4]:0.65+1 [G#3,B3,D4,E4]:0.65+1 | ' +
            '.3 [G3,B3,D4,F#4]:0.65+1 [G3,B3,D4,F#4]:0.65+2@0.044 [G3,B3,D4,F#4]:0.65+1 [G3,B3,D4,F#4]:0.65+4 [G3,B3,D4,F#4]:0.65+1 [G3,B3,D4,F#4]:0.65+2@0.044 [G3,B3,D4,F#4]:0.65+1 [G3,B3,D4,F#4]:0.65+1 | ' +
            '.3 [F#3,A3,C#4,E4]:0.65+1 [F#3,A3,C#4,E4]:0.65+2@0.044 [F#3,A3,C#4,E4]:0.65+1 [F#3,A3,C#4,E4]:0.65+4 [F#3,A3,C#4,E4]:0.65+1 [F#3,A3,C#4,E4]:0.65+2@0.044 [F#3,A3,C#4,E4]:0.65+1 [F#3,A3,C#4,E4]:0.65+1',
        },
        bubbleBridge: {
          inst: 'organ',
          vel: 0.028,
          notes:
            '.3 [G3,B3,D4,E4]:0.65+1 [G3,B3,D4,E4]:0.65+2@0.044 [G3,B3,D4,E4]:0.65+1 [G3,B3,D4,E4]:0.65+4 [G3,B3,D4,E4]:0.65+1 [G3,B3,D4,E4]:0.65+2@0.044 [G3,B3,D4,E4]:0.65+1 [G3,B3,D4,E4]:0.65+1 | ' +
            '.3 [F#3,A3,C#4,E4]:0.65+1 [F#3,A3,C#4,E4]:0.65+2@0.044 [F#3,A3,C#4,E4]:0.65+1 [F#3,A3,C#4,E4]:0.65+4 [F#3,A3,C#4,E4]:0.65+1 [F#3,A3,C#4,E4]:0.65+2@0.044 [F#3,A3,C#4,E4]:0.65+1 [F#3,A3,C#4,E4]:0.65+1 | ' +
            '.3 [G3,B3,D4,F#4]:0.65+1 [G3,B3,D4,F#4]:0.65+2@0.044 [G3,B3,D4,F#4]:0.65+1 [G3,B3,D4,F#4]:0.65+4 [G3,B3,D4,F#4]:0.65+1 [G3,B3,D4,F#4]:0.65+2@0.044 [G3,B3,D4,F#4]:0.65+1 [G3,B3,D4,F#4]:0.65+1 | ' +
            '.3 [F#3,Bb3,C#4,E4]:0.65+1 [F#3,Bb3,C#4,E4]:0.65+2@0.044 [F#3,Bb3,C#4,E4]:0.65+1 [F#3,Bb3,C#4,E4]:0.65+4 [F#3,Bb3,C#4,E4]:0.65+1 [F#3,Bb3,C#4,E4]:0.65+2@0.044 [F#3,Bb3,C#4,E4]:0.65+1 [F#3,Bb3,C#4,E4]:0.65+1',
        },
        epianoMain: { inst: 'epiano', vel: 0.036, notes: '[B3,D4,F#4,A4]:5+16 | [G#3,B3,D4,E4]:5+16 | [G3,B3,D4,F#4]:5+16 | [F#3,A3,C#4,E4]:5+16' },
        epianoBridge: { inst: 'epiano', vel: 0.036, notes: '[G3,B3,D4,E4]:5+16 | [F#3,A3,C#4,E4]:5+16 | [G3,B3,D4,F#4]:5+16 | [F#3,Bb3,C#4,E4]:5+16' },
        drumsOneDrop: {
          tracks: [
            { inst: 'kick', vel: 0.48, grid: '........x.......' },
            { inst: 'rim', vel: 0.24, grid: '........x.......' },
            { inst: 'snare', vel: 0.19, grid: '........x.......' },
            { inst: 'hat', vel: 0.042, accentVel: 0.068, softVel: 0.062, softDurSec: 0.17, grid: 'x.X.x.X.x.X.x.o.' },
            { inst: 'shaker', vel: 0.038, grid: 'x.x.x.x.x.x.x.x.' },
          ],
        },
        chorusKickAdd: {
          tracks: [
            { inst: 'kick', vel: 0.36, grid: 'x...............' },
            { inst: 'rim', vel: 0.11, grid: '..............x.' },
          ],
        },
        dubFill: {
          tracks: [
            { inst: 'rim', vel: 0.22, grid: '............x...' },
            { inst: 'snare', vel: 0.20, grid: '..............x.' },
            { inst: 'tom', vel: 0.26, grid: '...............x' },
          ],
        },
        crashHit: { inst: 'crash', vel: 0.11, grid: 'x...............' },
        leadHook: { inst: 'leadGuitar', vel: 0.18, gate: 0.92, notes: HOOK },
        leadVerse: { inst: 'leadGuitar', vel: 0.18, gate: 0.92, notes: '.4 B4:2 D5:2 E5:3+4 D5:3+4 | .4 E5:2 D5:2 B4:4+8 | .4 D5:2 F#5:3+4 E5:2 D5:3+4 | .4 C#5:2 B4:4+6 A4:3+4' },
        leadBridge: { inst: 'leadGuitar', vel: 0.18, gate: 0.92, notes: 'E5:5+6 D5:2 B4:6+8 | F#5:5+6 E5:2 C#5:6+8 | G5:5+6 F#5:2 D5:6+8 | F#5:4 E5:4 C#5:6+8' },
        leadFinalSub: { inst: 'organ', vel: 0.048, gate: 0.9, notes: '.2 D4:2 F#4:3+4 E4:2 D4:3+4 B3:2 | .2 E4:3+4 D4:2 B3:4+6 D4:2 | .2 D4:2 F#4:3+4 A4:3+4 F#4:3+4 | E4:3+4 D4:2 C#4:3+4 B3:5+6' },
        guitarFills: { inst: 'bluesFill', vel: 0.17, gate: 0.94, notes: '.12 F#4:2 A4:2 | .12 B4:2 G#4:2 | .12 F#4:2 A4:2 | .12 F#4:2 A4:2' },
        horns: { inst: 'horn', vel: 0.095, notes: '[B4,F#4]:3+16 | [E5,B4]:3+16 | [D5,A4]:3+16 | [C#5,G#4]:3+16' },
      },
      sections: [
        { name: 'hookIntro', bars: 4, tracks: ['bassMain', 'skankChorus', 'bubbleMain', 'epianoMain', 'drumsOneDrop', 'chorusKickAdd', 'leadHook', 'guitarFills', 'horns', { pattern: 'crashHit', fromBar: 0, toBar: 1 }, { pattern: 'dubFill', fromBar: 3, toBar: 4 }] },
        { name: 'verseA', bars: 4, tracks: ['bassMain', 'skankMain', 'drumsOneDrop', 'leadVerse', { pattern: 'dubFill', fromBar: 3, toBar: 4 }] },
        { name: 'verseB', bars: 4, tracks: ['bassMain', 'skankMain', 'bubbleMain', 'drumsOneDrop', 'leadVerse', 'guitarFills', { pattern: 'dubFill', fromBar: 3, toBar: 4 }] },
        { name: 'chorusA', bars: 4, tracks: ['bassMain', 'skankChorus', 'bubbleMain', 'epianoMain', 'drumsOneDrop', 'chorusKickAdd', 'leadHook', 'guitarFills', 'horns', { pattern: 'crashHit', fromBar: 0, toBar: 1 }, { pattern: 'dubFill', fromBar: 3, toBar: 4 }] },
        { name: 'bridge', bars: 4, tracks: ['bassBridge', 'skankBridge', 'bubbleBridge', 'epianoBridge', { pattern: 'drumsOneDrop', fromBar: 2, toBar: 4 }, 'leadBridge', 'guitarFills', { pattern: 'dubFill', fromBar: 3, toBar: 4 }] },
        { name: 'chorusFinal', bars: 4, tracks: ['bassMain', 'skankChorus', 'bubbleMain', 'epianoMain', 'drumsOneDrop', 'chorusKickAdd', 'leadHook', 'leadFinalSub', 'guitarFills', 'horns', { pattern: 'crashHit', fromBar: 0, toBar: 1 }, { pattern: 'dubFill', fromBar: 3, toBar: 4 }] },
      ],
    },
  });
}(typeof window !== 'undefined' ? window : globalThis));
