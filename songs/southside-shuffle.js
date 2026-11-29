(function (rootScope) {
  'use strict';

  const ORGAN_HARM = [0, 1.0, 0.85, 0.65, 0.35, 0, 0.22, 0, 0.14];
  const E7 = '[E3,G#3,B3,D4]';
  const A7 = '[A3,C#4,E4,G4]';
  const B7 = '[B3,D#4,F#4,A4]';
  const BOOGIE_E = '[E2,B2]:2@0.125 [E2,B2]:1.1+2@0.085 [E2,C#3]:2@0.125 [E2,C#3]:1.1+2@0.085 [E2,D3]:2@0.125 [E2,C#3]:1.1+2@0.085 [E2,B2]:2@0.125 [E2,C#3]:1.1+2@0.085';
  const BOOGIE_A = '[A2,E3]:2@0.125 [A2,E3]:1.1+2@0.085 [A2,F#3]:2@0.125 [A2,F#3]:1.1+2@0.085 [A2,G3]:2@0.125 [A2,F#3]:1.1+2@0.085 [A2,E3]:2@0.125 [A2,F#3]:1.1+2@0.085';
  const BOOGIE_B = '[B2,F#3]:2@0.125 [B2,F#3]:1.1+2@0.085 [B2,G#3]:2@0.125 [B2,G#3]:1.1+2@0.085 [B2,A3]:2@0.125 [B2,G#3]:1.1+2@0.085 [B2,F#3]:2@0.125 [B2,G#3]:1.1+2@0.085';
  const TURN_10 = '[E4,E3]:1.6+2@0.13 [E4,E3]:1.6+2@0.08 [E4,D3]:1.6+2@0.13 [E4,D3]:1.6+2@0.08 [E4,C#3]:1.6+2@0.13 [E4,C#3]:1.6+2@0.08 [E4,C3]:1.6+2@0.13 [E4,C3]:1.6+2@0.08';
  const TURN_11 = '[B2,D#3,F#3,A3]:2.2+6@0.085 [B2,D#3,F#3,A3]:2.2+6@0.085 [B2,D#3,F#3,A3]:2.2+4@0.085';

  rootScope.AudioEngine.registerSong({
    id: 'southside-shuffle',
    title: 'Southside Shuffle',
    style: 'Chicago Blues Shuffle',
    keyLabel: 'E7',
    synthesisSummary: 'String-score DSP kernel: 116 BPM 12-bar E7 shuffle, combo-cab electric rhythm guitar, stretched sustained-bend lead guitar with blooming vibrato, soft-clipped Karplus electric bass, warm Hammond organ, mellowed piano, modal acoustic drums',
    metrics: { engineHash: '22863c06', songHash: 'bed26378', integratedLufs: -8.1, maxMomentaryLufs: -5.5, spectrum: [47, 51, 53, 57, 75, 89, 96, 99, 100, 95, 97, 91, 98, 92, 92, 92, 83, 77, 72, 69, 67, 60, 42, 26, 17, 16, 13, 11, 10, 7, 3] },
    reverbSend: 0.24,
    delaySend: 0.08,
    instruments: {
      bass: {
        source: { type: 'karplus', brightness: 0.16 },
        chain: [
          { type: 'shaper', drive: 1.3, curve: 'softClip' },
          { type: 'filter', filterType: 'highpass', freq: 42 },
          { type: 'filter', filterType: 'peaking', freq: 110, qFactor: 1.0, gainDb: 2.0 },
          { type: 'filter', filterType: 'lowpass', freq: 520, freqEnd: 240, qFactor: 0.8 },
        ],
        busGain: 0.88,
        env: { attack: 0.004, holdRatio: 0.72, sustainRatio: 0.88, release: 0.08 },
        bus: 'dry',
      },
      rhythmGuitar: {
        source: { type: 'karplus', brightness: 0.56 },
        chain: [
          { type: 'shaper', drive: 4.5, curve: 'overdrive' },
          { type: 'filter', filterType: 'highpass', freq: 95 },
          { type: 'filter', filterType: 'peaking', freq: 180, qFactor: 1.1, gainDb: 3.0 },
          { type: 'filter', filterType: 'peaking', freq: 550, qFactor: 1.0, gainDb: 2.0 },
          { type: 'filter', filterType: 'lowpass', freq: 2400, qFactor: 0.8 },
          { type: 'filter', filterType: 'lowpass', freq: 2400, qFactor: 0.8 },
        ],
        busGain: 0.17,
        env: { attack: 0.005, holdRatio: 0.70, sustainRatio: 0.86, release: 0.10 },
        bus: 'wet',
        pan: -0.34,
      },
      leadGuitar: {
        source: { type: 'osc', wave: 'sawtooth', mainMix: 0.40, bodyWave: 'triangle', bodyMix: 0.60, bodyRatio: 1.002 },
        layer: { type: 'karplus', brightness: 0.72, gain: 0.60, endGain: 0.04, decay: 0.13, maxDur: 0.26 },
        vib: { rate: 5.2, startDepth: 0, depthRatio: 0.014, ramp: 0.32 },
        chain: [
          { type: 'shaper', drive: 5.5, curve: 'overdrive' },
          { type: 'filter', filterType: 'highpass', freq: 160 },
          { type: 'filter', filterType: 'peaking', freq: 620, qFactor: 1.0, gainDb: 3.0 },
          { type: 'filter', filterType: 'lowpass', freq: 2500, qFactor: 0.8 },
          { type: 'filter', filterType: 'lowpass', freq: 2500, qFactor: 0.8 },
        ],
        busGain: 0.21,
        env: { attack: 0.008, holdRatio: 0.78, sustainRatio: 0.86, release: 0.16 },
        bus: 'delay',
        pan: 0.24,
      },
      organ: {
        source: { type: 'periodic', harmonics: ORGAN_HARM, detuneCents: [-3.5, 3.5], mainMix: 0.5 },
        vib: { rate: 6.2, startDepth: 0.15, depthRatio: 0.0045, ramp: 0.14 },
        trem: { rate: 6.2, depth: 0.14, ramp: 0.12 },
        chain: [
          { type: 'shaper', drive: 2.0, curve: 'softClip' },
          { type: 'filter', filterType: 'highpass', freq: 190 },
          { type: 'filter', filterType: 'lowpass', freq: 2400, qFactor: 0.7 },
        ],
        busGain: 0.38,
        env: { attack: 0.008, holdRatio: 0.85, sustainRatio: 0.92, release: 0.045 },
        bus: 'wet',
        pan: -0.14,
      },
      piano: {
        source: { type: 'fm', modRatio: 1.5, modIndexPeak: 1.4, modDecay: 0.35 },
        chain: [
          { type: 'filter', filterType: 'highpass', freq: 200 },
          { type: 'filter', filterType: 'lowpass', freq: 2400, qFactor: 0.7 },
        ],
        busGain: 0.68,
        env: { attack: 0.006, holdRatio: 0.65, sustainRatio: 0.76, release: 0.07 },
        bus: 'wet',
        pan: 0.36,
      },
      kick: {
        source: {
          type: 'modal',
          startHz: 52,
          pitchDrop: 1.25,
          pitchDropSec: 0.035,
          modes: [
            { ratio: 1.0, gain: 1.0, decay: 0.17 },
            { ratio: 1.62, gain: 0.34, decay: 0.065 },
            { ratio: 2.45, gain: 0.16, decay: 0.028 },
          ],
          exciterMix: 0.36,
          exciterSec: 0.009,
          exciterBright: 0.55,
        },
        env: { attack: 0.002, holdRatio: 0, release: 0.015 },
        defaultDurSec: 0.21,
        bus: 'dry',
      },
      snare: {
        source: {
          type: 'modal',
          startHz: 186,
          pitchDrop: 0.22,
          pitchDropSec: 0.022,
          modes: [
            { ratio: 1.0, gain: 0.90, decay: 0.095 },
            { ratio: 1.59, gain: 0.52, decay: 0.068 },
            { ratio: 2.14, gain: 0.28, decay: 0.042 },
            { ratio: 2.76, gain: 0.15, decay: 0.026 },
          ],
          exciterMix: 0.32,
          exciterSec: 0.010,
          exciterBright: 0.75,
        },
        layer: {
          type: 'noise',
          filter: { filterType: 'highpass', freq: 1800, qFactor: 0.9 },
          gain: 0.68,
          endGain: 0.015,
          decay: 0.13,
        },
        env: { attack: 0.002, holdRatio: 0, release: 0.015 },
        defaultDurSec: 0.18,
        bus: 'wet',
      },
      tom: {
        source: {
          type: 'modal',
          startHz: 118,
          pitchDrop: 0.45,
          pitchDropSec: 0.045,
          modes: [
            { ratio: 1.0, gain: 1.0, decay: 0.20 },
            { ratio: 1.59, gain: 0.44, decay: 0.11 },
            { ratio: 2.14, gain: 0.20, decay: 0.06 },
          ],
          exciterMix: 0.26,
          exciterSec: 0.010,
          exciterBright: 0.55,
        },
        env: { attack: 0.002, holdRatio: 0, release: 0.015 },
        defaultDurSec: 0.21,
        bus: 'wet',
        pan: 0.22,
      },
      ride: {
        source: { type: 'metal', ratios: [263, 400, 421, 474, 587, 845], multiplier: 6.8, clusterGain: 0.13 },
        chain: [{ type: 'filter', filterType: 'bandpass', freq: 5200, qFactor: 1.3 }, { type: 'filter', filterType: 'highpass', freq: 3000 }],
        env: { attack: 0.003, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.24,
        bus: 'wet',
        pan: 0.28,
      },
      crash: {
        source: { type: 'noise', loop: true },
        chain: [{ type: 'filter', filterType: 'highpass', freq: 4200 }],
        env: { attack: 0.004, holdRatio: 0, release: 0.02 },
        defaultDurSec: 1.35,
        bus: 'wet',
        pan: -0.24,
      },
    },
    score: {
      bpm: 116,
      swing: 0.0,
      eighthSwing: 0.667,
      jitterSeconds: 0.004,
      patterns: {
        drumsShuffle: {
          tracks: [
            { inst: 'kick', vel: 0.48, softVel: 0.28, grid: 'x.......x....... | x.......x.....o.' },
            { inst: 'snare', vel: 0.30, ghostVel: 0.075, ghostDurSec: 0.09, grid: '....x.g.....x.g. | ....x.g.....x.g.' },
            { inst: 'ride', vel: 0.095, durSec: 0.28, softVel: 0.065, softDurSec: 0.16, grid: 'x...x.o.x...x.o. | x...x.o.x...x.o.' },
          ],
        },
        drumsStopTime: {
          tracks: [
            { inst: 'kick', vel: 0.48, grid: 'x...............' },
            { inst: 'snare', vel: 0.30, grid: 'x...............' },
            { inst: 'ride', vel: 0.095, durSec: 0.28, grid: 'x...............' },
          ],
        },
        turnFill: {
          tracks: [
            { inst: 'snare', vel: 0.28, durSec: 0.15, softVel: 0.24, softDurSec: 0.13, grid: '............x.o.' },
            { inst: 'tom', vel: 0.26, durSec: 0.18, grid: '..............x.' },
            { inst: 'kick', vel: 0.38, durSec: 0.18, grid: '...............x' },
          ],
        },
        crashHit: { inst: 'crash', vel: 0.12, grid: 'x...............' },
        bassWalk12: {
          inst: 'bass',
          vel: 0.34,
          notes:
            'E2:3.4+4@0.42 G#2:3.4+4 B2:3.4+4 C#3:3.4+2 C#3:1.5+2@0.24 | ' +
            'A2:3.4+4@0.42 C#3:3.4+4 E3:3.4+4 F#3:3.4+2 F#3:1.5+2@0.24 | ' +
            'E2:3.4+4@0.42 G#2:3.4+4 B2:3.4+4 C#3:3.4+2 C#3:1.5+2@0.24 | ' +
            'D3:3.4+4@0.42 C#3:3.4+4 B2:3.4+4 G#2:3.4+2 G#2:1.5+2@0.24 | ' +
            'A2:3.4+4@0.42 C#3:3.4+4 E3:3.4+4 F#3:3.4+2 F#3:1.5+2@0.24 | ' +
            'A2:3.4+4@0.42 G2:3.4+4 F#2:3.4+4 F2:3.4+2 F2:1.5+2@0.24 | ' +
            'E2:3.4+4@0.42 G#2:3.4+4 B2:3.4+4 C#3:3.4+2 C#3:1.5+2@0.24 | ' +
            'E2:3.4+4@0.42 G#2:3.4+4 Bb2:3.4+4 B2:3.4+2 B2:1.5+2@0.24 | ' +
            'B2:3.4+4@0.42 D#3:3.4+4 F#3:3.4+4 E3:3.4+2 E3:1.5+2@0.24 | ' +
            'A2:3.4+4@0.42 G#2:3.4+4 G2:3.4+4 F#2:3.4+2 F#2:1.5+2@0.24 | ' +
            'E2:3.4+4@0.42 D2:3.4+4 C#2:3.4+4 C2:3.4+2 C2:1.5+2@0.24 | ' +
            'B1:3.4+4@0.42 D2:3.4+4 D#2:3.4+4 E2:3.4+2 E2:1.5+2@0.24',
        },
        bassStop4: {
          inst: 'bass',
          vel: 0.42,
          notes: 'E2:3.4+16 | A2:3.4+16 | E2:3.4+16 | D3:3.4+16',
        },
        boogie12: {
          inst: 'rhythmGuitar',
          strum: 0.006,
          notes: [BOOGIE_E, BOOGIE_A, BOOGIE_E, BOOGIE_E, BOOGIE_A, BOOGIE_A, BOOGIE_E, BOOGIE_E, BOOGIE_B, BOOGIE_A, TURN_10, TURN_11].join(' | '),
        },
        boogieStop4: {
          inst: 'rhythmGuitar',
          strum: 0.006,
          vel: 0.125,
          notes: '[E2,B2]:2+16 | [A2,E3]:2+16 | [E2,B2]:2+16 | [E2,B2]:2+16',
        },
        pianoComp12: {
          inst: 'piano',
          strum: 0.005,
          notes: [
            'G3/G#3:2.2+4@0.075 ' + E7 + ':1.8+2@0.068 ' + E7 + ':1.1+6@0.044 ' + E7 + ':1.8+2@0.068 ' + E7 + ':1.1+2@0.044',
            'C4/C#4:2.2+4@0.075 ' + A7 + ':1.8+2@0.068 ' + A7 + ':1.1+6@0.044 ' + A7 + ':1.8+2@0.068 ' + A7 + ':1.1+2@0.044',
            'G3/G#3:2.2+4@0.075 ' + E7 + ':1.8+2@0.068 ' + E7 + ':1.1+6@0.044 ' + E7 + ':1.8+2@0.068 ' + E7 + ':1.1+2@0.044',
            'G3/G#3:2.2+4@0.075 ' + E7 + ':1.8+2@0.068 ' + E7 + ':1.1+6@0.044 ' + E7 + ':1.8+2@0.068 ' + E7 + ':1.1+2@0.044',
            'C4/C#4:2.2+4@0.075 ' + A7 + ':1.8+2@0.068 ' + A7 + ':1.1+6@0.044 ' + A7 + ':1.8+2@0.068 ' + A7 + ':1.1+2@0.044',
            'C4/C#4:2.2+4@0.075 ' + A7 + ':1.8+2@0.068 ' + A7 + ':1.1+6@0.044 ' + A7 + ':1.8+2@0.068 ' + A7 + ':1.1+2@0.044',
            'G3/G#3:2.2+4@0.075 ' + E7 + ':1.8+2@0.068 ' + E7 + ':1.1+6@0.044 ' + E7 + ':1.8+2@0.068 ' + E7 + ':1.1+2@0.044',
            'G3/G#3:2.2+4@0.075 ' + E7 + ':1.8+2@0.068 ' + E7 + ':1.1+6@0.044 ' + E7 + ':1.8+2@0.068 ' + E7 + ':1.1+2@0.044',
            'D4/D#4:2.2+4@0.075 ' + B7 + ':1.8+2@0.068 ' + B7 + ':1.1+6@0.044 ' + B7 + ':1.8+2@0.068 ' + B7 + ':1.1+2@0.044',
            'C4/C#4:2.2+4@0.075 ' + A7 + ':1.8+2@0.068 ' + A7 + ':1.1+6@0.044 ' + A7 + ':1.8+2@0.068 ' + A7 + ':1.1+2@0.044',
            'G3/G#3:2.2+4@0.075 ' + E7 + ':1.8+2@0.068 ' + E7 + ':1.1+6@0.044 ' + E7 + ':1.8+2@0.068 ' + E7 + ':1.1+2@0.044',
            'D4/D#4:2.2+4@0.075 ' + B7 + ':1.8+2@0.068 ' + B7 + ':1.1+6@0.044 ' + B7 + ':1.8+2@0.068 ' + B7 + ':1.1+2@0.044',
          ].join(' | '),
        },
        pianoStop4: {
          inst: 'piano',
          strum: 0.005,
          vel: 0.068,
          notes: E7 + ':1.8+16 | ' + A7 + ':1.8+16 | ' + E7 + ':1.8+16 | ' + E7 + ':1.8+16',
        },
        organHead: {
          inst: 'organ',
          vel: 0.19,
          gate: 0.94,
          notes:
            'G4/G#4:4 .2 B4:2 D5/E5:4 .2 D5:2 | ' +
            'C5/C#5:4 .2 B4:2 A4:4 .2 G4:2 | ' +
            'G4/G#4:6 .2 E4:6 .2 | ' +
            '.8 G4/G#4:2 B4:2 D5:4 | ' +
            'E5:4 .2 D5:2 C5/C#5:6 .2 | ' +
            'D5/E5:6 .2 D5:2 B4:2 A4:4 | ' +
            'G4/G#4:6 .2 E4:6 .2 | ' +
            '.8 B4:2 D5:2 D#5/E5:4 | ' +
            'F#5:4 .2 E5:2 D5/D#5:6 .2 | ' +
            'E5:4 .2 D5:2 C5/C#5:4 .2 B4:2 | ' +
            'G4/G#4:4 .2 E4:4 .6 | ' +
            'B4:4 .2 D5/D#5:6 .4',
        },
        verseGuitar: {
          inst: 'leadGuitar',
          vel: 0.21,
          gate: 0.96,
          notes:
            '.4 G4>A4~0.20:2 B4:2 D5>E5~0.28:8 | ' +
            '.4 C5>C#5~0.24:6 A4:6 | ' +
            '.4 G4>G#4~0.22:4 B4>D5~0.28:8 | ' +
            '.4 A4>B4~0.26:6 G4>G#4~0.20:6 | ' +
            'D5>E5~0.30:8 .2 C5>C#5~0.22:6 | ' +
            'A4>B4~0.28:8 .2 A4:6 | ' +
            'G4>G#4~0.24:6 E4:8 .2 | .16 | ' +
            'D5>D#5~0.28:6 .2 E5>F#5~0.30:8 | ' +
            'C5>C#5~0.26:6 .2 A4:4 G4>G#4~0.20:4 | ' +
            'E4:10 .6 | ' +
            'B4:2 D5>D#5~0.26:6 E5:6 .2',
        },
        verseOrganAnswer: {
          inst: 'organ',
          vel: 0.16,
          gate: 0.94,
          notes:
            '.14 E4:2 | .14 E4:2 | .16 | .16 | .16 | .16 | ' +
            '.12 G4/G#4:4 | .2 B4:4 .2 D5/E5:6 .2 | ' +
            '.16 | .16 | .6 G4/G#4:4 .2 E4:4 | .16',
        },
        finalGuitar: {
          inst: 'leadGuitar',
          vel: 0.21,
          gate: 0.96,
          notes:
            'D5>E5~0.30:6 .2 G5>A5~0.34:8 | ' +
            'G5>G#5~0.26:6 E5:4 C5>C#5~0.24:6 | .16 | .16 | ' +
            'G5>A5~0.34:10 .2 E5:4 | ' +
            'C5>C#5~0.26:6 .2 D5>E5~0.30:8 | .16 | .16 | ' +
            'A5>B5~0.36:10 .2 F#5:4 | ' +
            'G5>A5~0.32:8 E5:2 C5>C#5~0.26:6 | ' +
            'E5:4 D5:4 C#5:4 C5:4 | ' +
            'B4:4 .2 D5>D#5~0.32:10',
        },
        finalOrgan: {
          inst: 'organ',
          vel: 0.19,
          gate: 0.94,
          notes:
            '.16 | .16 | ' +
            'D5/E5:4 .2 D5:2 B4:4 .2 G4/G#4:2 | ' +
            '.4 B4:4 .2 D5/E5:6 | ' +
            '.16 | .16 | ' +
            'D5/E5:6 .2 D5:2 B4:2 G4/G#4:4 | ' +
            '.6 B4:2 D5/E5:6 .2 | ' +
            '.16 | .16 | .16 | ' +
            '.4 B4:2 .2 D5/D#5:6 .2',
        },
      },
      sections: [
        {
          name: 'hookIntro',
          bars: 12,
          tracks: [
            'drumsShuffle', 'bassWalk12', 'boogie12', 'pianoComp12', 'organHead',
            { pattern: 'crashHit', fromBar: 0, toBar: 1 },
            { pattern: 'turnFill', fromBar: 11, toBar: 12 },
          ],
        },
        {
          name: 'verseA',
          bars: 12,
          tracks: [
            { pattern: 'drumsStopTime', fromBar: 0, toBar: 4 },
            { pattern: 'drumsShuffle', fromBar: 4, toBar: 12 },
            { pattern: 'bassStop4', fromBar: 0, toBar: 4 },
            { pattern: 'bassWalk12', fromBar: 4, toBar: 12 },
            { pattern: 'boogieStop4', fromBar: 0, toBar: 4 },
            { pattern: 'boogie12', fromBar: 4, toBar: 12 },
            { pattern: 'pianoStop4', fromBar: 0, toBar: 4 },
            { pattern: 'pianoComp12', fromBar: 4, toBar: 12 },
            'verseGuitar', 'verseOrganAnswer',
            { pattern: 'crashHit', fromBar: 0, toBar: 1 },
            { pattern: 'crashHit', fromBar: 4, toBar: 5 },
            { pattern: 'turnFill', fromBar: 11, toBar: 12 },
          ],
        },
        {
          name: 'chorusFinal',
          bars: 12,
          tracks: [
            'drumsShuffle', 'bassWalk12', 'boogie12', 'pianoComp12', 'finalGuitar', 'finalOrgan',
            { pattern: 'crashHit', fromBar: 0, toBar: 1 },
            { pattern: 'crashHit', fromBar: 8, toBar: 9 },
            { pattern: 'turnFill', fromBar: 11, toBar: 12 },
          ],
        },
      ],
    },
  });
}(typeof window !== 'undefined' ? window : globalThis));
