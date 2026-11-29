(function (rootScope) {
  'use strict';

  const STEPS_PER_BAR = 16;
  const APPROACH_BARS = 3;
  const OVERHEAD_BARS = 2;
  const DEPARTURE_BARS = 3;
  const TOTAL_BARS = APPROACH_BARS + OVERHEAD_BARS + DEPARTURE_BARS;
  const TOTAL_STEPS = TOTAL_BARS * STEPS_PER_BAR;
  const ROTOR_BPM = 120;
  const ROTOR_HZ = (ROTOR_BPM / 60) * 4;
  const THUMP_BASE_VEL = 0.95;
  const SLAP_BASE_VEL = 1.45;
  const CLOSE_AIR_BASE_VEL = 0.95;
  const CLOSE_AIR_THRESHOLD = 0.35;
  const TURBINE_BASE_VEL = 0.72;
  const TAIL_BASE_VEL = 0.04;

  function lerpValue(startVal, endVal, progress) {
    return startVal + (endVal - startVal) * progress;
  }

  function smoothstep(progress) {
    const clamped = Math.min(1, Math.max(0, progress));
    return clamped * clamped * (3 - 2 * clamped);
  }

  function sampleKeyframes(keyframes, progress) {
    if (progress <= keyframes[0].pos) {
      return keyframes[0];
    }
    const lastFrame = keyframes[keyframes.length - 1];
    if (progress >= lastFrame.pos) {
      return lastFrame;
    }
    for (let frameIndex = 0; frameIndex < keyframes.length - 1; frameIndex++) {
      const firstFrame = keyframes[frameIndex];
      const nextFrame = keyframes[frameIndex + 1];
      if (progress >= firstFrame.pos && progress <= nextFrame.pos) {
        const localProgress = (progress - firstFrame.pos) / (nextFrame.pos - firstFrame.pos);
        const eased = smoothstep(localProgress);
        return {
          pan: lerpValue(firstFrame.pan, nextFrame.pan, eased),
          proximity: lerpValue(firstFrame.proximity, nextFrame.proximity, eased),
        };
      }
    }
    return lastFrame;
  }

  function buildBladePattern(sectionBars, keyframes) {
    const sectionSteps = sectionBars * STEPS_PER_BAR;
    const events = [];

    for (let stepIndex = 0; stepIndex < sectionSteps; stepIndex++) {
      const progress = stepIndex / sectionSteps;
      const sample = sampleKeyframes(keyframes, progress);

      events.push({
        at: stepIndex,
        inst: 'rotorThump',
        vel: Number((THUMP_BASE_VEL * sample.proximity).toFixed(4)),
        pan: Number(sample.pan.toFixed(3)),
      });

      events.push({
        at: stepIndex,
        inst: 'rotorBladeSlap',
        vel: Number((SLAP_BASE_VEL * sample.proximity).toFixed(4)),
        pan: Number(sample.pan.toFixed(3)),
      });

      if (sample.proximity >= CLOSE_AIR_THRESHOLD) {
        const closeFactor = (sample.proximity - CLOSE_AIR_THRESHOLD) / (1 - CLOSE_AIR_THRESHOLD);
        events.push({
          at: stepIndex,
          inst: 'rotorCloseAir',
          vel: Number((CLOSE_AIR_BASE_VEL * closeFactor).toFixed(4)),
          pan: Number(sample.pan.toFixed(3)),
        });
      }
    }

    return { bars: sectionBars, events: events };
  }

  const APPROACH_LEFT_KEYFRAMES = [
    { pos: 0.0, pan: -1.0, proximity: 0.22 },
    { pos: 0.55, pan: -0.78, proximity: 0.62 },
    { pos: 1.0, pan: -0.42, proximity: 0.88 },
  ];

  const OVERHEAD_PASS_KEYFRAMES = [
    { pos: 0.0, pan: -0.42, proximity: 0.88 },
    { pos: 0.5, pan: 0.0, proximity: 1.0 },
    { pos: 1.0, pan: 0.45, proximity: 0.88 },
  ];

  const DEPARTURE_RIGHT_KEYFRAMES = [
    { pos: 0.0, pan: 0.45, proximity: 0.88 },
    { pos: 0.45, pan: 0.82, proximity: 0.58 },
    { pos: 1.0, pan: 1.0, proximity: 0.14 },
  ];

  const CONTINUOUS_BED_EVENTS = [
    {
      at: 0,
      inst: 'turbineBed',
      dur: TOTAL_STEPS,
      vel: TURBINE_BASE_VEL,
      pan: -1.0,
      panTo: 1.0,
    },
    {
      at: 0,
      inst: 'tailRotor',
      dur: TOTAL_STEPS,
      vel: TAIL_BASE_VEL,
      pan: -1.0,
      panTo: 1.0,
    },
  ];

  rootScope.AudioEngine.registerSong({
    id: 'helicopter-flyby',
    title: 'Helicopter Flyby',
    style: 'Stereo Soundscape / Helicopter',
    keyLabel: 'Atmos',
    loop: false,
    synthesisSummary: 'One-shot stereo-panning helicopter rotor blade-slap, sub-thump, chopped turbine wash, and tail-rotor flutter sweeping once from left to right',
    metrics: { engineHash: '22863c06', songHash: 'ecaee9f8', integratedLufs: -15.9, maxMomentaryLufs: -11.8, spectrum: [98, 99, 100, 98, 96, 97, 95, 86, 65, 60, 62, 57, 58, 54, 50, 44, 37, 32, 25, 17, 9, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
    reverbSend: 0.16,
    delaySend: 0.0,
    instruments: {
      rotorThump: {
        source: {
          type: 'osc',
          wave: 'triangle',
          startHz: 78,
          endHz: 39,
          pitchDecay: 0.075,
          mainMix: 0.72,
          bodyWave: 'sine',
          bodyMix: 0.55,
          bodyRatio: 0.5,
        },
        chain: [
          { type: 'filter', filterType: 'lowpass', freq: 185, qFactor: 1.4 },
        ],
        env: { attack: 0.012, holdRatio: 0.28, sustainRatio: 0.65, release: 0.045 },
        defaultDurSec: 0.1,
        bus: 'dry',
      },
      rotorBladeSlap: {
        source: { type: 'noise', loop: true, gain: 0.95 },
        chain: [
          { type: 'filter', filterType: 'bandpass', freq: 340, freqEnd: 175, qFactor: 1.6 },
          { type: 'filter', filterType: 'lowpass', freq: 1100, qFactor: 0.8 },
        ],
        env: { attack: 0.014, holdRatio: 0.22, sustainRatio: 0.52, release: 0.048 },
        defaultDurSec: 0.095,
        bus: 'wet',
      },
      rotorCloseAir: {
        source: { type: 'noise', loop: true, gain: 0.75 },
        chain: [
          { type: 'filter', filterType: 'bandpass', freq: 880, freqEnd: 460, qFactor: 1.4 },
        ],
        env: { attack: 0.016, holdRatio: 0.18, sustainRatio: 0.4, release: 0.04 },
        defaultDurSec: 0.085,
        bus: 'wet',
      },
      turbineBed: {
        source: { type: 'noise', loop: true, gain: 0.85 },
        trem: { rate: ROTOR_HZ, depth: 0.36, baseGain: 0.64, wave: 'sine', ramp: 0 },
        chain: [
          { type: 'filter', filterType: 'lowpass', freq: 420, qFactor: 1.1 },
          { type: 'filter', filterType: 'highpass', freq: 65 },
        ],
        env: { attack: 4.2, holdRatio: 0.56, sustainRatio: 1.0, release: 2.2 },
        bus: 'wet',
      },
      tailRotor: {
        source: {
          type: 'osc',
          wave: 'sawtooth',
          startHz: 116,
          endHz: 116,
        },
        trem: { rate: ROTOR_HZ * 3, depth: 0.25, baseGain: 0.75, wave: 'triangle', ramp: 0 },
        chain: [
          { type: 'filter', filterType: 'bandpass', freq: 520, qFactor: 2.2 },
          { type: 'shaper', drive: 1.8, curve: 'softClip' },
        ],
        busGain: 0.85,
        env: { attack: 4.2, holdRatio: 0.56, sustainRatio: 1.0, release: 2.2 },
        bus: 'dry',
      },
    },
    score: {
      bpm: ROTOR_BPM,
      swing: 0,
      jitterSeconds: 0.001,
      patterns: {
        continuousBed: { bars: TOTAL_BARS, events: CONTINUOUS_BED_EVENTS },
        approachLeft: buildBladePattern(APPROACH_BARS, APPROACH_LEFT_KEYFRAMES),
        overheadPass: buildBladePattern(OVERHEAD_BARS, OVERHEAD_PASS_KEYFRAMES),
        departureRight: buildBladePattern(DEPARTURE_BARS, DEPARTURE_RIGHT_KEYFRAMES),
      },
      sections: [
        { name: 'Approach (Left)', bars: APPROACH_BARS, tracks: ['approachLeft', { pattern: 'continuousBed', fromBar: 0, toBar: 1 }] },
        { name: 'Overhead Pass (L to R)', bars: OVERHEAD_BARS, tracks: ['overheadPass'] },
        { name: 'Departure (Right)', bars: DEPARTURE_BARS, tracks: ['departureRight'] },
      ],
    },
  });
}(typeof window !== 'undefined' ? window : globalThis));
