(function (rootScope) {
  'use strict';

  const E5 = '[E3,B3,E4]';
  const B5 = '[B2,F#3,B3]';
  const CS5 = '[C#3,G#3,C#4]';
  const A5 = '[A2,E3,A3]';

  function makeBassBar(noteName) {
    return [
      noteName + ':1.7+2@0.28',
      noteName + ':1.4+2@0.20',
      noteName + ':1.6+2@0.24',
      noteName + ':1.4+2@0.20',
      noteName + ':1.7+2@0.27',
      noteName + ':1.4+2@0.20',
      noteName + ':1.6+2@0.24',
      noteName + ':1.5+2@0.22',
    ].join(' ');
  }

  function makeMutedChugBar(chordText) {
    return [
      chordText + ':0.95+2@0.20',
      chordText + ':0.5+2@0.11',
      chordText + ':0.55+2@0.12',
      chordText + ':0.95+2@0.19',
      chordText + ':0.5+2@0.11',
      chordText + ':0.55+2@0.12',
      chordText + ':0.95+2@0.19',
      chordText + ':0.55+2@0.13',
    ].join(' ');
  }

  function makeChorusChordBar(chordText) {
    return [
      chordText + ':6.8+6@0.18',
      chordText + ':1.9+2@0.14',
      chordText + ':5.9+6@0.18',
      chordText + ':1.9+2@0.14',
    ].join(' ');
  }

  rootScope.AudioEngine.registerSong({
    id: 'highway-anthems',
    title: 'Highway Anthems',
    style: 'Pop-Rock / Classic Rock',
    keyLabel: 'E major',
    synthesisSummary: 'String-score DSP kernel: sustained bent/vibrato lead + 4x12 cab EQ, accented palm-mute verse chugs, ringing I-V-vi-IV chorus chords, picked Karplus bass, modal rock kit',
    metrics: { engineHash: '22863c06', songHash: 'bc4af5a8', integratedLufs: -10.1, maxMomentaryLufs: -7.5, spectrum: [47, 51, 53, 58, 68, 85, 97, 100, 94, 87, 86, 85, 79, 82, 87, 85, 77, 77, 78, 78, 79, 78, 70, 56, 38, 31, 31, 29, 28, 24, 21] },
    reverbSend: 0.22,
    delaySend: 0.08,
    instruments: {
      bass: {
        source: { type: 'karplus', brightness: 0.18 },
        chain: [
          { type: 'shaper', drive: 1.3, curve: 'softClip' },
          { type: 'filter', filterType: 'highpass', freq: 42 },
          { type: 'filter', filterType: 'peaking', freq: 115, qFactor: 1.1, gainDb: 1.5 },
          { type: 'filter', filterType: 'lowpass', freq: 480, freqEnd: 210, qFactor: 0.8 },
        ],
        busGain: 0.13,
        env: { attack: 0.004, holdRatio: 0.72, sustainRatio: 0.88, release: 0.06 },
        bus: 'dry',
      },
      rhythmMuted: {
        source: { type: 'karplus', brightness: 0.52 },
        chain: [
          { type: 'shaper', drive: 8.5, curve: 'overdrive' },
          { type: 'filter', filterType: 'highpass', freq: 95 },
          { type: 'filter', filterType: 'peaking', freq: 145, qFactor: 1.3, gainDb: 4.5 },
          { type: 'filter', filterType: 'peaking', freq: 2400, qFactor: 1.2, gainDb: 3.0 },
          { type: 'filter', filterType: 'lowpass', freq: 3300, qFactor: 0.85 },
          { type: 'filter', filterType: 'lowpass', freq: 3300, qFactor: 0.85 },
        ],
        busGain: 0.11,
        env: { attack: 0.004, holdRatio: 0.62, sustainRatio: 0.82, release: 0.055 },
        bus: 'wet',
        pan: -0.3,
      },
      rhythmOpen: {
        source: { type: 'karplus', brightness: 0.68 },
        chain: [
          { type: 'shaper', drive: 10.5, curve: 'overdrive' },
          { type: 'filter', filterType: 'highpass', freq: 95 },
          { type: 'filter', filterType: 'peaking', freq: 155, qFactor: 1.2, gainDb: 4.0 },
          { type: 'filter', filterType: 'peaking', freq: 2600, qFactor: 1.1, gainDb: 3.5 },
          { type: 'filter', filterType: 'lowpass', freq: 3600, qFactor: 0.85 },
          { type: 'filter', filterType: 'lowpass', freq: 3600, qFactor: 0.85 },
        ],
        busGain: 0.12,
        env: { attack: 0.005, holdRatio: 0.75, sustainRatio: 0.92, release: 0.14 },
        bus: 'wet',
        pan: -0.25,
      },
      lead: {
        source: { type: 'karplus', brightness: 0.72 },
        chain: [
          { type: 'shaper', drive: 7.0, curve: 'overdrive' },
          { type: 'filter', filterType: 'highpass', freq: 160 },
          { type: 'filter', filterType: 'peaking', freq: 520, qFactor: 1.0, gainDb: 2.5 },
          { type: 'filter', filterType: 'lowpass', freq: 2900, qFactor: 0.8 },
          { type: 'filter', filterType: 'lowpass', freq: 2900, qFactor: 0.8 },
        ],
        busGain: 0.14,
        env: { attack: 0.004, holdRatio: 0.72, sustainRatio: 0.88, release: 0.12 },
        bus: 'delay',
        pan: 0.26,
      },
      kick: {
        source: {
          type: 'modal',
          startHz: 54,
          pitchDrop: 1.35,
          pitchDropSec: 0.032,
          modes: [
            { ratio: 1.0, gain: 1.0, decay: 0.16 },
            { ratio: 1.62, gain: 0.34, decay: 0.06 },
            { ratio: 2.45, gain: 0.18, decay: 0.025 },
          ],
          exciterMix: 0.42,
          exciterSec: 0.009,
          exciterBright: 0.65,
        },
        env: { attack: 0.002, holdRatio: 0, release: 0.015 },
        defaultDurSec: 0.20,
        bus: 'dry',
      },
      snare: {
        source: {
          type: 'modal',
          startHz: 192,
          pitchDrop: 0.22,
          pitchDropSec: 0.022,
          modes: [
            { ratio: 1.0, gain: 0.90, decay: 0.095 },
            { ratio: 1.59, gain: 0.52, decay: 0.068 },
            { ratio: 2.14, gain: 0.28, decay: 0.042 },
            { ratio: 2.76, gain: 0.15, decay: 0.026 },
          ],
          exciterMix: 0.34,
          exciterSec: 0.010,
          exciterBright: 0.80,
        },
        layer: {
          type: 'noise',
          filter: { filterType: 'highpass', freq: 1950, qFactor: 0.9 },
          gain: 0.72,
          endGain: 0.015,
          decay: 0.14,
        },
        env: { attack: 0.002, holdRatio: 0, release: 0.015 },
        defaultDurSec: 0.19,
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
        source: {
          type: 'modal',
          startHz: 122,
          pitchDrop: 0.48,
          pitchDropSec: 0.045,
          modes: [
            { ratio: 1.0, gain: 1.0, decay: 0.20 },
            { ratio: 1.59, gain: 0.44, decay: 0.11 },
            { ratio: 2.14, gain: 0.20, decay: 0.06 },
          ],
          exciterMix: 0.28,
          exciterSec: 0.010,
          exciterBright: 0.58,
        },
        env: { attack: 0.002, holdRatio: 0, release: 0.015 },
        defaultDurSec: 0.22,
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
          vel: 0.24,
          notes: [makeBassBar('E2'), makeBassBar('B1'), makeBassBar('C#2'), makeBassBar('A1')].join(' | '),
        },
        bassVerse: {
          inst: 'bass',
          vel: 0.24,
          notes: [makeBassBar('E2'), makeBassBar('A1'), makeBassBar('E2'), makeBassBar('B1')].join(' | '),
        },
        bassBridgeWhole: { inst: 'bass', vel: 0.25, notes: 'C#2:14+16 | A1:14+16 | B1:14+16 | B1:14+16' },
        bassBridge8: {
          inst: 'bass',
          vel: 0.24,
          notes: [makeBassBar('C#2'), makeBassBar('A1'), makeBassBar('B1'), makeBassBar('B1')].join(' | '),
        },
        gtrVerse: {
          inst: 'rhythmMuted',
          strum: 0.006,
          vel: 0.14,
          notes: [makeMutedChugBar(E5), makeMutedChugBar(A5), makeMutedChugBar(E5), makeMutedChugBar(B5)].join(' | '),
        },
        gtrChorus: {
          inst: 'rhythmOpen',
          strum: 0.012,
          vel: 0.17,
          notes: [makeChorusChordBar(E5), makeChorusChordBar(B5), makeChorusChordBar(CS5), makeChorusChordBar(A5)].join(' | '),
        },
        gtrBridgeWhole: { inst: 'rhythmOpen', strum: 0.014, vel: 0.17, notes: CS5 + ':15+16 | ' + A5 + ':15+16 | ' + B5 + ':15+16 | ' + B5 + ':15+16' },
        gtrBridgeChorus: {
          inst: 'rhythmOpen',
          strum: 0.012,
          vel: 0.17,
          notes: [makeChorusChordBar(CS5), makeChorusChordBar(A5), makeChorusChordBar(B5), makeChorusChordBar(B5)].join(' | '),
        },
        leadMain: {
          inst: 'lead',
          strum: 0.009,
          vel: 0.19,
          gate: 0.94,
          notes:
            '[B4,E5]:3.6+4@0.20 [B4,D#5]:1.8+2@0.16 [G#4,C#5]:3.6+4@0.19 [G#4,B4]:4.2+6@0.18 | ' +
            '[G#4,C#5]:3.6+4@0.19 [B4,E5]:3.6+4@0.20 [B4,D#5]:6.2+8@0.21 | ' +
            '[C#5,F#5]:3.6+4@0.21 [B4,E5]:1.8+2@0.16 [B4,D#5]:3.6+4@0.19 [G#4,C#5]:4.2+6@0.18 | ' +
            '[F#4,B4]:5.6+6@0.19 [G#4,C#5]:1.8+2@0.17 [B4,E5]:6.4+8@0.22',
        },
        leadFinalOct: {
          inst: 'lead',
          strum: 0.009,
          vel: 0.11,
          gate: 0.94,
          notes:
            '[B5,E6]:3.6+4@0.11 [B5,D#6]:1.8+2@0.09 [G#5,C#6]:3.6+4@0.11 [G#5,B5]:4.2+6@0.10 | ' +
            '[G#5,C#6]:3.6+4@0.11 [B5,E6]:3.6+4@0.11 [B5,D#6]:6.2+8@0.12 | ' +
            '[C#6,F#6]:3.6+4@0.12 [B5,E6]:1.8+2@0.09 [B5,D#6]:3.6+4@0.11 [G#5,C#6]:4.2+6@0.10 | ' +
            '[F#5,B5]:5.6+6@0.11 [G#5,C#6]:1.8+2@0.10 [B5,E6]:6.4+8@0.12',
        },
        leadVerse: {
          inst: 'lead',
          strum: 0.009,
          vel: 0.19,
          gate: 0.94,
          notes: '.16 | [G#4,C#5]:3.8+8@0.19 [F#4,B4]:5.6+8@0.18 | .16 | [B4,D#5]:3.8+8@0.19 [B4,E5]:5.8+8@0.20',
        },
        leadBridge: {
          inst: 'lead',
          strum: 0.009,
          vel: 0.20,
          gate: 0.94,
          notes:
            '[E5,G#5]:5.8+8@0.20 [D#5,F#5]:5.8+8@0.19 | ' +
            '[B4,E5]:5.8+8@0.20 [E5,A5]:5.8+8@0.21 | ' +
            '[C#5,F#5]:5.8+8@0.20 [F#5,B5]:5.8+8@0.21 | ' +
            '[G#5,C#6]:5.8+8@0.21 [F#5,B5]:5.8+8@0.20',
        },
        drumsVerse: {
          tracks: [
            { inst: 'kick', vel: 0.58, grid: 'x.......x.x.....' },
            { inst: 'snare', vel: 0.44, grid: '....x.......x...' },
            { inst: 'hat', vel: 0.10, grid: 'x.x.x.x.x.x.x.x.' },
          ],
        },
        drumsChorus: {
          tracks: [
            { inst: 'kick', vel: 0.60, grid: 'x.....x.x.....x.' },
            { inst: 'snare', vel: 0.45, grid: '....x.......x...' },
            { inst: 'hat', vel: 0.09, durSec: 0.13, grid: 'x.x.x.x.x.x.x.x.' },
          ],
        },
        rockFill: {
          tracks: [
            { inst: 'tom', vel: 0.43, pan: -0.35, grid: '............x...' },
            { inst: 'tom', vel: 0.43, pan: 0, grid: '.............x..' },
            { inst: 'tom', vel: 0.38, pan: 0.35, grid: '..............x.' },
            { inst: 'snare', vel: 0.46, softVel: 0.35, grid: '..............ox' },
          ],
        },
        crashHit: { inst: 'crash', vel: 0.14, grid: 'x...............' },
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
