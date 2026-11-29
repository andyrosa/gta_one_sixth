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
    id: 'kingston-crossroads',
    title: 'Kingston Crossroads',
    style: 'Roots-Rock Reggae',
    keyLabel: 'B minor',
    synthesisSummary: 'Roots-rock reggae with modal acoustic kick, snare, hardwood rimshot, and resonant dub toms alongside organ, skank guitar, warm bass, and clean lead',
    metrics: { engineHash: '22863c06', songHash: '332f11d8', integratedLufs: -8.6, maxMomentaryLufs: -3.6, spectrum: [48, 62, 67, 84, 95, 100, 98, 92, 92, 77, 65, 54, 51, 61, 54, 42, 58, 48, 44, 42, 43, 28, 21, 10, 3, 0, 0, 0, 0, 0, 0] },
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
        source: {
          type: 'modal',
          startHz: 54,
          pitchDrop: 0.65,
          pitchDropSec: 0.06,
          exciterSec: 0.009,
          exciterMix: 0.28,
          exciterBright: 0.30,
          modes: [
            { ratio: 1.0, gain: 1.0, decay: 0.22 },
            { ratio: 1.59, gain: 0.38, decay: 0.11 },
            { ratio: 2.14, gain: 0.20, decay: 0.07 },
            { ratio: 2.65, gain: 0.10, decay: 0.04 },
          ],
        },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 320, qFactor: 0.8 }],
        env: { attack: 0.002, holdRatio: 0.6, sustainRatio: 0.9, release: 0.05 },
        defaultDurSec: 0.28,
        bus: 'dry',
      },
      snare: {
        source: {
          type: 'modal',
          startHz: 185,
          pitchDrop: 0.24,
          pitchDropSec: 0.05,
          exciterSec: 0.007,
          exciterMix: 0.44,
          exciterBright: 0.62,
          modes: [
            { ratio: 1.0, gain: 0.95, decay: 0.13 },
            { ratio: 1.59, gain: 0.52, decay: 0.09 },
            { ratio: 2.29, gain: 0.30, decay: 0.06 },
            { ratio: 2.92, gain: 0.18, decay: 0.04 },
          ],
        },
        layer: {
          type: 'noise',
          filter: { filterType: 'highpass', freq: 1850 },
          gain: 0.55,
          endGain: 0.015,
          decay: 0.12,
        },
        env: { attack: 0.002, holdRatio: 0.5, sustainRatio: 0.8, release: 0.03 },
        defaultDurSec: 0.16,
        bus: 'wet',
      },
      rim: {
        source: {
          type: 'modal',
          startHz: 760,
          exciterSec: 0.004,
          exciterMix: 0.46,
          exciterBright: 0.60,
          modes: [
            { ratio: 1.0, gain: 1.0, decay: 0.048 },
            { ratio: 2.76, gain: 0.38, decay: 0.022 },
            { ratio: 4.18, gain: 0.18, decay: 0.012 },
          ],
        },
        env: { attack: 0.001, holdRatio: 0.5, sustainRatio: 0.8, release: 0.02 },
        defaultDurSec: 0.07,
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
        source: {
          type: 'modal',
          startHz: 108,
          pitchDrop: 0.48,
          pitchDropSec: 0.11,
          exciterSec: 0.008,
          exciterMix: 0.34,
          exciterBright: 0.40,
          modes: [
            { ratio: 1.0, gain: 1.0, decay: 0.24 },
            { ratio: 1.58, gain: 0.46, decay: 0.13 },
            { ratio: 2.13, gain: 0.24, decay: 0.08 },
            { ratio: 2.65, gain: 0.12, decay: 0.05 },
          ],
        },
        env: { attack: 0.002, holdRatio: 0.6, sustainRatio: 0.88, release: 0.06 },
        defaultDurSec: 0.28,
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
            { inst: 'kick', vel: 0.56, grid: '........x.......' },
            { inst: 'rim', vel: 0.34, grid: '........x.......' },
            { inst: 'snare', vel: 0.24, grid: '........x.......' },
            { inst: 'hat', vel: 0.042, accentVel: 0.068, softVel: 0.062, softDurSec: 0.17, grid: 'x.X.x.X.x.X.x.o.' },
            { inst: 'shaker', vel: 0.038, grid: 'x.x.x.x.x.x.x.x.' },
          ],
        },
        chorusKickAdd: {
          tracks: [
            { inst: 'kick', vel: 0.42, grid: 'x...............' },
            { inst: 'rim', vel: 0.16, grid: '..............x.' },
          ],
        },
        dubFill: {
          tracks: [
            { inst: 'rim', vel: 0.30, grid: '............x...' },
            { inst: 'snare', vel: 0.26, grid: '..............x.' },
            { inst: 'tom', vel: 0.36, grid: '...............x' },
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
