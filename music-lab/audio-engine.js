(function (rootScope) {
  'use strict';

  const DEFAULT_CLIP_SECONDS = 5;
  const DEFAULT_GAP_SECONDS = 0.25;
  const FADE_IN_SECONDS = 0.015;
  const FADE_OUT_SECONDS = 0.18;
  const LOOKAHEAD_SECONDS = 0.16;
  const SCHEDULER_INTERVAL_MS = 25;
  const GAIN_FLOOR = 0.0001;
  const DEFAULT_VOLUME = 0.85;
  const MIDI_A4 = 69;
  const FREQ_A4_HZ = 440;
  const SEMITONES_PER_OCTAVE = 12;
  const STEPS_PER_BAR = 16;
  const REVERB_DURATION_SECONDS = 2.1;
  const REVERB_PREDELAY_SECONDS = 0.018;
  const REVERB_DECAY_RATE = 2.8;
  const REVERB_DAMP_ALPHA = 0.28;
  const DELAY_LEFT_SECONDS = 0.28;
  const DELAY_RIGHT_SECONDS = 0.42;
  const DELAY_FEEDBACK_GAIN = 0.34;
  const DELAY_FILTER_HZ = 1600;
  const DELAY_FILTER_Q = 1.1;
  const NOISE_BUFFER_SECONDS = 1.0;
  const WAVESHAPER_SAMPLES = 1024;
  const SOFT_CLIP_DRIVE = 1.35;
  const OVERDRIVE_DRIVE = 4.6;
  const OVERDRIVE_BIAS = 0.08;
  const EARLY_TAP_SECONDS = [0.019, 0.027, 0.036, 0.049, 0.063, 0.079];
  const EARLY_TAP_GAINS = [0.42, 0.36, 0.29, 0.24, 0.19, 0.14];

  const SECTION_LABELS = {
    hookIntro: 'Intro Hook',
    verseA: 'Verse 1',
    verseB: 'Verse 2',
    chorusA: 'Chorus',
    bridge: 'Bridge',
    chorusFinal: 'Final Chorus',
  };

  function midiToHz(midiNote) {
    return FREQ_A4_HZ * Math.pow(2, (midiNote - MIDI_A4) / SEMITONES_PER_OCTAVE);
  }

  function clampValue(value, minValue, maxValue) {
    return Math.min(maxValue, Math.max(minValue, value));
  }

  function deterministicUnit(seedIndex) {
    const sineValue = Math.sin(seedIndex * 12.9898 + 78.233) * 43758.5453;
    return sineValue - Math.floor(sineValue);
  }

  function createWhiteNoiseBuffer(audioCtx, durationSeconds) {
    const frameCount = Math.ceil(audioCtx.sampleRate * durationSeconds);
    const buffer = audioCtx.createBuffer(1, frameCount, audioCtx.sampleRate);
    const channelData = buffer.getChannelData(0);
    for (let sampleIndex = 0; sampleIndex < frameCount; sampleIndex++) {
      channelData[sampleIndex] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  function createStereoImpulseBuffer(audioCtx) {
    const sampleRate = audioCtx.sampleRate;
    const totalSamples = Math.ceil(sampleRate * REVERB_DURATION_SECONDS);
    const preDelaySamples = Math.floor(sampleRate * REVERB_PREDELAY_SECONDS);
    const impulseBuffer = audioCtx.createBuffer(2, totalSamples, sampleRate);

    for (let channelIndex = 0; channelIndex < 2; channelIndex++) {
      const channelData = impulseBuffer.getChannelData(channelIndex);
      let lowpassState = 0;
      for (let tapIndex = 0; tapIndex < EARLY_TAP_SECONDS.length; tapIndex++) {
        const tapOffset = (channelIndex === 0 ? 0 : 0.004) + EARLY_TAP_SECONDS[tapIndex];
        const tapSample = Math.floor(tapOffset * sampleRate);
        if (tapSample < totalSamples) {
          channelData[tapSample] += EARLY_TAP_GAINS[tapIndex] * (tapIndex % 2 === 0 ? 1 : -1);
        }
      }
      for (let sampleIndex = preDelaySamples; sampleIndex < totalSamples; sampleIndex++) {
        const elapsed = (sampleIndex - preDelaySamples) / sampleRate;
        const envelope = Math.exp(-REVERB_DECAY_RATE * elapsed);
        lowpassState += REVERB_DAMP_ALPHA * (Math.random() * 2 - 1 - lowpassState);
        channelData[sampleIndex] += lowpassState * envelope * 0.45;
      }
    }
    return impulseBuffer;
  }

  function createCurve(drive, bias, normalize) {
    const curve = new Float32Array(WAVESHAPER_SAMPLES);
    const normFactor = normalize ? Math.tanh(drive) : 1;
    const biasOffset = bias ? Math.tanh(bias * drive) : 0;
    for (let sampleIndex = 0; sampleIndex < WAVESHAPER_SAMPLES; sampleIndex++) {
      const unitSample = (sampleIndex * 2) / (WAVESHAPER_SAMPLES - 1) - 1;
      curve[sampleIndex] = (Math.tanh((unitSample + bias) * drive) - biasOffset) / normFactor;
    }
    return curve;
  }

  function createPeriodicFromHarmonics(audioCtx, harmonics) {
    const realPart = new Float32Array(harmonics.length);
    const imagPart = new Float32Array(harmonics.length);
    for (let harmonicIndex = 0; harmonicIndex < harmonics.length; harmonicIndex++) {
      imagPart[harmonicIndex] = harmonics[harmonicIndex];
    }
    return audioCtx.createPeriodicWave(realPart, imagPart, { disableNormalization: false });
  }

  function createAudioEngine(existingAudioCtx, destinationNode, initialVolume) {
    let audioCtx = existingAudioCtx;
    if (!audioCtx) {
      const AudioCtor = rootScope.AudioContext || rootScope.webkitAudioContext;
      if (!AudioCtor) {
        throw new Error('Web Audio API is unavailable in this browser.');
      }
      audioCtx = new AudioCtor();
    }

    const outputTarget = destinationNode || audioCtx.destination;

    const masterInput = audioCtx.createGain();
    masterInput.gain.value = 1.0;

    const lowShelf = audioCtx.createBiquadFilter();
    lowShelf.type = 'lowshelf';
    lowShelf.frequency.value = 95;
    lowShelf.gain.value = 1.5;

    const highShelf = audioCtx.createBiquadFilter();
    highShelf.type = 'highshelf';
    highShelf.frequency.value = 8500;
    highShelf.gain.value = 1.2;

    const compressor = audioCtx.createDynamicsCompressor();
    compressor.threshold.value = -14;
    compressor.knee.value = 18;
    compressor.ratio.value = 3.5;
    compressor.attack.value = 0.008;
    compressor.release.value = 0.18;

    const limiterClip = audioCtx.createWaveShaper();
    limiterClip.curve = createCurve(SOFT_CLIP_DRIVE, 0, true);
    limiterClip.oversample = '2x';

    const masterGain = audioCtx.createGain();
    masterGain.gain.value = clampValue(initialVolume, 0, 1);

    masterInput.connect(lowShelf);
    lowShelf.connect(highShelf);
    highShelf.connect(compressor);
    compressor.connect(limiterClip);
    limiterClip.connect(masterGain);
    masterGain.connect(outputTarget);

    const reverbInput = audioCtx.createGain();
    const convolver = audioCtx.createConvolver();
    convolver.buffer = createStereoImpulseBuffer(audioCtx);
    const reverbReturn = audioCtx.createGain();
    reverbReturn.gain.value = 0.9;
    reverbInput.connect(convolver);
    convolver.connect(reverbReturn);
    reverbReturn.connect(masterInput);

    const delayInput = audioCtx.createGain();
    const leftDelay = audioCtx.createDelay(1.0);
    leftDelay.delayTime.value = DELAY_LEFT_SECONDS;
    const rightDelay = audioCtx.createDelay(1.0);
    rightDelay.delayTime.value = DELAY_RIGHT_SECONDS;

    const delayBandpass = audioCtx.createBiquadFilter();
    delayBandpass.type = 'bandpass';
    delayBandpass.frequency.value = DELAY_FILTER_HZ;
    delayBandpass.Q.value = DELAY_FILTER_Q;

    const crossFeedback = audioCtx.createGain();
    crossFeedback.gain.value = DELAY_FEEDBACK_GAIN;

    const leftPan = audioCtx.createStereoPanner();
    leftPan.pan.value = -0.65;
    const rightPan = audioCtx.createStereoPanner();
    rightPan.pan.value = 0.65;

    const delayReturn = audioCtx.createGain();
    delayReturn.gain.value = 0.85;

    delayInput.connect(leftDelay);
    leftDelay.connect(delayBandpass);
    delayBandpass.connect(rightDelay);
    rightDelay.connect(crossFeedback);
    crossFeedback.connect(leftDelay);
    leftDelay.connect(leftPan);
    rightDelay.connect(rightPan);
    leftPan.connect(delayReturn);
    rightPan.connect(delayReturn);
    delayReturn.connect(masterInput);

    return {
      audioCtx: audioCtx,
      masterInput: masterInput,
      masterGain: masterGain,
      reverbInput: reverbInput,
      delayInput: delayInput,
      noiseBuffer: createWhiteNoiseBuffer(audioCtx, NOISE_BUFFER_SECONDS),
      curves: {
        softClip: createCurve(SOFT_CLIP_DRIVE, 0, true),
        overdrive: createCurve(OVERDRIVE_DRIVE, OVERDRIVE_BIAS, false),
      },
      karplusCache: new Map(),
      ownsAudioContext: !existingAudioCtx,
      dispose: function () {
        masterInput.disconnect();
        lowShelf.disconnect();
        highShelf.disconnect();
        compressor.disconnect();
        limiterClip.disconnect();
        masterGain.disconnect();
        reverbInput.disconnect();
        convolver.disconnect();
        reverbReturn.disconnect();
        delayInput.disconnect();
        leftDelay.disconnect();
        delayBandpass.disconnect();
        rightDelay.disconnect();
        crossFeedback.disconnect();
        leftPan.disconnect();
        rightPan.disconnect();
        delayReturn.disconnect();
      },
    };
  }

  function getKarplusBuffer(engine, frequencyHz, durationSeconds, brightness) {
    const sampleRate = engine.audioCtx.sampleRate;
    const roundedFreq = Math.round(frequencyHz * 10) / 10;
    const roundedDur = Math.round(durationSeconds * 20) / 20;
    const roundedBright = Math.round(brightness * 20) / 20;
    const cacheKey = roundedFreq + ':' + roundedDur + ':' + roundedBright;
    const cached = engine.karplusCache.get(cacheKey);
    if (cached) {
      return cached;
    }

    const delayLength = Math.max(2, Math.round(sampleRate / frequencyHz));
    const totalSamples = Math.max(delayLength + 1, Math.ceil(sampleRate * durationSeconds));
    const buffer = engine.audioCtx.createBuffer(1, totalSamples, sampleRate);
    const outputData = buffer.getChannelData(0);
    const delayLine = new Float32Array(delayLength);

    let excitationPrev = 0;
    for (let lineIndex = 0; lineIndex < delayLength; lineIndex++) {
      const whiteSample = Math.random() * 2 - 1;
      excitationPrev = excitationPrev * (1 - brightness * 0.65) + whiteSample * (brightness * 0.65 + 0.35);
      delayLine[lineIndex] = excitationPrev;
    }

    const decayFactor = 0.992 + brightness * 0.0055;
    const blendWeight = 0.5 + (1 - brightness) * 0.35;
    let readIndex = 0;
    for (let sampleIndex = 0; sampleIndex < totalSamples; sampleIndex++) {
      const nextIndex = (readIndex + 1) % delayLength;
      const currentVal = delayLine[readIndex];
      outputData[sampleIndex] = currentVal;
      delayLine[readIndex] = decayFactor * (currentVal * blendWeight + delayLine[nextIndex] * (1 - blendWeight));
      readIndex = nextIndex;
    }

    engine.karplusCache.set(cacheKey, buffer);
    return buffer;
  }

  function buildSongBuses(engine, song) {
    const audioCtx = engine.audioCtx;
    const songBus = audioCtx.createGain();
    songBus.gain.value = GAIN_FLOOR;
    songBus.connect(engine.masterInput);

    const reverbSend = audioCtx.createGain();
    reverbSend.gain.value = song.reverbSend;
    reverbSend.connect(engine.reverbInput);

    const delaySend = audioCtx.createGain();
    delaySend.gain.value = song.delaySend;
    delaySend.connect(engine.delayInput);

    const dryBus = audioCtx.createGain();
    dryBus.connect(songBus);

    const wetBus = audioCtx.createGain();
    wetBus.connect(songBus);
    wetBus.connect(reverbSend);

    const delayBus = audioCtx.createGain();
    delayBus.connect(songBus);
    delayBus.connect(reverbSend);
    delayBus.connect(delaySend);

    const pumpBus = audioCtx.createGain();
    pumpBus.gain.value = 1.0;
    pumpBus.connect(songBus);
    pumpBus.connect(reverbSend);

    return {
      songBus: songBus,
      dry: dryBus,
      wet: wetBus,
      delay: delayBus,
      pump: pumpBus,
      reverbSend: reverbSend,
      delaySend: delaySend,
    };
  }

  function applyFilterChain(audioCtx, inputNode, chainSpecs, startTime, releaseEnd, nodesToDisconnect) {
    let currentNode = inputNode;
    if (!chainSpecs || chainSpecs.length === 0) {
      return currentNode;
    }
    for (let stageIndex = 0; stageIndex < chainSpecs.length; stageIndex++) {
      const spec = chainSpecs[stageIndex];
      if (spec.type === 'shaper') {
        const preGain = audioCtx.createGain();
        preGain.gain.value = spec.drive;
        const shaper = audioCtx.createWaveShaper();
        shaper.curve = spec.curveData;
        shaper.oversample = '2x';
        currentNode.connect(preGain);
        preGain.connect(shaper);
        nodesToDisconnect.push(preGain, shaper);
        currentNode = shaper;
      } else if (spec.type === 'filter') {
        const filterNode = audioCtx.createBiquadFilter();
        filterNode.type = spec.filterType;
        filterNode.frequency.setValueAtTime(spec.freq, startTime);
        if (spec.freqEnd && spec.freqEnd > 0) {
          filterNode.frequency.exponentialRampToValueAtTime(spec.freqEnd, releaseEnd);
        }
        if (spec.qFactor !== undefined) {
          filterNode.Q.value = spec.qFactor;
        }
        if (spec.gainDb !== undefined) {
          filterNode.gain.value = spec.gainDb;
        }
        currentNode.connect(filterNode);
        nodesToDisconnect.push(filterNode);
        currentNode = filterNode;
      }
    }
    return currentNode;
  }

  // Layer 2: Patch Evaluator compiles declarative instrument patches into a
  // trigger(event, startTime, stepSeconds, velocityScale) runtime.
  function createSongRuntime(engine, buses, instruments) {
    const audioCtx = engine.audioCtx;
    const compiled = Object.create(null);
    const sharedNodesToDispose = [];
    const instrumentNames = Object.keys(instruments);

    for (let nameIndex = 0; nameIndex < instrumentNames.length; nameIndex++) {
      const instName = instrumentNames[nameIndex];
      const rawPatch = instruments[instName];
      const compiledChain = (rawPatch.chain || []).map(function (stage) {
        if (stage.type === 'shaper') {
          const curveData = engine.curves[stage.curve] || engine.curves.overdrive;
          return Object.assign({}, stage, { curveData: curveData });
        }
        return stage;
      });
      const periodicWave = (rawPatch.source && rawPatch.source.type === 'periodic')
        ? createPeriodicFromHarmonics(audioCtx, rawPatch.source.harmonics)
        : null;
      const hasDynamicChain = compiledChain.some(function (stage) {
        return stage.type === 'filter' && stage.freqEnd && stage.freqEnd > 0;
      });
      const destBus = buses[rawPatch.bus] || buses.wet;
      const panValue = rawPatch.pan || 0;

      // Build one persistent per-instrument output bus (static filter/shaper chain + panner)
      // when the patch has no per-note filter sweeps, avoiding per-note filter/shaper/panner allocation.
      let sharedBus = null;
      let sharedPanner = null;
      let postChainBus = destBus;
      if (!hasDynamicChain) {
        if (compiledChain.length > 0 || Math.abs(panValue) > 0.01 || rawPatch.busGain !== undefined) {
          const entryNode = audioCtx.createGain();
          entryNode.gain.value = 1.0;
          sharedNodesToDispose.push(entryNode);
          let tailNode = applyFilterChain(audioCtx, entryNode, compiledChain, 0, 0, sharedNodesToDispose);
          if (rawPatch.busGain !== undefined) {
            const outGainNode = audioCtx.createGain();
            outGainNode.gain.value = rawPatch.busGain;
            tailNode.connect(outGainNode);
            sharedNodesToDispose.push(outGainNode);
            tailNode = outGainNode;
          }
          if (Math.abs(panValue) > 0.01) {
            const pannerNode = audioCtx.createStereoPanner();
            pannerNode.pan.value = clampValue(panValue, -1, 1);
            tailNode.connect(pannerNode);
            pannerNode.connect(destBus);
            sharedNodesToDispose.push(pannerNode);
            postChainBus = pannerNode;
          } else {
            tailNode.connect(destBus);
          }
          sharedBus = entryNode;
        } else {
          sharedBus = destBus;
        }
      } else if (Math.abs(panValue) > 0.01) {
        sharedPanner = audioCtx.createStereoPanner();
        sharedPanner.pan.value = clampValue(panValue, -1, 1);
        sharedPanner.connect(destBus);
        sharedNodesToDispose.push(sharedPanner);
        postChainBus = sharedPanner;
      }

      const sourceSpec = rawPatch.source || {};
      const needsSumBus = Boolean(rawPatch.layer || sourceSpec.bodyWave);
      const needsMainMix = Boolean(sourceSpec.mainMix !== undefined && sourceSpec.mainMix !== 1.0);

      compiled[instName] = Object.assign({}, rawPatch, {
        compiledChain: compiledChain,
        periodicWave: periodicWave,
        hasDynamicChain: hasDynamicChain,
        destBus: destBus,
        sharedBus: sharedBus,
        sharedPanner: sharedPanner,
        postChainBus: postChainBus,
        needsSumBus: needsSumBus,
        needsMainMix: needsMainMix,
      });
    }

    function triggerSingleNote(patch, midiNote, bendToMidi, bendSeconds, startTime, durationSeconds, gainLevel, panOverride) {
      const sourceSpec = patch.source;
      const envSpec = patch.env || {};
      const safeDur = Math.max(0.04, durationSeconds);
      const releaseTail = envSpec.release !== undefined ? envSpec.release : 0.04;
      const releaseEnd = startTime + safeDur + releaseTail;
      const nodesToDisconnect = [];
      const stoppableSources = [];

      const envGain = audioCtx.createGain();
      const attackSeconds = envSpec.attack !== undefined ? envSpec.attack : 0.006;
      const holdRatio = envSpec.holdRatio !== undefined ? envSpec.holdRatio : 0.72;
      const sustainRatio = envSpec.sustainRatio !== undefined ? envSpec.sustainRatio : 0.85;
      envGain.gain.setValueAtTime(GAIN_FLOOR, startTime);
      envGain.gain.linearRampToValueAtTime(gainLevel, startTime + Math.min(attackSeconds, safeDur * 0.35));
      if (holdRatio > 0) {
        envGain.gain.setValueAtTime(gainLevel * sustainRatio, startTime + safeDur * holdRatio);
      }
      envGain.gain.exponentialRampToValueAtTime(GAIN_FLOOR, releaseEnd);
      nodesToDisconnect.push(envGain);

      // Route envelope output to the shared per-instrument bus when available.
      const useSharedBus = !patch.hasDynamicChain && panOverride === undefined;
      let sourceTarget = envGain;
      let sumBus = null;

      if (patch.hasDynamicChain || patch.trem || patch.needsSumBus) {
        sumBus = audioCtx.createGain();
        sumBus.gain.value = 1.0;
        nodesToDisconnect.push(sumBus);
        sourceTarget = sumBus;
      }

      const fromHz = midiNote !== null && midiNote !== undefined ? midiToHz(midiNote) : (sourceSpec.startHz || 200);
      const toHz = bendToMidi !== null && bendToMidi !== undefined ? midiToHz(bendToMidi) : (sourceSpec.endHz || fromHz);

      if (sourceSpec.type === 'karplus') {
        const bufferDur = Math.max(0.16, safeDur + releaseTail);
        const bufSrc = audioCtx.createBufferSource();
        bufSrc.buffer = getKarplusBuffer(engine, fromHz, bufferDur, sourceSpec.brightness);
        bufSrc.connect(sourceTarget);
        nodesToDisconnect.push(bufSrc);
        stoppableSources.push({ node: bufSrc, stopTime: startTime + bufferDur + 0.01 });
      } else if (sourceSpec.type === 'fm') {
        const carrierOsc = audioCtx.createOscillator();
        const modOsc = audioCtx.createOscillator();
        const modGain = audioCtx.createGain();
        carrierOsc.type = 'sine';
        modOsc.type = 'sine';
        carrierOsc.frequency.setValueAtTime(fromHz, startTime);
        modOsc.frequency.setValueAtTime(fromHz * sourceSpec.modRatio, startTime);
        const peakIndex = Math.max(1, fromHz * sourceSpec.modIndexPeak);
        modGain.gain.setValueAtTime(peakIndex, startTime);
        modGain.gain.exponentialRampToValueAtTime(Math.max(1, peakIndex * 0.08), startTime + Math.min(sourceSpec.modDecay, safeDur));
        modOsc.connect(modGain);
        modGain.connect(carrierOsc.frequency);
        carrierOsc.connect(sourceTarget);
        nodesToDisconnect.push(carrierOsc, modOsc, modGain);
        stoppableSources.push({ node: carrierOsc, stopTime: releaseEnd + 0.02 });
        stoppableSources.push({ node: modOsc, stopTime: releaseEnd + 0.02 });
      } else if (sourceSpec.type === 'periodic' || sourceSpec.type === 'osc') {
        const startOscHz = sourceSpec.pitchStartMult ? fromHz * sourceSpec.pitchStartMult : fromHz;
        const targetOscHz = sourceSpec.pitchStartMult ? fromHz : toHz;
        const detuneList = Array.isArray(sourceSpec.detuneCents) && sourceSpec.detuneCents.length > 0
          ? sourceSpec.detuneCents
          : [0];
        const oscTargets = [];
        for (let detIdx = 0; detIdx < detuneList.length; detIdx++) {
          const mainOsc = audioCtx.createOscillator();
          if (sourceSpec.type === 'periodic') {
            mainOsc.setPeriodicWave(patch.periodicWave);
          } else {
            mainOsc.type = sourceSpec.wave;
          }
          mainOsc.frequency.setValueAtTime(startOscHz, startTime);
          if (detuneList[detIdx] !== 0) {
            mainOsc.detune.setValueAtTime(detuneList[detIdx], startTime);
          }
          if (Math.abs(targetOscHz - startOscHz) > 0.25) {
            const rampSeconds = bendSeconds > 0 ? bendSeconds : (sourceSpec.pitchDecay || 0.08);
            mainOsc.frequency.exponentialRampToValueAtTime(targetOscHz, startTime + Math.min(Math.max(0.015, rampSeconds), safeDur * 0.85));
          }
          if (patch.needsMainMix) {
            const mainMix = audioCtx.createGain();
            mainMix.gain.value = sourceSpec.mainMix;
            mainOsc.connect(mainMix);
            mainMix.connect(sourceTarget);
            nodesToDisconnect.push(mainOsc, mainMix);
          } else {
            mainOsc.connect(sourceTarget);
            nodesToDisconnect.push(mainOsc);
          }
          stoppableSources.push({ node: mainOsc, stopTime: releaseEnd + 0.02 });
          oscTargets.push(mainOsc);
        }

        if (sourceSpec.bodyWave) {
          const bodyOsc = audioCtx.createOscillator();
          bodyOsc.type = sourceSpec.bodyWave;
          const detuneMult = sourceSpec.bodyRatio || 1.002;
          bodyOsc.frequency.setValueAtTime(fromHz * detuneMult, startTime);
          if (Math.abs(toHz - fromHz) > 0.25) {
            const rampSeconds = bendSeconds > 0 ? bendSeconds : 0.08;
            bodyOsc.frequency.exponentialRampToValueAtTime(toHz * detuneMult, startTime + Math.min(Math.max(0.015, rampSeconds), safeDur * 0.85));
          }
          const bodyMix = audioCtx.createGain();
          bodyMix.gain.value = sourceSpec.bodyMix !== undefined ? sourceSpec.bodyMix : 0.58;
          bodyOsc.connect(bodyMix);
          bodyMix.connect(sourceTarget);
          nodesToDisconnect.push(bodyOsc, bodyMix);
          stoppableSources.push({ node: bodyOsc, stopTime: releaseEnd + 0.02 });
          oscTargets.push(bodyOsc);
        }

        if (patch.vib) {
          const vibLfo = audioCtx.createOscillator();
          const vibGain = audioCtx.createGain();
          vibLfo.type = 'sine';
          vibLfo.frequency.setValueAtTime(patch.vib.rate, startTime);
          vibGain.gain.setValueAtTime(patch.vib.startDepth || 0, startTime);
          vibGain.gain.linearRampToValueAtTime(toHz * patch.vib.depthRatio, startTime + Math.min(patch.vib.ramp, safeDur * 0.55));
          vibLfo.connect(vibGain);
          for (let targetIndex = 0; targetIndex < oscTargets.length; targetIndex++) {
            vibGain.connect(oscTargets[targetIndex].frequency);
          }
          nodesToDisconnect.push(vibLfo, vibGain);
          stoppableSources.push({ node: vibLfo, stopTime: releaseEnd + 0.02 });
        }
      } else if (sourceSpec.type === 'noise') {
        const noiseSrc = audioCtx.createBufferSource();
        noiseSrc.buffer = engine.noiseBuffer;
        noiseSrc.loop = Boolean(sourceSpec.loop);
        if (sourceSpec.gain !== undefined && sourceSpec.gain !== 1) {
          const noiseGain = audioCtx.createGain();
          noiseGain.gain.value = sourceSpec.gain;
          noiseSrc.connect(noiseGain);
          noiseGain.connect(sourceTarget);
          nodesToDisconnect.push(noiseGain);
        } else {
          noiseSrc.connect(sourceTarget);
        }
        nodesToDisconnect.push(noiseSrc);
        stoppableSources.push({ node: noiseSrc, stopTime: releaseEnd + 0.02, offset: Math.random() * 0.4 });
      } else if (sourceSpec.type === 'metal') {
        const clusterGain = audioCtx.createGain();
        clusterGain.gain.value = sourceSpec.clusterGain !== undefined ? sourceSpec.clusterGain : 0.14;
        clusterGain.connect(sourceTarget);
        nodesToDisconnect.push(clusterGain);
        for (let ratioIndex = 0; ratioIndex < sourceSpec.ratios.length; ratioIndex++) {
          const metalOsc = audioCtx.createOscillator();
          metalOsc.type = 'square';
          metalOsc.frequency.value = sourceSpec.ratios[ratioIndex] * sourceSpec.multiplier;
          metalOsc.connect(clusterGain);
          nodesToDisconnect.push(metalOsc);
          stoppableSources.push({ node: metalOsc, stopTime: releaseEnd + 0.02 });
        }
      }

      if (patch.layer) {
        const layerSpec = patch.layer;
        if (layerSpec.type === 'noise') {
          const layerSrc = audioCtx.createBufferSource();
          layerSrc.buffer = engine.noiseBuffer;
          const layerFilter = audioCtx.createBiquadFilter();
          layerFilter.type = layerSpec.filter.filterType;
          layerFilter.frequency.value = layerSpec.filter.freq;
          if (layerSpec.filter.qFactor !== undefined) {
            layerFilter.Q.value = layerSpec.filter.qFactor;
          }
          const layerGain = audioCtx.createGain();
          layerGain.gain.setValueAtTime(layerSpec.gain, startTime);
          layerGain.gain.exponentialRampToValueAtTime(Math.max(GAIN_FLOOR, layerSpec.endGain || 0.012), startTime + Math.min(layerSpec.decay, safeDur));
          layerSrc.connect(layerFilter);
          layerFilter.connect(layerGain);
          layerGain.connect(sourceTarget);
          nodesToDisconnect.push(layerSrc, layerFilter, layerGain);
          stoppableSources.push({ node: layerSrc, stopTime: releaseEnd + 0.02, offset: Math.random() * 0.35 });
        } else if (layerSpec.type === 'karplus') {
          const pickDur = Math.min(layerSpec.maxDur, safeDur + 0.08);
          const pickSrc = audioCtx.createBufferSource();
          pickSrc.buffer = getKarplusBuffer(engine, fromHz, pickDur, layerSpec.brightness);
          const pickGain = audioCtx.createGain();
          pickGain.gain.setValueAtTime(layerSpec.gain, startTime);
          pickGain.gain.exponentialRampToValueAtTime(Math.max(GAIN_FLOOR, layerSpec.endGain || 0.05), startTime + Math.min(layerSpec.decay, safeDur * 0.5));
          pickSrc.connect(pickGain);
          pickGain.connect(sourceTarget);
          nodesToDisconnect.push(pickSrc, pickGain);
          stoppableSources.push({ node: pickSrc, stopTime: Math.min(releaseEnd + 0.02, startTime + pickDur + 0.02) });
        } else if (layerSpec.type === 'tone') {
          const toneOsc = audioCtx.createOscillator();
          toneOsc.type = layerSpec.wave || 'triangle';
          toneOsc.frequency.setValueAtTime(layerSpec.startHz, startTime);
          if (layerSpec.endHz) {
            toneOsc.frequency.exponentialRampToValueAtTime(layerSpec.endHz, startTime + layerSpec.decay);
          }
          const toneGain = audioCtx.createGain();
          if (layerSpec.bypassChain) {
            toneGain.gain.setValueAtTime(gainLevel * layerSpec.gain, startTime);
            toneGain.gain.exponentialRampToValueAtTime(GAIN_FLOOR, startTime + layerSpec.decay);
            toneOsc.connect(toneGain);
            toneGain.connect(patch.postChainBus);
          } else {
            toneGain.gain.setValueAtTime(layerSpec.gain, startTime);
            toneGain.gain.exponentialRampToValueAtTime(GAIN_FLOOR, startTime + layerSpec.decay);
            toneOsc.connect(toneGain);
            toneGain.connect(sourceTarget);
          }
          nodesToDisconnect.push(toneOsc, toneGain);
          stoppableSources.push({ node: toneOsc, stopTime: startTime + layerSpec.decay + 0.02 });
        }
      }

      if (sumBus !== null) {
        let midNode = patch.hasDynamicChain
          ? applyFilterChain(audioCtx, sumBus, patch.compiledChain, startTime, releaseEnd, nodesToDisconnect)
          : sumBus;
        if (patch.trem) {
          const tremBus = audioCtx.createGain();
          tremBus.gain.value = 1.0;
          const tremLfo = audioCtx.createOscillator();
          const tremGain = audioCtx.createGain();
          tremLfo.type = 'sine';
          tremLfo.frequency.setValueAtTime(patch.trem.rate, startTime);
          tremGain.gain.setValueAtTime(0.0, startTime);
          tremGain.gain.linearRampToValueAtTime(patch.trem.depth, startTime + Math.min(patch.trem.ramp, safeDur * 0.5));
          tremLfo.connect(tremGain);
          tremGain.connect(tremBus.gain);
          midNode.connect(tremBus);
          nodesToDisconnect.push(tremBus, tremLfo, tremGain);
          stoppableSources.push({ node: tremLfo, stopTime: releaseEnd + 0.02 });
          midNode = tremBus;
        }
        midNode.connect(envGain);
      }

      if (useSharedBus) {
        envGain.connect(patch.sharedBus);
      } else if (panOverride !== undefined && Math.abs(panOverride) > 0.01) {
        const panner = audioCtx.createStereoPanner();
        panner.pan.value = clampValue(panOverride, -1, 1);
        envGain.connect(panner);
        panner.connect(patch.destBus);
        nodesToDisconnect.push(panner);
      } else if (patch.sharedPanner) {
        envGain.connect(patch.sharedPanner);
      } else {
        envGain.connect(patch.destBus);
      }

      if (stoppableSources.length > 0) {
        stoppableSources[0].node.onended = function () {
          for (let nodeIndex = 0; nodeIndex < nodesToDisconnect.length; nodeIndex++) {
            nodesToDisconnect[nodeIndex].disconnect();
          }
        };
      }
      for (let srcIndex = 0; srcIndex < stoppableSources.length; srcIndex++) {
        const entry = stoppableSources[srcIndex];
        if (entry.offset !== undefined) {
          entry.node.start(startTime, entry.offset);
        } else {
          entry.node.start(startTime);
        }
        entry.node.stop(entry.stopTime);
      }
    }

    function trigger(event, startTime, stepSeconds, velocityScale, transposeSemitones) {
      const patch = compiled[event.inst];
      if (!patch) {
        throw new Error('Unknown instrument in score: ' + String(event.inst));
      }
      const isPitched = patch.source && patch.source.type !== 'noise' && patch.source.type !== 'metal' && patch.source.startHz === undefined && event.inst !== 'rim';
      const shift = (isPitched && transposeSemitones) ? transposeSemitones : 0;
      const baseGain = (event.vel !== undefined ? event.vel : (patch.defaultGain || 0.2)) * velocityScale;
      const durationSeconds = event.durSec !== undefined
        ? event.durSec
        : (event.dur !== undefined ? stepSeconds * event.dur : (patch.defaultDurSec || stepSeconds));

      if (event.duck) {
        const duckTarget = buses[event.duck.bus] || buses.pump;
        duckTarget.gain.cancelScheduledValues(startTime);
        duckTarget.gain.setValueAtTime(event.duck.depth, startTime);
        duckTarget.gain.exponentialRampToValueAtTime(1.0, startTime + event.duck.release);
      }

      if (event.grace !== undefined) {
        const graceDur = event.graceDur !== undefined ? stepSeconds * event.graceDur : stepSeconds * 0.45;
        const graceGain = baseGain * (event.graceVelRatio !== undefined ? event.graceVelRatio : 0.78);
        triggerSingleNote(patch, event.grace + shift, null, 0, startTime, graceDur, graceGain, event.pan);
      }

      const mainStart = startTime + (event.graceOffset || 0);
      if (Array.isArray(event.notes)) {
        const strumSeconds = event.strum || 0;
        const noteCount = event.notes.length;
        for (let noteIndex = 0; noteIndex < noteCount; noteIndex++) {
          const orderIndex = strumSeconds >= 0 ? noteIndex : noteCount - 1 - noteIndex;
          const noteStart = mainStart + orderIndex * Math.abs(strumSeconds);
          triggerSingleNote(patch, event.notes[noteIndex] + shift, null, 0, noteStart, durationSeconds, baseGain, event.pan);
        }
      } else {
        triggerSingleNote(
          patch,
          event.note !== undefined ? event.note + shift : null,
          event.bendTo !== undefined ? event.bendTo + shift : null,
          event.bendSec || 0,
          mainStart,
          durationSeconds,
          baseGain,
          event.pan
        );
      }
    }

    function dispose() {
      for (let nodeIndex = 0; nodeIndex < sharedNodesToDispose.length; nodeIndex++) {
        sharedNodesToDispose[nodeIndex].disconnect();
      }
    }

    return { trigger: trigger, dispose: dispose };
  }

  // Layer 3: Declarative Sheet-Music Compiler and Player.
  const REGISTERED_SONGS = [];
  const SONG_DESCRIPTORS = [];
  const PITCH_OFFSETS = {
    C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4,
    F: 5, 'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11,
  };

  function parsePitch(pitchText, patName) {
    const match = /^([A-G][#b]?)(-?\d)$/.exec(pitchText);
    if (!match || PITCH_OFFSETS[match[1]] === undefined) {
      throw new Error('Invalid pitch token "' + pitchText + '" in pattern "' + patName + '"');
    }
    const octave = Number(match[2]);
    return (octave + 1) * 12 + PITCH_OFFSETS[match[1]];
  }

  function parseGridSpec(patName, spec) {
    const events = [];
    const baseVel = spec.vel !== undefined ? spec.vel : 0.25;
    let stepCursor = 0;
    for (let charIndex = 0; charIndex < spec.grid.length; charIndex++) {
      const ch = spec.grid.charAt(charIndex);
      if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r') {
        continue;
      }
      if (ch === '|') {
        if (stepCursor % STEPS_PER_BAR !== 0) {
          throw new Error('Barline misaligned at step ' + stepCursor + ' in grid pattern "' + patName + '"');
        }
        continue;
      }
      if (ch === '.' || ch === '-') {
        stepCursor += 1;
        continue;
      }
      let hitVel;
      let hitDurSec = spec.durSec;
      if (ch === 'X') {
        hitVel = spec.accentVel !== undefined ? spec.accentVel : baseVel * 1.25;
        hitDurSec = spec.accentDurSec !== undefined ? spec.accentDurSec : hitDurSec;
      } else if (ch === 'x') {
        hitVel = baseVel;
      } else if (ch === 'o') {
        hitVel = spec.softVel !== undefined ? spec.softVel : baseVel * 0.65;
        hitDurSec = spec.softDurSec !== undefined ? spec.softDurSec : hitDurSec;
      } else if (ch === 'g') {
        hitVel = spec.ghostVel !== undefined ? spec.ghostVel : baseVel * 0.25;
        hitDurSec = spec.ghostDurSec !== undefined ? spec.ghostDurSec : hitDurSec;
      } else {
        throw new Error('Invalid grid character "' + ch + '" in pattern "' + patName + '"');
      }
      const evt = { at: stepCursor, inst: spec.inst, vel: hitVel };
      if (hitDurSec !== undefined) { evt.durSec = hitDurSec; }
      if (spec.dur !== undefined) { evt.dur = spec.dur; }
      if (spec.note !== undefined) { evt.note = typeof spec.note === 'string' ? parsePitch(spec.note, patName) : spec.note; }
      if (spec.pan !== undefined) { evt.pan = spec.pan; }
      if (spec.duck !== undefined) { evt.duck = spec.duck; }
      events.push(evt);
      stepCursor += 1;
    }
    const bars = spec.bars !== undefined ? spec.bars : Math.max(1, Math.ceil(stepCursor / STEPS_PER_BAR));
    return { bars: bars, events: events };
  }

  function parseNoteSpec(patName, spec) {
    const events = [];
    const tokens = spec.notes.trim().split(/\s+/);
    const baseVel = spec.vel !== undefined ? spec.vel : 0.2;
    const gate = spec.gate !== undefined ? spec.gate : 1.0;
    let stepCursor = 0;

    for (let tokIdx = 0; tokIdx < tokens.length; tokIdx++) {
      const token = tokens[tokIdx];
      if (!token) {
        continue;
      }
      if (token === '|') {
        if (stepCursor % STEPS_PER_BAR !== 0) {
          throw new Error('Barline misaligned at step ' + stepCursor + ' in note pattern "' + patName + '"');
        }
        continue;
      }
      if (token.charAt(0) === '.') {
        const restCount = token.length === 1 ? 1 : Number(token.slice(1));
        if (!Number.isFinite(restCount) || restCount <= 0) {
          throw new Error('Invalid rest token "' + token + '" in pattern "' + patName + '"');
        }
        stepCursor += restCount;
        continue;
      }

      let body = token;
      let velVal = baseVel;
      const atIdx = body.indexOf('@');
      if (atIdx !== -1) {
        velVal = Number(body.slice(atIdx + 1));
        if (!Number.isFinite(velVal) || velVal <= 0) {
          throw new Error('Invalid velocity in "' + token + '" in pattern "' + patName + '"');
        }
        body = body.slice(0, atIdx);
      }

      let stepSpan = 1;
      let noteDur = null;
      const colonIdx = body.indexOf(':');
      if (colonIdx !== -1) {
        const durPart = body.slice(colonIdx + 1);
        const plusIdx = durPart.indexOf('+');
        if (plusIdx !== -1) {
          noteDur = Number(durPart.slice(0, plusIdx));
          stepSpan = Number(durPart.slice(plusIdx + 1));
        } else {
          stepSpan = Number(durPart);
          noteDur = stepSpan;
        }
        if (!Number.isFinite(stepSpan) || stepSpan <= 0 || !Number.isFinite(noteDur) || noteDur <= 0) {
          throw new Error('Invalid duration in "' + token + '" in pattern "' + patName + '"');
        }
        body = body.slice(0, colonIdx);
      } else {
        noteDur = spec.dur !== undefined ? spec.dur : 1;
      }

      const evt = { at: stepCursor, inst: spec.inst, dur: noteDur * gate, vel: velVal };
      if (spec.strum !== undefined) { evt.strum = spec.strum; }
      if (spec.pan !== undefined) { evt.pan = spec.pan; }

      if (body.charAt(0) === '[' && body.charAt(body.length - 1) === ']') {
        const chordParts = body.slice(1, -1).split(',');
        evt.notes = chordParts.map(function (part) { return parsePitch(part, patName); });
      } else if (body.indexOf('>') !== -1) {
        const bendParts = body.split('>');
        evt.note = parsePitch(bendParts[0], patName);
        const targetPart = bendParts[1];
        const tildeIdx = targetPart.indexOf('~');
        if (tildeIdx !== -1) {
          evt.bendTo = parsePitch(targetPart.slice(0, tildeIdx), patName);
          evt.bendSec = Number(targetPart.slice(tildeIdx + 1));
        } else {
          evt.bendTo = parsePitch(targetPart, patName);
          evt.bendSec = spec.bendSec !== undefined ? spec.bendSec : 0.12;
        }
      } else if (body.indexOf('/') !== -1) {
        const graceParts = body.split('/');
        evt.grace = parsePitch(graceParts[0], patName);
        evt.note = parsePitch(graceParts[1], patName);
        evt.graceOffset = spec.graceOffset !== undefined ? spec.graceOffset : 0.022;
        evt.graceDur = spec.graceDur !== undefined ? spec.graceDur : 0.45;
        evt.graceVelRatio = spec.graceVelRatio !== undefined ? spec.graceVelRatio : 0.72;
      } else {
        evt.note = parsePitch(body, patName);
      }

      events.push(evt);
      stepCursor += stepSpan;
    }

    const bars = spec.bars !== undefined ? spec.bars : Math.max(1, Math.ceil(stepCursor / STEPS_PER_BAR));
    return { bars: bars, events: events };
  }

  function expandPatternDef(patName, patDef) {
    if (Array.isArray(patDef.events)) {
      return { bars: patDef.bars, events: patDef.events };
    }
    if (typeof patDef.grid === 'string') {
      return parseGridSpec(patName, patDef);
    }
    if (typeof patDef.notes === 'string') {
      return parseNoteSpec(patName, patDef);
    }
    if (Array.isArray(patDef.tracks)) {
      let maxBars = patDef.bars || 1;
      const merged = [];
      for (let trackIdx = 0; trackIdx < patDef.tracks.length; trackIdx++) {
        const sub = expandPatternDef(patName + '[' + trackIdx + ']', patDef.tracks[trackIdx]);
        if (sub.bars > maxBars) {
          maxBars = sub.bars;
        }
        for (let evtIdx = 0; evtIdx < sub.events.length; evtIdx++) {
          merged.push(sub.events[evtIdx]);
        }
      }
      return { bars: maxBars, events: merged };
    }
    throw new Error('Pattern "' + patName + '" must define events, grid, notes, or tracks.');
  }

  function compileSong(songDef) {
    const score = songDef.score;
    let totalBars = 0;
    for (let secIndex = 0; secIndex < score.sections.length; secIndex++) {
      totalBars += score.sections[secIndex].bars;
    }

    // Index each pattern's events by step for O(1) lookup during scheduling.
    const indexedPatterns = Object.create(null);
    const patternNames = Object.keys(score.patterns);
    for (let patIndex = 0; patIndex < patternNames.length; patIndex++) {
      const patName = patternNames[patIndex];
      const expanded = expandPatternDef(patName, score.patterns[patName]);
      const totalPatternSteps = expanded.bars * STEPS_PER_BAR;
      const byStep = Object.create(null);
      for (let evtIndex = 0; evtIndex < expanded.events.length; evtIndex++) {
        const evt = expanded.events[evtIndex];
        const stepKey = evt.at;
        if (!byStep[stepKey]) {
          byStep[stepKey] = [];
        }
        byStep[stepKey].push(evt);
      }
      indexedPatterns[patName] = { totalSteps: totalPatternSteps, byStep: byStep };
    }

    return {
      def: songDef,
      totalBars: totalBars,
      indexedPatterns: indexedPatterns,
    };
  }

  function registerSong(songDef) {
    const compiled = compileSong(songDef);
    const songIndex = REGISTERED_SONGS.length;
    const totalSteps = compiled.totalBars * STEPS_PER_BAR;
    const sixteenthSeconds = 60 / songDef.score.bpm / 4;
    REGISTERED_SONGS.push(compiled);
    SONG_DESCRIPTORS.push({
      index: songIndex,
      id: songDef.id,
      title: songDef.title,
      style: songDef.style,
      bpm: songDef.score.bpm,
      keyLabel: songDef.keyLabel,
      totalBars: compiled.totalBars,
      totalSteps: totalSteps,
      synthesisSummary: songDef.synthesisSummary,
      loopDurationSeconds: totalSteps * sixteenthSeconds,
    });
  }

  function resolveSection(compiledSong, songBar) {
    const sections = compiledSong.def.score.sections;
    let cursorBar = 0;
    for (let secIndex = 0; secIndex < sections.length; secIndex++) {
      const sectionEntry = sections[secIndex];
      if (songBar < cursorBar + sectionEntry.bars) {
        return {
          section: sectionEntry,
          sectionName: sectionEntry.name,
          sectionLabel: SECTION_LABELS[sectionEntry.name] || sectionEntry.name,
          barInSection: songBar - cursorBar,
        };
      }
      cursorBar += sectionEntry.bars;
    }
    const fallback = sections[sections.length - 1];
    return {
      section: fallback,
      sectionName: fallback.name,
      sectionLabel: SECTION_LABELS[fallback.name] || fallback.name,
      barInSection: 0,
    };
  }

  function computeStepOffset(score, stepIndex, stepSeconds) {
    const swingOffset = (stepIndex % 2 === 1 && score.swing) ? stepSeconds * score.swing : 0;
    const eighthOffset = (stepIndex % 4 === 2 && score.eighthSwing) ? stepSeconds * score.eighthSwing : 0;
    const jitterOffset = score.jitterSeconds
      ? (deterministicUnit(stepIndex * 17 + 5) - 0.5) * 2 * score.jitterSeconds
      : 0;
    return Math.max(0, swingOffset + eighthOffset + jitterOffset);
  }

  function resolveSongIndex(songIndexOrId) {
    if (typeof songIndexOrId === 'number' && Number.isInteger(songIndexOrId)) {
      if (songIndexOrId >= 0 && songIndexOrId < REGISTERED_SONGS.length) {
        return songIndexOrId;
      }
      throw new Error('Song index out of range: ' + String(songIndexOrId));
    }
    for (let songIndex = 0; songIndex < REGISTERED_SONGS.length; songIndex++) {
      if (REGISTERED_SONGS[songIndex].def.id === songIndexOrId) {
        return songIndex;
      }
    }
    throw new Error('Unknown song identifier: ' + String(songIndexOrId));
  }

  function getSongById(songId) {
    for (let songIndex = 0; songIndex < SONG_DESCRIPTORS.length; songIndex++) {
      if (SONG_DESCRIPTORS[songIndex].id === songId) {
        return SONG_DESCRIPTORS[songIndex];
      }
    }
    return null;
  }

  function pickRandomSong(excludeId) {
    const candidates = SONG_DESCRIPTORS.filter(function (desc) {
      return desc.id !== excludeId;
    });
    const pool = candidates.length > 0 ? candidates : SONG_DESCRIPTORS;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function createPlayer(config) {
    const externalAudioCtx = config.audioCtx;
    const externalDestination = config.destination;
    const initialVolume = config.volume;
    const onStateChange = config.onStateChange;
    const onError = config.onError;

    const state = {
      engine: null,
      sessionId: 0,
      playing: false,
      paused: false,
      playAllMode: false,
      songIndex: 0,
      clipDurationSeconds: null,
      gapSeconds: DEFAULT_GAP_SECONDS,
      clipStartAudioTime: 0,
      elapsedOffsetSeconds: 0,
      schedulerTimerId: null,
      gapTimerId: null,
      rafId: null,
      activeBuses: null,
      activeRuntime: null,
      bpmOverride: null,
      transposeSemitones: 0,
      volume: clampValue(typeof initialVolume === 'number' ? initialVolume : DEFAULT_VOLUME, 0, 1),
    };

    function getEffectiveBpm(compiled) {
      return state.bpmOverride !== null ? state.bpmOverride : compiled.def.score.bpm;
    }

    function getPublicState() {
      const desc = SONG_DESCRIPTORS[state.songIndex] || null;
      const compiled = REGISTERED_SONGS[state.songIndex] || null;
      const effectiveBpm = compiled ? getEffectiveBpm(compiled) : (desc ? desc.bpm : 0);
      const effectiveLoopSec = compiled ? (compiled.totalBars * STEPS_PER_BAR) * (60 / effectiveBpm / 4) : (desc ? desc.loopDurationSeconds : 0);
      let elapsedSeconds = 0;
      let sectionLabel = '';
      if (desc && compiled && (state.playing || state.paused)) {
        if (state.playing && state.engine) {
          elapsedSeconds = Math.max(0, state.engine.audioCtx.currentTime - state.clipStartAudioTime + state.elapsedOffsetSeconds);
        } else {
          elapsedSeconds = Math.max(0, state.elapsedOffsetSeconds);
        }
        const stepSec = 60 / effectiveBpm / 4;
        const currentBar = Math.floor(elapsedSeconds / (stepSec * STEPS_PER_BAR)) % compiled.totalBars;
        sectionLabel = resolveSection(compiled, currentBar).sectionLabel;
      }
      return {
        playing: state.playing,
        paused: state.paused,
        playAllMode: state.playAllMode,
        songIndex: state.songIndex,
        totalSongs: SONG_DESCRIPTORS.length,
        songId: desc ? desc.id : '',
        title: desc ? desc.title : '',
        style: desc ? desc.style : '',
        bpm: effectiveBpm,
        transposeSemitones: state.transposeSemitones,
        keyLabel: desc ? desc.keyLabel : '',
        sectionLabel: sectionLabel,
        elapsedSeconds: elapsedSeconds,
        clipDurationSeconds: state.clipDurationSeconds,
        loopDurationSeconds: effectiveLoopSec,
        volume: state.volume,
      };
    }

    function notifyStateChange() {
      if (typeof onStateChange === 'function') {
        onStateChange(getPublicState());
      }
    }

    function clearTimers() {
      if (state.schedulerTimerId !== null) {
        clearInterval(state.schedulerTimerId);
        state.schedulerTimerId = null;
      }
      if (state.gapTimerId !== null) {
        clearTimeout(state.gapTimerId);
        state.gapTimerId = null;
      }
      if (state.rafId !== null && typeof cancelAnimationFrame === 'function') {
        cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
    }

    function disconnectActiveBuses() {
      const buses = state.activeBuses;
      const runtime = state.activeRuntime;
      if (!buses || !state.engine) {
        return;
      }
      state.activeBuses = null;
      state.activeRuntime = null;
      const nowTime = state.engine.audioCtx.currentTime;
      buses.songBus.gain.cancelScheduledValues(nowTime);
      buses.songBus.gain.setValueAtTime(Math.max(GAIN_FLOOR, buses.songBus.gain.value), nowTime);
      buses.songBus.gain.exponentialRampToValueAtTime(GAIN_FLOOR, nowTime + FADE_OUT_SECONDS);
      setTimeout(function () {
        if (runtime && typeof runtime.dispose === 'function') {
          runtime.dispose();
        }
        buses.songBus.disconnect();
        buses.dry.disconnect();
        buses.wet.disconnect();
        buses.delay.disconnect();
        buses.pump.disconnect();
        buses.reverbSend.disconnect();
        buses.delaySend.disconnect();
      }, Math.ceil((FADE_OUT_SECONDS + 0.08) * 1000));
    }

    function ensureEngineReady() {
      if (!state.engine) {
        state.engine = createAudioEngine(externalAudioCtx, externalDestination, state.volume);
      }
      return state.engine;
    }

    function stop() {
      state.sessionId += 1;
      clearTimers();
      disconnectActiveBuses();
      state.playing = false;
      state.paused = false;
      state.playAllMode = false;
      state.clipDurationSeconds = null;
      state.elapsedOffsetSeconds = 0;
      state.bpmOverride = null;
      state.transposeSemitones = 0;
      notifyStateChange();
    }

    function pause() {
      if (!state.playing) {
        return;
      }
      const frozenElapsed = state.engine
        ? Math.max(0, state.engine.audioCtx.currentTime - state.clipStartAudioTime + state.elapsedOffsetSeconds)
        : Math.max(0, state.elapsedOffsetSeconds);
      state.sessionId += 1;
      clearTimers();
      disconnectActiveBuses();
      state.playing = false;
      state.paused = true;
      state.elapsedOffsetSeconds = frozenElapsed;
      notifyStateChange();
    }

    function resume() {
      if (!state.paused || REGISTERED_SONGS.length === 0) {
        return;
      }
      const compiled = REGISTERED_SONGS[state.songIndex];
      const stepSec = 60 / getEffectiveBpm(compiled) / 4;
      const totalSongSteps = compiled.totalBars * STEPS_PER_BAR;
      const resumeStep = Math.floor(state.elapsedOffsetSeconds / stepSec) % totalSongSteps;
      startSongInternal(state.songIndex, state.playAllMode, state.clipDurationSeconds, state.gapSeconds, resumeStep, true);
    }

    function runTickLoop(sessionId) {
      if (sessionId !== state.sessionId || !state.playing) {
        return;
      }
      notifyStateChange();
      if (typeof requestAnimationFrame === 'function') {
        state.rafId = requestAnimationFrame(function () {
          runTickLoop(sessionId);
        });
      }
    }

    function startSongInternal(songIndex, playAllMode, durationSeconds, gapSeconds, startStepIndex, preserveBpmOverride) {
      let engine;
      try {
        engine = ensureEngineReady();
      } catch (initError) {
        if (typeof onError === 'function') {
          onError(initError);
        }
        return;
      }

      state.sessionId += 1;
      const currentSession = state.sessionId;
      clearTimers();
      disconnectActiveBuses();

      if (!preserveBpmOverride) {
        state.bpmOverride = null;
        state.transposeSemitones = 0;
      }

      const compiled = REGISTERED_SONGS[songIndex];
      const songDef = compiled.def;
      const score = songDef.score;
      const initialStepSeconds = 60 / getEffectiveBpm(compiled) / 4;
      const totalSongSteps = compiled.totalBars * STEPS_PER_BAR;
      const initialStep = ((startStepIndex % totalSongSteps) + totalSongSteps) % totalSongSteps;

      state.songIndex = songIndex;
      state.paused = false;
      state.playAllMode = playAllMode;
      state.clipDurationSeconds = durationSeconds;
      state.gapSeconds = gapSeconds;
      state.elapsedOffsetSeconds = initialStep * initialStepSeconds;

      const resumePromise = engine.audioCtx.state === 'suspended' && typeof engine.audioCtx.resume === 'function'
        ? engine.audioCtx.resume()
        : Promise.resolve();

      resumePromise.then(function () {
        if (currentSession !== state.sessionId) {
          return;
        }
        const buses = buildSongBuses(engine, songDef);
        const runtime = createSongRuntime(engine, buses, songDef.instruments);
        state.activeBuses = buses;
        state.activeRuntime = runtime;
        const startAudioTime = engine.audioCtx.currentTime + 0.04;
        state.clipStartAudioTime = startAudioTime;
        state.playing = true;

        buses.songBus.gain.setValueAtTime(GAIN_FLOOR, startAudioTime);
        buses.songBus.gain.linearRampToValueAtTime(1.0, startAudioTime + FADE_IN_SECONDS);

        let nextStepTime = startAudioTime;
        let nextStepIndex = initialStep;

        function scheduleAhead() {
          if (currentSession !== state.sessionId || !state.playing) {
            return;
          }
          const horizonTime = engine.audioCtx.currentTime + LOOKAHEAD_SECONDS;
          while (nextStepTime < horizonTime) {
            const stepSeconds = 60 / getEffectiveBpm(compiled) / 4;
            const wrappedStep = nextStepIndex % totalSongSteps;
            const songBar = Math.floor(wrappedStep / STEPS_PER_BAR);
            const barStep = wrappedStep % STEPS_PER_BAR;
            const secCtx = resolveSection(compiled, songBar);
            const stepInSection = secCtx.barInSection * STEPS_PER_BAR + barStep;
            const scheduledTime = nextStepTime + computeStepOffset(score, wrappedStep, stepSeconds);
            const velocityScale = 0.88 + 0.12 * deterministicUnit(wrappedStep + 311);

            const tracks = secCtx.section.tracks;
            for (let trackIndex = 0; trackIndex < tracks.length; trackIndex++) {
              const trackSpec = tracks[trackIndex];
              const isObj = typeof trackSpec === 'object' && trackSpec !== null;
              if (isObj) {
                if (trackSpec.fromBar !== undefined && secCtx.barInSection < trackSpec.fromBar) {
                  continue;
                }
                if (trackSpec.toBar !== undefined && secCtx.barInSection >= trackSpec.toBar) {
                  continue;
                }
              }
              const patName = isObj ? trackSpec.pattern : trackSpec;
              const patData = compiled.indexedPatterns[patName];
              if (!patData) {
                throw new Error('Unknown pattern in section ' + secCtx.sectionName + ': ' + String(patName));
              }
              const patStep = stepInSection % patData.totalSteps;
              const stepEvents = patData.byStep[patStep];
              if (stepEvents) {
                for (let evtIndex = 0; evtIndex < stepEvents.length; evtIndex++) {
                  runtime.trigger(stepEvents[evtIndex], scheduledTime, stepSeconds, velocityScale, state.transposeSemitones);
                }
              }
            }

            nextStepTime += stepSeconds;
            nextStepIndex += 1;
          }
        }

        scheduleAhead();
        state.schedulerTimerId = setInterval(scheduleAhead, SCHEDULER_INTERVAL_MS);
        notifyStateChange();
        runTickLoop(currentSession);
      }).catch(function (resumeError) {
        if (typeof onError === 'function') {
          onError(resumeError);
        }
      });
    }

    function play(songIndexOrId, durationSeconds) {
      const resolvedIndex = resolveSongIndex(songIndexOrId);
      startSongInternal(resolvedIndex, false, durationSeconds === undefined ? null : durationSeconds, DEFAULT_GAP_SECONDS, 0);
    }

    function playAll(clipDurationSeconds, gapSeconds) {
      const clipSec = clipDurationSeconds !== undefined ? clipDurationSeconds : DEFAULT_CLIP_SECONDS;
      const gapSec = gapSeconds !== undefined ? gapSeconds : DEFAULT_GAP_SECONDS;
      startSongInternal(0, true, clipSec, gapSec, 0);
    }

    function next() {
      if (REGISTERED_SONGS.length === 0) {
        return;
      }
      const nextIndex = (state.songIndex + 1) % REGISTERED_SONGS.length;
      startSongInternal(nextIndex, state.playAllMode, state.clipDurationSeconds, state.gapSeconds, 0);
    }

    function seek(targetSeconds) {
      if ((!state.playing && !state.paused) || REGISTERED_SONGS.length === 0) {
        return;
      }
      const compiled = REGISTERED_SONGS[state.songIndex];
      const stepSec = 60 / getEffectiveBpm(compiled) / 4;
      const totalSongSteps = compiled.totalBars * STEPS_PER_BAR;
      const targetStep = Math.max(0, Math.floor(targetSeconds / stepSec)) % totalSongSteps;
      if (state.paused) {
        state.elapsedOffsetSeconds = targetStep * stepSec;
        notifyStateChange();
        return;
      }
      startSongInternal(state.songIndex, state.playAllMode, state.clipDurationSeconds, state.gapSeconds, targetStep, true);
    }

    function setBpm(nextBpm) {
      if (REGISTERED_SONGS.length === 0) {
        return;
      }
      const clampedBpm = clampValue(Math.round(Number(nextBpm)), 40, 240);
      if (!Number.isFinite(clampedBpm)) {
        return;
      }
      const compiled = REGISTERED_SONGS[state.songIndex];
      const oldBpm = getEffectiveBpm(compiled);
      if (oldBpm === clampedBpm) {
        return;
      }
      const totalSongSteps = compiled.totalBars * STEPS_PER_BAR;
      const oldLoopSec = totalSongSteps * (60 / oldBpm / 4);
      const newLoopSec = totalSongSteps * (60 / clampedBpm / 4);
      if (state.playing && state.engine) {
        const nowTime = state.engine.audioCtx.currentTime;
        const currentElapsed = Math.max(0, nowTime - state.clipStartAudioTime + state.elapsedOffsetSeconds);
        const progressRatio = (currentElapsed % oldLoopSec) / oldLoopSec;
        state.clipStartAudioTime = nowTime;
        state.elapsedOffsetSeconds = progressRatio * newLoopSec;
      } else if (state.paused) {
        const progressRatio = (state.elapsedOffsetSeconds % oldLoopSec) / oldLoopSec;
        state.elapsedOffsetSeconds = progressRatio * newLoopSec;
      }
      state.bpmOverride = clampedBpm;
      notifyStateChange();
    }

    function setTranspose(semitones) {
      const clamped = clampValue(Math.round(Number(semitones)), -12, 12);
      if (!Number.isFinite(clamped) || clamped === state.transposeSemitones) {
        return;
      }
      state.transposeSemitones = clamped;
      notifyStateChange();
    }

    function setVolume(normalizedVolume) {
      state.volume = clampValue(normalizedVolume, 0, 1);
      if (state.engine) {
        state.engine.masterGain.gain.setValueAtTime(state.volume, state.engine.audioCtx.currentTime);
      }
      notifyStateChange();
    }

    function dispose() {
      stop();
      if (state.engine) {
        const ownsCtx = state.engine.ownsAudioContext;
        const audioCtx = state.engine.audioCtx;
        state.engine.dispose();
        state.engine = null;
        if (ownsCtx && typeof audioCtx.close === 'function') {
          audioCtx.close();
        }
      }
    }

    return {
      play: play,
      playAll: playAll,
      next: next,
      pause: pause,
      resume: resume,
      stop: stop,
      seek: seek,
      setBpm: setBpm,
      setTranspose: setTranspose,
      setVolume: setVolume,
      getState: getPublicState,
      dispose: dispose,
    };
  }

  rootScope.AudioEngine = {
    SONGS: SONG_DESCRIPTORS,
    registerSong: registerSong,
    getSongById: getSongById,
    pickRandomSong: pickRandomSong,
    createPlayer: createPlayer,
  };
}(typeof window !== 'undefined' ? window : globalThis));
