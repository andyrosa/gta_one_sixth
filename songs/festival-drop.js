(function (rootScope) {
  'use strict';

  const FSM = '[F#3,C#4,F#4,A4,C#5]';
  const DM = '[D3,A3,D4,F#4,A4]';
  const AM = '[A3,E4,A4,C#5,E5]';
  const EM = '[E3,B3,E4,G#4,B4]';
  const BM = '[B3,D4,F#4,A4,C#5]';
  const CSM = '[G#3,C#4,E4,G#4,C#5]';
  const CS7 = '[G#3,C#4,F4,G#4,C#5]';
  const PAD_MAIN = FSM + ':15.5+16 | ' + DM + ':15.5+16 | ' + AM + ':15.5+16 | ' + EM + ':15.5+16';
  const PAD_BRIDGE = BM + ':15.5+16 | ' + DM + ':15.5+16 | ' + CSM + ':15.5+16 | ' + CS7 + ':15.5+16';

  rootScope.AudioEngine.registerSong({
    id: 'festival-drop',
    title: 'Festival Drop',
    style: 'EDM / Progressive House',
    keyLabel: 'F# minor',
    synthesisSummary: 'String-score DSP kernel: piano breakdown, snare-roll build with noise riser, sidechain-pumped supersaw drop',
    metrics: { engineHash: '22863c06', songHash: '7bf0b7fe', integratedLufs: -11.0, maxMomentaryLufs: -8.5, spectrum: [77, 92, 98, 100, 100, 97, 94, 93, 88, 80, 76, 72, 73, 74, 70, 65, 66, 66, 63, 53, 51, 47, 42, 34, 24, 15, 11, 8, 6, 4, 2] },
    reverbSend: 0.36,
    delaySend: 0.24,
    instruments: {
      dropPad: {
        source: { type: 'osc', wave: 'sawtooth', detuneCents: [-13, 0, 13] },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 2800, qFactor: 1.3 }],
        env: { attack: 0.02, holdRatio: 0.75, sustainRatio: 0.85, release: 0.08 },
        bus: 'pump',
      },
      softPad: {
        source: { type: 'osc', wave: 'sawtooth', detuneCents: [-14, 0, 14] },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 1100, qFactor: 0.9 }],
        env: { attack: 0.35, holdRatio: 0.72, sustainRatio: 0.85, release: 0.10 },
        bus: 'wet',
      },
      bass: {
        source: { type: 'osc', wave: 'sawtooth', mainMix: 0.55, bodyWave: 'sine', bodyMix: 0.65, bodyRatio: 1.0 },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 1100, freqEnd: 260, qFactor: 2.0 }],
        env: { attack: 0.005, holdRatio: 0.65, sustainRatio: 0.85, release: 0.04 },
        bus: 'dry',
      },
      subPadBass: {
        source: { type: 'osc', wave: 'sawtooth', mainMix: 0.4, bodyWave: 'sine', bodyMix: 0.7, bodyRatio: 1.0 },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 260 }],
        env: { attack: 0.04, holdRatio: 0.75, sustainRatio: 0.85, release: 0.08 },
        bus: 'wet',
      },
      piano: {
        source: { type: 'fm', modRatio: 1, modIndexPeak: 1.4, modDecay: 0.5 },
        env: { attack: 0.005, holdRatio: 0.7, sustainRatio: 0.8, release: 0.08 },
        bus: 'wet',
        pan: -0.15,
      },
      pluck: {
        source: { type: 'karplus', brightness: 0.75 },
        env: { attack: 0.004, holdRatio: 0.7, sustainRatio: 0.85, release: 0.08 },
        bus: 'delay',
        pan: -0.15,
      },
      lead: {
        source: { type: 'osc', wave: 'sawtooth', detuneCents: [-10, 0, 10] },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 4000, qFactor: 1.4 }],
        env: { attack: 0.012, holdRatio: 0.72, sustainRatio: 0.85, release: 0.05 },
        bus: 'delay',
        pan: -0.1,
      },
      bell: {
        source: { type: 'fm', modRatio: 2, modIndexPeak: 1.8, modDecay: 0.25 },
        env: { attack: 0.01, holdRatio: 0.65, sustainRatio: 0.8, release: 0.06 },
        bus: 'delay',
        pan: 0.2,
      },
      riser: {
        source: { type: 'noise', loop: true },
        chain: [{ type: 'filter', filterType: 'bandpass', freq: 320, freqEnd: 3400, qFactor: 2.2 }],
        env: { attack: 3.2, holdRatio: 0, release: 0.1 },
        bus: 'wet',
      },
      kick: {
        source: { type: 'osc', wave: 'sine', startHz: 160, endHz: 45, pitchDecay: 0.06 },
        env: { attack: 0.003, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.22,
        bus: 'dry',
      },
      snare: {
        source: { type: 'noise', gain: 0.85 },
        layer: { type: 'tone', wave: 'triangle', startHz: 205, endHz: 120, gain: 0.5, decay: 0.07, bypassChain: true },
        chain: [{ type: 'filter', filterType: 'highpass', freq: 2000 }],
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
      },
      hat: {
        source: { type: 'metal', ratios: [263, 400, 421, 474, 587, 845], multiplier: 1, clusterGain: 1 },
        chain: [{ type: 'filter', filterType: 'bandpass', freq: 8500, qFactor: 1.1 }, { type: 'filter', filterType: 'highpass', freq: 6800 }],
        env: { attack: 0.002, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.12,
        bus: 'wet',
        pan: 0.24,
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
      jitterSeconds: 0.002,
      patterns: {
        dropPadMain: { inst: 'dropPad', vel: 0.05, notes: PAD_MAIN },
        softPadMain: { inst: 'softPad', vel: 0.035, notes: PAD_MAIN },
        softPadBridge: { inst: 'softPad', vel: 0.035, notes: PAD_BRIDGE },
        bassDrop: {
          inst: 'bass',
          vel: 0.24,
          gate: 0.92,
          notes:
            '.2 F#1 F#2 .2 F#1 F#2 .2 F#1 F#2 .2 F#1 F#2 | ' +
            '.2 D1 D2 .2 D1 D2 .2 D1 D2 .2 D1 D2 | ' +
            '.2 A1 A2 .2 A1 A2 .2 A1 A2 .2 A1 A2 | ' +
            '.2 E1 E2 .2 E1 E2 .2 E1 E2 .2 E1 E2',
        },
        bassSubMain: { inst: 'subPadBass', vel: 0.14, notes: 'F#1:14+16 | D1:14+16 | A1:14+16 | E1:14+16' },
        bassSubBridge: { inst: 'subPadBass', vel: 0.14, notes: 'B1:14+16 | D1:14+16 | C#2:14+16 | C#2:14+16' },
        pianoMain: {
          inst: 'piano',
          strum: 0.008,
          vel: 0.05,
          notes:
            FSM + ':5+6 ' + FSM + ':5+4 ' + FSM + ':5+6 | ' + DM + ':5+6 ' + DM + ':5+4 ' + DM + ':5+6 | ' +
            AM + ':5+6 ' + AM + ':5+4 ' + AM + ':5+6 | ' + EM + ':5+6 ' + EM + ':5+4 ' + EM + ':5+6',
        },
        pianoBridge: {
          inst: 'piano',
          strum: 0.008,
          vel: 0.05,
          notes:
            BM + ':5+6 ' + BM + ':5+4 ' + BM + ':5+6 | ' + DM + ':5+6 ' + DM + ':5+4 ' + DM + ':5+6 | ' +
            CSM + ':5+6 ' + CSM + ':5+4 ' + CSM + ':5+6 | ' + CS7 + ':5+6 ' + CS7 + ':5+4 ' + CS7 + ':5+6',
        },
        leadDrop: { inst: 'lead', vel: 0.115, gate: 0.94, notes: 'A5:3 C#6:3 E6:4 C#6:2 B5:4 | A5:3 C#6:3 D6:4 C#6:2 A5:4 | C#6:3 E6:3 F#6:4 E6:2 C#6:4 | B5:4 G#5:4 A5:4 B5:4' },
        bellFinal: { inst: 'bell', vel: 0.05, gate: 0.9, notes: 'A6:3 C#7:3 E7:4 C#7:2 B6:4 | A6:3 C#7:3 D7:4 C#7:2 A6:4 | C#7:3 E7:3 F#7:4 E7:2 C#7:4 | B6:4 G#6:4 A6:4 B6:4' },
        pluckVerse: { inst: 'pluck', vel: 0.10, notes: 'F#5:4+8 A5:4+8 | D5:4+8 F#5:4+8 | A5:4+8 C#6:4+8 | B5:4+8 G#5:4+8' },
        leadBridge: { inst: 'lead', vel: 0.07, notes: 'D6:6+8 C#6:6+8 | A5:6+8 D6:6+8 | C#6:6+8 E6:6+8 | F6:6+8 G#6:6+8' },
        drumsDrop: {
          tracks: [
            { inst: 'kick', vel: 0.50, duck: { bus: 'pump', depth: 0.75, release: 0.375 }, grid: 'x...x...x...x...' },
            { inst: 'snare', vel: 0.22, grid: '....x.......x...' },
            { inst: 'clap', vel: 0.16, grid: '....x.......x...' },
            { inst: 'hat', vel: 0.11, grid: '..x...x...x...x.' },
          ],
        },
        drumsVerseLight: {
          tracks: [
            { inst: 'kick', vel: 0.30, grid: 'x.......x.......' },
            { inst: 'hat', vel: 0.06, durSec: 0.06, grid: '..x...x...x...x.' },
          ],
        },
        buildRoll: {
          tracks: [
            { inst: 'kick', vel: 0.42, grid: 'x...x...x...x... | x...x...x...x... | x...x...x...x... | x...x...x...x...' },
            { inst: 'snare', vel: 0.18, durSec: 0.10, softVel: 0.11, accentVel: 0.28, grid: 'o...o...o...o... | o.o.o.o.x.x.x.x. | xxxxxxxxxxxxxxxx | xxxxxxxxXXXXXXXX' },
          ],
        },
        riser4Bar: { inst: 'riser', vel: 0.16, dur: 64, grid: 'x............... | ................ | ................ | ................' },
        riser2Bar: { inst: 'riser', vel: 0.14, dur: 32, grid: 'x............... | ................' },
        edmFill: { inst: 'snare', vel: 0.24, softVel: 0.16, accentVel: 0.32, grid: '............ooxX' },
        crashHit: { inst: 'crash', vel: 0.11, grid: 'x...............' },
      },
      sections: [
        { name: 'hookIntro', bars: 4, tracks: ['dropPadMain', 'bassDrop', 'drumsDrop', 'leadDrop', { pattern: 'crashHit', fromBar: 0, toBar: 1 }, { pattern: 'edmFill', fromBar: 3, toBar: 4 }] },
        { name: 'verseA', bars: 8, tracks: ['softPadMain', 'bassSubMain', 'pianoMain', 'pluckVerse', { pattern: 'drumsVerseLight', fromBar: 4, toBar: 8 }] },
        { name: 'verseB', bars: 4, tracks: ['softPadMain', 'bassDrop', 'buildRoll', 'riser4Bar', 'pluckVerse'] },
        { name: 'chorusA', bars: 8, tracks: ['dropPadMain', 'bassDrop', 'drumsDrop', 'leadDrop', { pattern: 'crashHit', fromBar: 0, toBar: 1 }, { pattern: 'edmFill', fromBar: 7, toBar: 8 }] },
        { name: 'bridge', bars: 4, tracks: ['softPadBridge', 'bassSubBridge', 'pianoBridge', 'leadBridge', { pattern: 'riser2Bar', fromBar: 2, toBar: 4 }, { pattern: 'edmFill', fromBar: 3, toBar: 4 }] },
        { name: 'chorusFinal', bars: 8, tracks: ['dropPadMain', 'bassDrop', 'drumsDrop', 'leadDrop', 'bellFinal', { pattern: 'crashHit', fromBar: 0, toBar: 1 }, { pattern: 'edmFill', fromBar: 7, toBar: 8 }] },
      ],
    },
  });
}(typeof window !== 'undefined' ? window : globalThis));
