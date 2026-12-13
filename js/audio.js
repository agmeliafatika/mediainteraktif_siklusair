// Mesin Audio, Musik Latar Penyemangat & Narasi Suara Bahasa Indonesia

const SoundEngine = (() => {
  let soundEnabled = true;
  let audioCtx = null;

  // State Musik Latar Games
  let musicPlaying = false;
  let musicTimer = null;
  let musicStep = 0;
  let musicTrack = 'ceria'; // 'ceria' | 'semangat' | 'custom'
  let musicVolume = 0.35;
  let customAudioEl = null;
  let isDucking = false;

  // Melodi ceria pentatonik & mayor untuk anak SD (frekuensi Hz, 0 = istirahat)
  const TRACKS = {
    anak: {
      tempoMs: 240,
      // Melodi riang ala lagu anak-anak hujan & bermain (G-E-G-E-D-E-F-G-A-G-E-C...)
      melody: [783.99, 659.25, 783.99, 659.25, 587.33, 659.25, 698.46, 0, 880.0, 783.99, 659.25, 523.25, 587.33, 659.25, 523.25, 0],
      bass: [261.63, 0, 196.0, 0, 174.61, 0, 196.0, 0, 220.0, 0, 261.63, 0, 196.0, 0, 261.63, 0]
    },
    ceria: {
      tempoMs: 220,
      melody: [523.25, 659.25, 783.99, 659.25, 880.0, 783.99, 659.25, 0, 587.33, 659.25, 698.46, 587.33, 523.25, 392.0, 523.25, 0],
      bass: [261.63, 0, 196.0, 0, 220.0, 0, 196.0, 0, 174.61, 0, 196.0, 0, 261.63, 196.0, 261.63, 0]
    },
    semangat: {
      tempoMs: 175,
      melody: [523.25, 523.25, 659.25, 783.99, 659.25, 783.99, 880.0, 0, 783.99, 698.46, 659.25, 587.33, 523.25, 659.25, 523.25, 0],
      bass: [261.63, 261.63, 196.0, 196.0, 220.0, 220.0, 196.0, 0, 174.61, 174.61, 196.0, 196.0, 261.63, 196.0, 261.63, 0]
    }
  };

  function getContext() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type = 'sine', gainVal = 0.12, delay = 0) {
    if (!soundEnabled || !freq) return;
    const ctx = getContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);

    gain.gain.setValueAtTime(0.001, ctx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.002, gainVal), ctx.currentTime + delay + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + duration + 0.02);
  }

  function playDrumTick(isKick) {
    if (!soundEnabled) return;
    const ctx = getContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const vol = musicVolume * (isDucking ? 0.25 : 0.7) * (isKick ? 0.14 : 0.05);

    osc.type = isKick ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(isKick ? 130 : 420, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(isKick ? 45 : 220, ctx.currentTime + 0.08);

    gain.gain.setValueAtTime(Math.max(0.002, vol), ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.09);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.1);
  }

  function startMusic(trackName) {
    if (trackName) musicTrack = trackName;
    if (!soundEnabled) return;
    stopMusic();
    musicPlaying = true;

    if (musicTrack === 'custom' && customAudioEl) {
      customAudioEl.loop = true;
      customAudioEl.volume = isDucking ? musicVolume * 0.25 : musicVolume;
      customAudioEl.play().catch(() => {});
      return;
    }

    const activeTrack = TRACKS[musicTrack] || TRACKS.ceria;
    musicStep = 0;

    const stepLoop = () => {
      if (!musicPlaying || !soundEnabled) return;
      const idx = musicStep % activeTrack.melody.length;
      const duckFactor = isDucking ? 0.25 : 1;
      const melNote = activeTrack.melody[idx];
      const bassNote = activeTrack.bass[idx];

      if (melNote) {
        playTone(melNote, activeTrack.tempoMs / 1000 * 0.85, 'triangle', 0.12 * musicVolume * duckFactor);
      }
      if (bassNote) {
        playTone(bassNote, activeTrack.tempoMs / 1000 * 0.9, 'sine', 0.1 * musicVolume * duckFactor);
      }
      if (idx % 2 === 0) {
        playDrumTick(idx % 4 === 0);
      }
      musicStep += 1;
    };

    stepLoop();
    musicTimer = setInterval(stepLoop, activeTrack.tempoMs);
  }

  function stopMusic() {
    musicPlaying = false;
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
    if (customAudioEl) {
      customAudioEl.pause();
    }
  }

  function setMusicVolume(val) {
    musicVolume = Math.max(0, Math.min(1, Number(val)));
    if (customAudioEl) {
      customAudioEl.volume = isDucking ? musicVolume * 0.25 : musicVolume;
    }
  }

  function setCustomTrack(file) {
    if (!file) return;
    if (customAudioEl) {
      customAudioEl.pause();
    }
    customAudioEl = new Audio(URL.createObjectURL(file));
    musicTrack = 'custom';
    startMusic('custom');
  }

  function isMusicPlaying() {
    return musicPlaying;
  }

  function playEffect(kind) {
    if (!soundEnabled) return;
    switch (kind) {
      case 'evaporasi':
        playTone(340, 0.14, 'sine', 0.12, 0);
        playTone(520, 0.16, 'sine', 0.12, 0.1);
        playTone(720, 0.2, 'triangle', 0.12, 0.2);
        break;
      case 'transpirasi':
        playTone(580, 0.14, 'triangle', 0.12, 0);
        playTone(460, 0.18, 'sine', 0.1, 0.12);
        break;
      case 'kondensasi':
        playTone(392, 0.16, 'sine', 0.12, 0);
        playTone(494, 0.16, 'sine', 0.12, 0.12);
        playTone(587, 0.22, 'sine', 0.12, 0.24);
        break;
      case 'presipitasi':
        playTone(640, 0.1, 'sine', 0.12, 0);
        playTone(480, 0.12, 'sine', 0.12, 0.09);
        playTone(320, 0.18, 'triangle', 0.14, 0.18);
        break;
      case 'infiltrasi':
        playTone(260, 0.18, 'sine', 0.12, 0);
        playTone(330, 0.18, 'sine', 0.12, 0.14);
        playTone(392, 0.24, 'sine', 0.12, 0.28);
        break;
      case 'catch':
        playTone(587.33, 0.08, 'sine', 0.12, 0);
        playTone(880.0, 0.12, 'triangle', 0.12, 0.06);
        break;
      case 'success':
        playTone(523.25, 0.12, 'triangle', 0.15, 0);
        playTone(659.25, 0.12, 'triangle', 0.15, 0.1);
        playTone(783.99, 0.14, 'triangle', 0.15, 0.2);
        playTone(1046.5, 0.28, 'triangle', 0.17, 0.31);
        break;
      case 'wrong':
        playTone(311.13, 0.14, 'triangle', 0.13, 0);
        playTone(261.63, 0.16, 'triangle', 0.13, 0.13);
        playTone(196.0, 0.26, 'sawtooth', 0.09, 0.27);
        break;
      default:
        playTone(480, 0.1, 'sine', 0.1, 0);
    }
  }

  function speak(text) {
    if (!soundEnabled || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'id-ID';
      utter.rate = 1.02;
      utter.pitch = 1.1;
      const voices = window.speechSynthesis.getVoices();
      const idVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('id'));
      if (idVoice) utter.voice = idVoice;

      isDucking = true;
      if (customAudioEl && musicPlaying) customAudioEl.volume = musicVolume * 0.25;
      utter.onend = () => {
        isDucking = false;
        if (customAudioEl && musicPlaying) customAudioEl.volume = musicVolume;
      };
      utter.onerror = () => {
        isDucking = false;
      };

      window.speechSynthesis.speak(utter);
    } catch (_) {
      isDucking = false;
    }
  }

  function stopSpeech() {
    isDucking = false;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  function toggle() {
    soundEnabled = !soundEnabled;
    if (!soundEnabled) {
      stopSpeech();
      stopMusic();
    }
    return soundEnabled;
  }

  function isEnabled() {
    return soundEnabled;
  }

  return {
    playEffect,
    speak,
    stopSpeech,
    toggle,
    isEnabled,
    startMusic,
    stopMusic,
    setMusicVolume,
    setCustomTrack,
    isMusicPlaying
  };
})();
