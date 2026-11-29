(function (rootScope) {
  'use strict';

  const DM9 = '[D3,A3,E4,F4]';
  const G13 = '[G2,D3,B3,E4]';
  const FMAJ7 = '[F2,C3,A3,E4]';
  const CSUS2 = '[C3,G3,D4,E4]';

  rootScope.AudioEngine.registerSong({
    id: 'red-earth-signal',
    title: 'Red Earth Signal',
    style: 'Acoustic World / Art-Rock',
    keyLabel: 'D Dorian',
    synthesisSummary: 'Acoustic physical modeling: modal surdo, talking drum, frame drum, woodblock, and rosewood marimba paired with body-filtered Karplus-Strong bass, kora, and strummed acoustic strings',
    metrics: { engineHash: '22863c06', songHash: '0018bdb7', integratedLufs: -9.4, maxMomentaryLufs: -5.5, spectrum: [39, 53, 59, 75, 86, 99, 100, 92, 78, 58, 66, 56, 59, 52, 43, 44, 31, 30, 28, 27, 23, 19, 13, 2, 0, 0, 0, 0, 0, 0, 0] },
    reverbSend: 0.28,
    delaySend: 0.12,
    instruments: {
      surdo: {
        source: {
          type: 'modal',
          startHz: 62,
          pitchDrop: 0.42,
          pitchDropSec: 0.08,
          exciterSec: 0.011,
          exciterMix: 0.34,
          exciterBright: 0.26,
          modes: [
            { ratio: 1.0, gain: 1.0, decay: 0.28 },
            { ratio: 1.59, gain: 0.44, decay: 0.14 },
            { ratio: 2.14, gain: 0.24, decay: 0.09 },
            { ratio: 2.30, gain: 0.18, decay: 0.07 },
            { ratio: 2.65, gain: 0.11, decay: 0.05 },
          ],
        },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 420, qFactor: 0.8 }],
        env: { attack: 0.002, holdRatio: 0.65, sustainRatio: 0.9, release: 0.08 },
        defaultDurSec: 0.34,
        bus: 'dry',
      },
      talkingDrum: {
        source: {
          type: 'modal',
          startHz: 155,
          pitchDrop: 0.58,
          pitchDropSec: 0.09,
          exciterSec: 0.009,
          exciterMix: 0.38,
          exciterBright: 0.38,
          modes: [
            { ratio: 1.0, gain: 1.0, decay: 0.19 },
            { ratio: 1.58, gain: 0.46, decay: 0.10 },
            { ratio: 2.13, gain: 0.24, decay: 0.06 },
            { ratio: 2.65, gain: 0.14, decay: 0.04 },
          ],
        },
        chain: [{ type: 'filter', filterType: 'bandpass', freq: 340, qFactor: 1.1 }],
        env: { attack: 0.002, holdRatio: 0.6, sustainRatio: 0.85, release: 0.06 },
        defaultDurSec: 0.22,
        bus: 'wet',
        pan: -0.32,
      },
      frameRim: {
        source: {
          type: 'modal',
          startHz: 178,
          pitchDrop: 0.26,
          pitchDropSec: 0.05,
          exciterSec: 0.007,
          exciterMix: 0.48,
          exciterBright: 0.62,
          modes: [
            { ratio: 1.0, gain: 0.95, decay: 0.15 },
            { ratio: 1.59, gain: 0.55, decay: 0.11 },
            { ratio: 2.29, gain: 0.34, decay: 0.07 },
            { ratio: 2.92, gain: 0.20, decay: 0.05 },
          ],
        },
        layer: {
          type: 'noise',
          filter: { filterType: 'bandpass', freq: 2400, qFactor: 1.2 },
          gain: 0.34,
          endGain: 0.015,
          decay: 0.12,
        },
        env: { attack: 0.002, holdRatio: 0.55, sustainRatio: 0.8, release: 0.05 },
        defaultDurSec: 0.20,
        bus: 'wet',
      },
      woodblock: {
        source: {
          type: 'modal',
          startHz: 680,
          exciterSec: 0.004,
          exciterMix: 0.42,
          exciterBright: 0.55,
          modes: [
            { ratio: 1.0, gain: 1.0, decay: 0.055 },
            { ratio: 2.76, gain: 0.36, decay: 0.025 },
            { ratio: 4.18, gain: 0.16, decay: 0.014 },
          ],
        },
        env: { attack: 0.001, holdRatio: 0.5, sustainRatio: 0.8, release: 0.03 },
        defaultDurSec: 0.08,
        bus: 'wet',
        pan: -0.42,
      },
      shaker: {
        source: { type: 'noise', gain: 0.72 },
        chain: [
          { type: 'filter', filterType: 'bandpass', freq: 5400, qFactor: 1.4 },
          { type: 'filter', filterType: 'highpass', freq: 3400 },
        ],
        env: { attack: 0.012, holdRatio: 0.12, sustainRatio: 0.35, release: 0.018 },
        defaultDurSec: 0.05,
        bus: 'dry',
        pan: 0.38,
      },
      stickBass: {
        source: { type: 'osc', wave: 'triangle', mainMix: 0.62, bodyWave: 'sine', bodyMix: 0.38, bodyRatio: 1.0015 },
        layer: { type: 'karplus', brightness: 0.15, gain: 0.55, endGain: 0.02, decay: 0.10, maxDur: 0.20 },
        vib: { rate: 4.6, startDepth: 0, depthRatio: 0.004, ramp: 0.28 },
        chain: [
          { type: 'filter', filterType: 'highpass', freq: 38 },
          { type: 'filter', filterType: 'peaking', freq: 95, qFactor: 1.0, gainDb: 4.0 },
          { type: 'filter', filterType: 'peaking', freq: 215, qFactor: 1.1, gainDb: 2.8 },
          { type: 'filter', filterType: 'peaking', freq: 460, qFactor: 1.2, gainDb: -3.5 },
          { type: 'filter', filterType: 'lowpass', freq: 560, qFactor: 0.7 },
        ],
        busGain: 0.72,
        env: { attack: 0.014, holdRatio: 0.72, sustainRatio: 0.84, release: 0.16 },
        bus: 'dry',
      },
      marimba: {
        source: {
          type: 'modal',
          exciterSec: 0.006,
          exciterMix: 0.16,
          exciterBright: 0.32,
          modes: [
            { ratio: 1.0, gain: 1.0, decay: 0.42 },
            { ratio: 3.98, gain: 0.24, decay: 0.14 },
            { ratio: 9.2, gain: 0.07, decay: 0.05 },
          ],
        },
        chain: [
          { type: 'filter', filterType: 'peaking', freq: 280, qFactor: 1.0, gainDb: 2.5 },
          { type: 'filter', filterType: 'lowpass', freq: 3200, qFactor: 0.7 },
        ],
        env: { attack: 0.002, holdRatio: 0.78, sustainRatio: 0.9, release: 0.12 },
        bus: 'wet',
        pan: -0.24,
      },
      kora: {
        source: { type: 'karplus', brightness: 0.62 },
        chain: [
          { type: 'filter', filterType: 'peaking', freq: 240, qFactor: 1.2, gainDb: 3.5 },
          { type: 'filter', filterType: 'peaking', freq: 620, qFactor: 1.1, gainDb: 2.5 },
          { type: 'filter', filterType: 'lowpass', freq: 3600, qFactor: 0.8 },
        ],
        env: { attack: 0.003, holdRatio: 0.78, sustainRatio: 0.9, release: 0.18 },
        bus: 'delay',
        pan: 0.24,
      },
      acousticChord: {
        source: { type: 'karplus', brightness: 0.46 },
        chain: [
          { type: 'filter', filterType: 'highpass', freq: 220 },
          { type: 'filter', filterType: 'peaking', freq: 360, qFactor: 1.0, gainDb: 2.0 },
          { type: 'filter', filterType: 'lowpass', freq: 2700, qFactor: 0.8 },
        ],
        env: { attack: 0.006, holdRatio: 0.8, sustainRatio: 0.88, release: 0.22 },
        bus: 'wet',
        pan: -0.16,
      },
    },
    score: {
      bpm: 104,
      swing: 0,
      jitterSeconds: 0.004,
      patterns: {
        introPerc: {
          tracks: [
            { inst: 'surdo', vel: 0.32, softVel: 0.20, grid: 'x.....o...x.....' },
            { inst: 'shaker', vel: 0.04, softVel: 0.02, grid: '..o...o...o...o.' },
          ],
        },
        introDrone: {
          inst: 'stickBass',
          vel: 0.18,
          notes: 'D2:14+16 | D2:14+16',
        },
        versePerc: {
          tracks: [
            { inst: 'surdo', vel: 0.46, softVel: 0.28, grid: 'x.....o...x..o..' },
            { inst: 'shaker', vel: 0.06, softVel: 0.03, grid: 'o.x.o.x.o.x.o.x.' },
            { inst: 'woodblock', vel: 0.14, softVel: 0.08, grid: '...x......o..x..' },
          ],
        },
        buildPerc: {
          tracks: [
            { inst: 'surdo', vel: 0.56, softVel: 0.34, grid: 'x.....o...x..o..' },
            { inst: 'talkingDrum', vel: 0.36, softVel: 0.22, grid: '..o..x....o..x..' },
            { inst: 'frameRim', vel: 0.38, grid: '........X.......' },
            { inst: 'shaker', vel: 0.08, softVel: 0.04, grid: 'o.x.o.x.o.x.o.x.' },
            { inst: 'woodblock', vel: 0.16, softVel: 0.09, grid: '...x......o..x..' },
          ],
        },
        climaxPerc: {
          tracks: [
            { inst: 'surdo', vel: 0.54, softVel: 0.33, grid: 'X.....x...X..x..' },
            { inst: 'talkingDrum', vel: 0.34, softVel: 0.20, grid: '..o..x..o.x..x..' },
            { inst: 'frameRim', vel: 0.42, softVel: 0.27, grid: '....x.......X...' },
            { inst: 'shaker', vel: 0.09, softVel: 0.04, grid: 'x.x.x.x.x.x.x.x.' },
            { inst: 'woodblock', vel: 0.16, softVel: 0.09, grid: '...x..o...x..o..' },
          ],
        },
        stickOstinato: {
          inst: 'stickBass',
          vel: 0.30,
          notes:
            'D2:2.4+3@0.34 G2>A2~0.08:1.8+3@0.27 D2:2.3+4@0.31 C2:1.6+2@0.25 A1:2.4+4@0.29 | ' +
            'C2>D2~0.07:2.4+3@0.34 A2:1.8+3@0.27 F2>G2~0.08:2.3+4@0.31 F2:1.6+2@0.25 E2:2.4+4@0.28 | ' +
            'G1:2.4+3@0.34 C2>D2~0.08:1.8+3@0.27 G2:2.3+4@0.31 F2:1.6+2@0.25 D2:2.4+4@0.29 | ' +
            'C2:2.4+3@0.33 F2>G2~0.08:1.8+3@0.27 E2:2.3+4@0.30 C2>D2~0.10:3.2+6@0.34',
        },
        stickClimax: {
          inst: 'stickBass',
          vel: 0.32,
          notes:
            'D2:2.4+3@0.36 G2>A2~0.08:1.8+3@0.28 D2:2.3+4@0.32 C2:1.6+2@0.26 A1:2.4+4@0.30 | ' +
            'G1:2.4+3@0.36 C2>D2~0.08:1.8+3@0.28 G2:2.3+4@0.32 F2:1.6+2@0.26 D2:2.4+4@0.30 | ' +
            'F1:2.4+3@0.36 B1>C2~0.08:1.8+3@0.28 F2:2.3+4@0.32 E2:1.6+2@0.26 C2:2.4+4@0.30 | ' +
            'C2:2.4+3@0.35 F2>G2~0.08:1.8+3@0.28 E2:2.3+4@0.31 C2>D2~0.10:3.2+6@0.36',
        },
        marimbaPulse: {
          inst: 'marimba',
          vel: 0.19,
          notes:
            'D4:2+3 F4:2+3 A4:2+4 G4:2+6 | ' +
            'D4:2+3 E4:2+3 G4:2+4 F4:2+6 | ' +
            'G3:2+3 B3:2+3 D4:2+4 C4:2+6 | ' +
            'C4:2+3 E4:2+3 G4:2+4 A4:2+6',
        },
        koraVerse: {
          inst: 'kora',
          vel: 0.18,
          gate: 0.94,
          notes:
            '.4 A4:4 G4:2 F4:4+6 | .6 E4:4 D4:6 | ' +
            '.4 C5:4 B4:2 A4:4+6 | .8 G4:4 A4:4',
        },
        koraBuild: {
          inst: 'kora',
          vel: 0.22,
          gate: 0.94,
          notes:
            'D5:4 C5:2 A4:4 G4:4+6 | F4:4 G4:4 A4:6+8 | ' +
            'B4:4 A4:2 G4:4 E4:4+6 | D4:6 F4:2 A4:6+8',
        },
        koraClimax: {
          inst: 'kora',
          vel: 0.24,
          gate: 0.94,
          notes:
            'D5:4 F5:2 E5:4 D5:4 A4:2 | B4:4 D5:4 G5:4 E5:4 | ' +
            'A5:4 G5:2 F5:4 E5:4 C5:2 | C5:4 D5:4 E5:6+8',
        },
        koraOutro: {
          inst: 'kora',
          vel: 0.15,
          gate: 0.94,
          notes:
            '.16 | .4 A4:6 G4:4+6 | .16 | .6 D4:8+10',
        },
        chordsClimax: {
          inst: 'acousticChord',
          strum: 0.022,
          vel: 0.11,
          notes:
            DM9 + ':6+6 ' + DM9 + ':3+4 ' + DM9 + ':4+6 | ' +
            G13 + ':6+6 ' + G13 + ':3+4 ' + G13 + ':4+6 | ' +
            FMAJ7 + ':6+6 ' + FMAJ7 + ':3+4 ' + FMAJ7 + ':4+6 | ' +
            CSUS2 + ':6+6 ' + CSUS2 + ':3+4 ' + DM9 + ':4+6',
        },
        chordsOutro: {
          inst: 'acousticChord',
          strum: 0.024,
          vel: 0.11,
          notes: DM9 + ':14+16 | ' + CSUS2 + ':14+16 | ' + DM9 + ':14+16 | ' + DM9 + ':14+16',
        },
      },
      sections: [
        { name: 'Verse 1 (Negative Space)', bars: 8, tracks: ['versePerc', 'stickOstinato', 'koraVerse'] },
        { name: 'Verse 2 (Polyrhythm Build)', bars: 8, tracks: ['buildPerc', 'stickOstinato', 'marimbaPulse', 'koraBuild'] },
        { name: 'Climax (Full Ensemble)', bars: 8, tracks: ['climaxPerc', 'stickClimax', 'marimbaPulse', 'chordsClimax', 'koraClimax'] },
        {
          name: 'Outro (Recede)',
          bars: 8,
          tracks: [
            { pattern: 'versePerc', fromBar: 0, toBar: 4 },
            { pattern: 'stickOstinato', fromBar: 0, toBar: 4 },
            { pattern: 'chordsOutro', fromBar: 0, toBar: 4 },
            { pattern: 'introPerc', fromBar: 4, toBar: 8 },
            { pattern: 'introDrone', fromBar: 4, toBar: 8 },
            { pattern: 'koraOutro', fromBar: 4, toBar: 8 },
          ],
        },
      ],
    },
  });
}(typeof window !== 'undefined' ? window : globalThis));
