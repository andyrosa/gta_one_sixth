(function (rootScope) {
  'use strict';

  rootScope.AudioEngine.registerSong({
    id: 'pixel-hero',
    title: 'Pixel Hero',
    style: '16-Bit Chiptune',
    keyLabel: 'C major',
    synthesisSummary: 'String-score DSP kernel (Compact arrangement): square lead and 16th arpeggios, octave-bouncing triangle bass, crisp chiptune drums',
    metrics: { engineHash: '22863c06', songHash: '96cc7f8d', integratedLufs: -10.1, maxMomentaryLufs: -8.3, spectrum: [51, 53, 55, 62, 71, 83, 95, 100, 100, 92, 93, 94, 70, 65, 62, 72, 77, 72, 57, 52, 45, 51, 48, 40, 35, 25, 24, 22, 22, 22, 21] },
    reverbSend: 0.10,
    delaySend: 0.14,
    instruments: {
      bass: {
        source: { type: 'osc', wave: 'triangle' },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 1600, freqEnd: 720 }],
        env: { attack: 0.012, holdRatio: 0.72, sustainRatio: 0.85, release: 0.04 },
        bus: 'wet',
      },
      arp: {
        source: { type: 'osc', wave: 'square' },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 4400, freqEnd: 1980 }],
        env: { attack: 0.012, holdRatio: 0.72, sustainRatio: 0.85, release: 0.04 },
        bus: 'wet',
        pan: -0.25,
      },
      lead: {
        source: { type: 'osc', wave: 'square' },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 5600, freqEnd: 2520 }],
        env: { attack: 0.012, holdRatio: 0.72, sustainRatio: 0.85, release: 0.04 },
        bus: 'delay',
        pan: 0.3,
      },
      leadSub: {
        source: { type: 'osc', wave: 'triangle' },
        chain: [{ type: 'filter', filterType: 'lowpass', freq: 5600, freqEnd: 2520 }],
        env: { attack: 0.012, holdRatio: 0.72, sustainRatio: 0.85, release: 0.04 },
        bus: 'delay',
        pan: 0.3,
      },
      kick: {
        source: { type: 'osc', wave: 'sine', startHz: 138, endHz: 46, pitchDecay: 0.065 },
        layer: { type: 'noise', filter: { filterType: 'bandpass', freq: 2800, qFactor: 1.4 }, gain: 0.35, decay: 0.022 },
        env: { attack: 0.002, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.2,
        bus: 'dry',
      },
      snare: {
        source: { type: 'noise', gain: 0.85 },
        layer: { type: 'tone', wave: 'triangle', startHz: 185, endHz: 107, gain: 0.55, decay: 0.07, bypassChain: true },
        chain: [{ type: 'filter', filterType: 'highpass', freq: 1600 }],
        env: { attack: 0.002, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.17,
        bus: 'wet',
      },
      tom: {
        source: { type: 'osc', wave: 'sine', startHz: 175, endHz: 85, pitchDecay: 0.08 },
        env: { attack: 0.003, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.18,
        bus: 'wet',
        pan: 0.25,
      },
      hat: {
        source: { type: 'metal', ratios: [263, 400, 421, 474, 587, 845], multiplier: 1, clusterGain: 1 },
        chain: [{ type: 'filter', filterType: 'bandpass', freq: 8500, qFactor: 1.1 }, { type: 'filter', filterType: 'highpass', freq: 6800 }],
        env: { attack: 0.002, holdRatio: 0, release: 0.01 },
        defaultDurSec: 0.06,
        bus: 'dry',
        pan: 0.15,
      },
    },
    score: {
      bpm: 144,
      swing: 0,
      jitterSeconds: 0,
      patterns: {
        bassMain: { inst: 'bass', vel: 0.22, notes: 'C3:0.88+1 C4:0.88+1 C3:0.88+1 C4:0.88+1 C3:0.88+1 C4:0.88+1 C3:0.88+1 C4:0.88+1 C3:0.88+1 C4:0.88+1 C3:0.88+1 C4:0.88+1 C3:0.88+1 C4:0.88+1 C3:0.88+1 C4:0.88+1 | B2:0.88+1 B3:0.88+1 B2:0.88+1 B3:0.88+1 B2:0.88+1 B3:0.88+1 B2:0.88+1 B3:0.88+1 B2:0.88+1 B3:0.88+1 B2:0.88+1 B3:0.88+1 B2:0.88+1 B3:0.88+1 B2:0.88+1 B3:0.88+1 | A2:0.88+1 A3:0.88+1 A2:0.88+1 A3:0.88+1 A2:0.88+1 A3:0.88+1 A2:0.88+1 A3:0.88+1 A2:0.88+1 A3:0.88+1 A2:0.88+1 A3:0.88+1 A2:0.88+1 A3:0.88+1 A2:0.88+1 A3:0.88+1 | F2:0.88+1 F3:0.88+1 F2:0.88+1 F3:0.88+1 F2:0.88+1 F3:0.88+1 F2:0.88+1 F3:0.88+1 F2:0.88+1 F3:0.88+1 F2:0.88+1 F3:0.88+1 F2:0.88+1 F3:0.88+1 F2:0.88+1 F3:0.88+1' },
        bassBridge: { inst: 'bass', vel: 0.22, notes: 'A2:0.88+1 A3:0.88+1 A2:0.88+1 A3:0.88+1 A2:0.88+1 A3:0.88+1 A2:0.88+1 A3:0.88+1 A2:0.88+1 A3:0.88+1 A2:0.88+1 A3:0.88+1 A2:0.88+1 A3:0.88+1 A2:0.88+1 A3:0.88+1 | F2:0.88+1 F3:0.88+1 F2:0.88+1 F3:0.88+1 F2:0.88+1 F3:0.88+1 F2:0.88+1 F3:0.88+1 F2:0.88+1 F3:0.88+1 F2:0.88+1 F3:0.88+1 F2:0.88+1 F3:0.88+1 F2:0.88+1 F3:0.88+1 | G2:0.88+1 G3:0.88+1 G2:0.88+1 G3:0.88+1 G2:0.88+1 G3:0.88+1 G2:0.88+1 G3:0.88+1 G2:0.88+1 G3:0.88+1 G2:0.88+1 G3:0.88+1 G2:0.88+1 G3:0.88+1 G2:0.88+1 G3:0.88+1 | G2:0.88+1 G3:0.88+1 G2:0.88+1 G3:0.88+1 G2:0.88+1 G3:0.88+1 G2:0.88+1 G3:0.88+1 G2:0.88+1 G3:0.88+1 G2:0.88+1 G3:0.88+1 G2:0.88+1 G3:0.88+1 G2:0.88+1 G3:0.88+1' },
        arpMain: { inst: 'arp', vel: 0.08, notes: 'C4:0.85+1 E4:0.85+1 G4:0.85+1 C4:0.85+1 E4:0.85+1 G4:0.85+1 C4:0.85+1 E4:0.85+1 G4:0.85+1 C4:0.85+1 E4:0.85+1 G4:0.85+1 C4:0.85+1 E4:0.85+1 G4:0.85+1 C4:0.85+1 | D4:0.85+1 G4:0.85+1 B3:0.85+1 D4:0.85+1 G4:0.85+1 B3:0.85+1 D4:0.85+1 G4:0.85+1 B3:0.85+1 D4:0.85+1 G4:0.85+1 B3:0.85+1 D4:0.85+1 G4:0.85+1 B3:0.85+1 D4:0.85+1 | A3:0.85+1 C4:0.85+1 E4:0.85+1 G4:0.85+1 A3:0.85+1 C4:0.85+1 E4:0.85+1 G4:0.85+1 A3:0.85+1 C4:0.85+1 E4:0.85+1 G4:0.85+1 A3:0.85+1 C4:0.85+1 E4:0.85+1 G4:0.85+1 | F3:0.85+1 A3:0.85+1 C4:0.85+1 F3:0.85+1 A3:0.85+1 C4:0.85+1 F3:0.85+1 A3:0.85+1 C4:0.85+1 F3:0.85+1 A3:0.85+1 C4:0.85+1 F3:0.85+1 A3:0.85+1 C4:0.85+1 F3:0.85+1' },
        arpVerseA: { inst: 'arp', vel: 0.08, notes: 'C4:0.85+2 G4:0.85+2 E4:0.85+2 C4:0.85+2 G4:0.85+2 E4:0.85+2 C4:0.85+2 G4:0.85+2 | D4:0.85+2 B3:0.85+2 G4:0.85+2 D4:0.85+2 B3:0.85+2 G4:0.85+2 D4:0.85+2 B3:0.85+2 | A3:0.85+2 E4:0.85+2 A3:0.85+2 E4:0.85+2 A3:0.85+2 E4:0.85+2 A3:0.85+2 E4:0.85+2 | F3:0.85+2 C4:0.85+2 A3:0.85+2 F3:0.85+2 C4:0.85+2 A3:0.85+2 F3:0.85+2 C4:0.85+2' },
        arpBridge: { inst: 'arp', vel: 0.08, notes: 'A3:0.85+1 C4:0.85+1 E4:0.85+1 A3:0.85+1 C4:0.85+1 E4:0.85+1 A3:0.85+1 C4:0.85+1 E4:0.85+1 A3:0.85+1 C4:0.85+1 E4:0.85+1 A3:0.85+1 C4:0.85+1 E4:0.85+1 A3:0.85+1 | A3:0.85+1 C4:0.85+1 F3:0.85+1 A3:0.85+1 C4:0.85+1 F3:0.85+1 A3:0.85+1 C4:0.85+1 F3:0.85+1 A3:0.85+1 C4:0.85+1 F3:0.85+1 A3:0.85+1 C4:0.85+1 F3:0.85+1 A3:0.85+1 | D4:0.85+1 G3:0.85+1 B3:0.85+1 D4:0.85+1 G3:0.85+1 B3:0.85+1 D4:0.85+1 G3:0.85+1 B3:0.85+1 D4:0.85+1 G3:0.85+1 B3:0.85+1 D4:0.85+1 G3:0.85+1 B3:0.85+1 D4:0.85+1 | G3:0.85+1 B3:0.85+1 D4:0.85+1 G3:0.85+1 B3:0.85+1 D4:0.85+1 G3:0.85+1 B3:0.85+1 D4:0.85+1 G3:0.85+1 B3:0.85+1 D4:0.85+1 G3:0.85+1 B3:0.85+1 D4:0.85+1 G3:0.85+1' },
        leadMain: { inst: 'lead', vel: 0.15, gate: 0.92, notes: 'C5:2 E5:2 G5:3 E5 C6:4 B5:4 | G5:2 D5:2 G5:4 B5:4 G5:4 | E5:2 G5:2 A5:4 C6:4 B5:4 | A5:4 G5:4 F5:4 G5:4' },
        leadFinalSub: { inst: 'leadSub', vel: 0.07, gate: 0.92, notes: 'C4:2 E4:2 G4:3 E4 C5:4 B4:4 | G4:2 D4:2 G4:4 B4:4 G4:4 | E4:2 G4:2 A4:4 C5:4 B4:4 | A4:4 G4:4 F4:4 G4:4' },
        leadVerseA: { inst: 'lead', vel: 0.15, gate: 0.92, notes: 'E5:4+8 G5:4+8 | D5:4+8 G5:4+8 | C5:4+8 E5:4+8 | F5:4+8 G5:4+8' },
        leadBridge: { inst: 'lead', vel: 0.15, gate: 0.92, notes: 'A5:4 C6:4 E6:4 C6:4 | A5:4 F5:4 A5:4 C6:4 | B5:4 G5:4 D6:4 B5:4 | D6:4 E6:4 G6:8' },
        drumsMain: {
          tracks: [
            { inst: 'kick', vel: 0.48, grid: 'x.....x.x.......' },
            { inst: 'snare', vel: 0.31, grid: '....x.......x...' },
          ],
        },
        hatsOff: { inst: 'hat', vel: 0.065, grid: '.x.x.x.x.x.x.x.x' },
        fillEnd: {
          tracks: [
            { inst: 'snare', vel: 0.24, durSec: 0.14, grid: '............x.x.' },
            { inst: 'tom', vel: 0.26, grid: '...............x' },
          ],
        },
      },
      sections: [
        { name: 'hookIntro', bars: 4, tracks: ['bassMain', 'arpMain', 'leadMain', 'drumsMain', 'hatsOff', { pattern: 'fillEnd', fromBar: 3, toBar: 4 }] },
        { name: 'verseA', bars: 8, tracks: ['bassMain', 'arpVerseA', 'leadVerseA', 'drumsMain', 'hatsOff', { pattern: 'fillEnd', fromBar: 7, toBar: 8 }] },
        { name: 'verseB', bars: 4, tracks: ['bassMain', 'arpMain', 'leadMain', 'drumsMain', 'hatsOff', { pattern: 'fillEnd', fromBar: 3, toBar: 4 }] },
        { name: 'chorusA', bars: 8, tracks: ['bassMain', 'arpMain', 'leadMain', 'drumsMain', 'hatsOff', { pattern: 'fillEnd', fromBar: 7, toBar: 8 }] },
        { name: 'bridge', bars: 8, tracks: ['bassBridge', 'arpBridge', 'leadBridge', { pattern: 'drumsMain', fromBar: 4, toBar: 8 }, 'hatsOff', { pattern: 'fillEnd', fromBar: 7, toBar: 8 }] },
        { name: 'chorusFinal', bars: 8, tracks: ['bassMain', 'arpMain', 'leadMain', 'leadFinalSub', 'drumsMain', 'hatsOff', { pattern: 'fillEnd', fromBar: 7, toBar: 8 }] },
      ],
    },
  });
}(typeof window !== 'undefined' ? window : globalThis));
