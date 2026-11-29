(function (rootScope) {
  'use strict';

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
    synthesisSummary: 'String-score DSP kernel: 12-bar E7 quick-change shuffle, boogie guitar, walking bass, stop-time breaks, Green Bullet harmonica, bent lead guitar, barrelhouse piano',
    reverbSend: 0.26,
    delaySend: 0.08,
    instruments: {
      bass: {
        source: { type: 'karplus', brightness: 0.14 },
        env: { attack: 0.004, holdRatio: 0.7, sustainRatio: 0.85, release: 0.12 },
        bus: 'dry',
      },
      rhythmGuitar: {
        source: { type: 'karplus', brightness: 0.66 },
        chain: [
          { type: 'shaper', drive: 8.5, curve: 'overdrive' },
          { type: 'filter', filterType: 'lowpass', freq: 2600, qFactor: 0.8 },
          { type: 'filter', filterType: 'peaking', freq: 1150, qFactor: 1.2, gainDb: 3.5 },
        ],
        busGain: 0.28,
        env: { attack: 0.005, holdRatio: 0.72, sustainRatio: 0.9, release: 0.14 },
        bus: 'wet',
        pan: -0.34,
      },
      leadGuitar: {
        source: { type: 'osc', wave: 'sawtooth', mainMix: 0.42, bodyWave: 'triangle', bodyMix: 0.58, bodyRatio: 1.002 },
        layer: { type: 'karplus', brightness: 0.78, gain: 0.65, endGain: 0.05, decay: 0.14, maxDur: 0.28 },
        vib: { rate: 5.6, startDepth: 0, depthRatio: 0.009, ramp: 0.24 },
        chain: [
          { type: 'shaper', drive: 8.0, curve: 'overdrive' },
          { type: 'filter', filterType: 'lowpass', freq: 2600, qFactor: 0.85 },
          { type: 'filter', filterType: 'peaking', freq: 1180, qFactor: 1.2, gainDb: 4.2 },
        ],
        busGain: 0.22,
        env: { attack: 0.008, holdRatio: 0.65, sustainRatio: 0.78, release: 0.09 },
        bus: 'delay',
        pan: 0.24,
      },
      harp: {
        source: { type: 'periodic', harmonics: [0, 1.0, 0.42, 0.88, 0.28, 0.56, 0.20, 0.34, 0.12, 0.20, 0, 0.11, 0, 0.06] },
        layer: { type: 'noise', filter: { filterType: 'bandpass', freq: 1800, qFactor: 2.0 }, gain: 0.06, endGain: 0.012, decay: 0.09 },
        vib: { rate: 5.8, startDepth: 0.2, depthRatio: 0.011, ramp: 0.16 },
        trem: { rate: 5.8, depth: 0.18, ramp: 0.18 },
        chain: [
          { type: 'shaper', drive: 7.5, curve: 'overdrive' },
          { type: 'filter', filterType: 'highpass', freq: 340 },
          { type: 'filter', filterType: 'peaking', freq: 1220, qFactor: 1.6, gainDb: 6.5 },
          { type: 'filter', filterType: 'lowpass', freq: 2750, qFactor: 0.9 },
        ],
        busGain: 0.22,
        env: { attack: 0.032, holdRatio: 0.78, sustainRatio: 0.88, release: 0.05 },
        bus: 'wet',
        pan: -0.14,
      },
      piano: {
        source: { type: 'fm', modRatio: 2.0, modIndexPeak: 2.2, modDecay: 0.09 },
        env: { attack: 0.005, holdRatio: 0.6, sustainRatio: 0.7, release: 0.06 },
        bus: 'wet',
        pan: 0.36,
      },
      kick: {
        source: { type: 'osc', wave: 'sine', startHz: 128, endHz: 44, pitchDecay: 0.065 },
        env: { attack: 0.003, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.20,
        bus: 'dry',
      },
      snare: {
        source: { type: 'noise', gain: 0.85 },
        layer: { type: 'tone', wave: 'triangle', startHz: 188, endHz: 118, gain: 0.55, decay: 0.08, bypassChain: true },
        chain: [{ type: 'filter', filterType: 'highpass', freq: 1750 }],
        env: { attack: 0.002, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.16,
        bus: 'wet',
      },
      tom: {
        source: { type: 'osc', wave: 'sine', startHz: 140, endHz: 76, pitchDecay: 0.12 },
        env: { attack: 0.003, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.18,
        bus: 'wet',
        pan: 0.22,
      },
      ride: {
        source: { type: 'metal', ratios: [263, 400, 421, 474, 587, 845], multiplier: 6.8, clusterGain: 0.14 },
        chain: [{ type: 'filter', filterType: 'bandpass', freq: 5800, qFactor: 1.4 }, { type: 'filter', filterType: 'highpass', freq: 3200 }],
        env: { attack: 0.003, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.24,
        bus: 'wet',
        pan: 0.28,
      },
      crash: {
        source: { type: 'noise', loop: true },
        chain: [{ type: 'filter', filterType: 'highpass', freq: 4500 }],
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
            { inst: 'kick', vel: 0.46, softVel: 0.28, grid: 'x.......x....... | x.......x.....o.' },
            { inst: 'snare', vel: 0.30, ghostVel: 0.075, ghostDurSec: 0.09, grid: '....x.g.....x.g. | ....x.g.....x.g.' },
            { inst: 'ride', vel: 0.11, durSec: 0.28, softVel: 0.075, softDurSec: 0.16, grid: 'x...x.o.x...x.o. | x...x.o.x...x.o.' },
          ],
        },
        drumsStopTime: {
          tracks: [
            { inst: 'kick', vel: 0.46, grid: 'x...............' },
            { inst: 'snare', vel: 0.30, grid: 'x...............' },
            { inst: 'ride', vel: 0.11, durSec: 0.28, grid: 'x...............' },
          ],
        },
        turnFill: {
          tracks: [
            { inst: 'snare', vel: 0.28, durSec: 0.15, softVel: 0.24, softDurSec: 0.13, grid: '............x.o.' },
            { inst: 'tom', vel: 0.25, durSec: 0.18, grid: '..............x.' },
            { inst: 'kick', vel: 0.36, durSec: 0.18, grid: '...............x' },
          ],
        },
        crashHit: { inst: 'crash', vel: 0.13, grid: 'x...............' },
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
        harpHead: {
          inst: 'harp',
          vel: 0.19,
          gate: 0.94,
          notes:
            'G4>G#4:4 .2 B4:2 D5>E5~0.14:4 .2 D5:2 | ' +
            'C5>C#5:4 .2 B4:2 A4:4 .2 G4:2 | ' +
            'G4>G#4~0.14:6 .2 E4:6 .2 | ' +
            '.8 G4>G#4~0.10:2 B4:2 D5:4 | ' +
            'E5:4 .2 D5:2 C5>C#5~0.14:6 .2 | ' +
            'D5>E5~0.16:6 .2 D5:2 B4:2 A4:4 | ' +
            'G4>G#4~0.14:6 .2 E4:6 .2 | ' +
            '.8 B4:2 D5:2 D#5>E5:4 | ' +
            'F#5:4 .2 E5:2 D5>D#5:6 .2 | ' +
            'E5:4 .2 D5:2 C5>C#5:4 .2 B4:2 | ' +
            'G4>G#4:4 .2 E4:4 .6 | ' +
            'B4:4 .2 D5>D#5~0.14:6 .4',
        },
        verseGuitar: {
          inst: 'leadGuitar',
          vel: 0.20,
          gate: 0.94,
          notes:
            '.4 G4>G#4~0.10:2 B4:2 D5>E5~0.14:4 B4:2 .2 | ' +
            '.4 C5>C#5:4 A4:2 G4>G#4~0.10:4 .2 | ' +
            '.4 G4>G#4:2 B4:2 D5:4 B4:2 .2 | ' +
            '.4 A4>B4:4 G4>G#4:4 E4:4 | ' +
            'D5>E5~0.14:4 .2 C5>C#5~0.10:2 A4:4 .2 G4:2 | ' +
            'A4>B4~0.14:4 .2 C5>C#5:4 .2 A4:4 | ' +
            'G4>G#4:4 .2 E4:4 .6 | .16 | ' +
            'D5>D#5~0.14:4 .2 B4:2 E5:4 D5:4 | ' +
            'C5>C#5~0.14:4 .2 A4:2 G4>G#4:4 .4 | ' +
            'E4:4 .12 | ' +
            'B4:2 D5>D#5:4 .2 E5:4 .4',
        },
        verseHarpAnswer: {
          inst: 'harp',
          vel: 0.16,
          gate: 0.94,
          notes:
            '.14 E4:2 | .14 E4:2 | .16 | .16 | .16 | .16 | ' +
            '.12 G4>G#4:4 | .2 B4:4 .2 D5>E5~0.14:6 .2 | ' +
            '.16 | .16 | .6 G4>G#4:4 .2 E4:4 | .16',
        },
        finalGuitar: {
          inst: 'leadGuitar',
          vel: 0.20,
          gate: 0.94,
          notes:
            'D5>E5~0.14:4 .2 G5>G#5~0.14:4 .2 E5:4 | ' +
            'G5>G#5:4 .2 E5:2 D5:4 C5>C#5:4 | .16 | .16 | ' +
            'G5>A5~0.16:6 .2 G5:2 E5:2 D5:4 | ' +
            'C5>C#5~0.14:4 .2 E5:4 .2 D5:4 | .16 | .16 | ' +
            'A5>B5~0.16:6 .2 A5:2 F#5:2 D#5:4 | ' +
            'G5>A5~0.14:4 .2 E5:2 C5>C#5~0.14:6 .2 | ' +
            'E5:4 D5:4 C#5:4 C5:4 | ' +
            'B4:4 .2 D5>D#5~0.14:6 .4',
        },
        finalHarp: {
          inst: 'harp',
          vel: 0.19,
          gate: 0.94,
          notes:
            '.16 | .16 | ' +
            'D5>E5~0.14:4 .2 D5:2 B4:4 .2 G4>G#4:2 | ' +
            '.4 B4:4 .2 D5>E5~0.14:6 | ' +
            '.16 | .16 | ' +
            'D5>E5~0.14:6 .2 D5:2 B4:2 G4>G#4~0.14:4 | ' +
            '.6 B4:2 D5>E5~0.14:6 .2 | ' +
            '.16 | .16 | .16 | ' +
            '.4 B4:2 .2 D5>D#5~0.14:6 .2',
        },
      },
      sections: [
        {
          name: 'hookIntro',
          bars: 12,
          tracks: [
            'drumsShuffle', 'bassWalk12', 'boogie12', 'pianoComp12', 'harpHead',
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
            'verseGuitar', 'verseHarpAnswer',
            { pattern: 'crashHit', fromBar: 0, toBar: 1 },
            { pattern: 'crashHit', fromBar: 4, toBar: 5 },
            { pattern: 'turnFill', fromBar: 11, toBar: 12 },
          ],
        },
        {
          name: 'chorusFinal',
          bars: 12,
          tracks: [
            'drumsShuffle', 'bassWalk12', 'boogie12', 'pianoComp12', 'finalGuitar', 'finalHarp',
            { pattern: 'crashHit', fromBar: 0, toBar: 1 },
            { pattern: 'crashHit', fromBar: 8, toBar: 9 },
            { pattern: 'turnFill', fromBar: 11, toBar: 12 },
          ],
        },
      ],
    },
  });
}(typeof window !== 'undefined' ? window : globalThis));
