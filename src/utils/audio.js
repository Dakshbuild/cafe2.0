/**
 * Ambient Cafe Audio Synthesizer (Web Audio API)
 * Generates an organic, subtle, warm analog kissaten room tone (soft vinyl pink noise + warm sub drone).
 * Never autoplays; starts exclusively on user interaction.
 */

let audioCtx = null;
let masterGain = null;
let isPlaying = false;
let noiseNode = null;
let oscNode = null;

export function toggleAmbientSound(forceState) {
  if (typeof window === 'undefined') return false;

  const targetState = forceState !== undefined ? forceState : !isPlaying;

  if (targetState) {
    try {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioContextClass();
      }

      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      // Master Gain
      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(0.001, audioCtx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.05, audioCtx.currentTime + 2.5);
      masterGain.connect(audioCtx.destination);

      // Pink Noise Generator for warm tape/room tone
      const bufferSize = audioCtx.sampleRate * 2;
      const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
        b6 = white * 0.115926;
      }

      noiseNode = audioCtx.createBufferSource();
      noiseNode.buffer = noiseBuffer;
      noiseNode.loop = true;

      // Bandpass filter to make it sound like gentle distant room warmth
      const bandpass = audioCtx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime(450, audioCtx.currentTime);
      bandpass.Q.setValueAtTime(0.8, audioCtx.currentTime);

      noiseNode.connect(bandpass);
      bandpass.connect(masterGain);
      noiseNode.start();

      // Subtle warm resonant fundamental drone (55Hz sub A)
      oscNode = audioCtx.createOscillator();
      oscNode.type = 'sine';
      oscNode.frequency.setValueAtTime(55, audioCtx.currentTime);

      const oscGain = audioCtx.createGain();
      oscGain.gain.setValueAtTime(0.006, audioCtx.currentTime);

      oscNode.connect(oscGain);
      oscGain.connect(masterGain);
      oscNode.start();

      isPlaying = true;
      return true;
    } catch (e) {
      console.warn('Audio context init deferred:', e);
      return false;
    }
  } else {
    if (masterGain && audioCtx) {
      masterGain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.8);
      setTimeout(() => {
        if (noiseNode) {
          try { noiseNode.stop(); } catch (_) {}
          noiseNode = null;
        }
        if (oscNode) {
          try { oscNode.stop(); } catch (_) {}
          oscNode = null;
        }
      }, 900);
    }
    isPlaying = false;
    return false;
  }
}

export function getAudioState() {
  return isPlaying;
}
