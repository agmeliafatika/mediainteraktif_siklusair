// Mesin Audio, Musik Latar Penyemangat & Narasi Suara Bahasa Indonesia

const SoundEngine = (() => {
  let soundEnabled = true;
  let audioCtx = null;

  // State Musik Latar (Default: Lagu Naik Becak)
  let musicPlaying = false;
  let musicTimer = null;
  let musicStep = 0;
  let musicTrack = 'becak'; // 'becak' | 'custom'
  let musicVolume = 0.35;
  let customAudioEl = null;
  let isDucking = false;

  // Lagu Anak "Naik Becak" (Ibu Sud) dalam tangga nada C Mayor (null = tahan nada sebelumnya, 0 = jeda)
  const C5 = 523.25, D5 = 587.33, E5 = 659.25, F5 = 698.46, G5 = 783.99, A5 = 880.0;
  const C4 = 261.63, D4 = 293.66, F3 = 174.61, G3 = 196.0;

  const TRACKS = {
    becak: {
      tempoMs: 205,
      melody: [
        // "Saya mau tamasya, berkeliling-keliling kota"
        E5, F5, G5, null, G5, G5, G5, null,
        G5, G5, A5, G5, F5, null, null, 0,
        // "Hendak melihat-lihat, keramaian yang ada"
        E5, F5, G5, null, G5, G5, G5, null,
        G5, A5, G5, F5, E5, null, null, 0,
        // "Saya panggilkan becak, kereta tak berkuda"
        C5, D5, E5, null, E5, E5, E5, null,
        E5, E5, F5, E5, D5, null, null, 0,
        // "Becak, becak, coba bawa saya"
        C5, null, null, 0, D5, null, null, 0,
        E5, F5, E5, D5, C5, null, null, 0
      ],
      bass: [
        C4, 0, G3, 0, C4, 0, G3, 0,
        G3, 0, F3, 0, G3, 0, F3, 0,
        C4, 0, G3, 0, C4, 0, G3, 0,
        G3, 0, F3, 0, C4, 0, G3, 0,
        C4, 0, G3, 0, C4, 0, G3, 0,
        G3, 0, F3, 0, D4, 0, G3, 0,
        C4, 0, G3, 0, D4, 0, G3, 0,
        G3, 0, F3, 0, C4, 0, C4, 0
      ]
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

    const activeTrack = TRACKS[musicTrack] || TRACKS.becak;
    musicStep = 0;

    const stepLoop = () => {
      if (!musicPlaying || !soundEnabled) return;
      const len = activeTrack.melody.length;
      const idx = musicStep % len;
      const duckFactor = isDucking ? 0.25 : 1;
      const melNote = activeTrack.melody[idx];
      const bassNote = activeTrack.bass[idx];

      if (melNote) {
        // Hitung berapa ketukan nada ini ditahan (null) agar terdengar halus
        let holdSteps = 1;
        while (idx + holdSteps < len && activeTrack.melody[idx + holdSteps] === null) {
          holdSteps += 1;
        }
        const durSec = (activeTrack.tempoMs / 1000) * holdSteps * 0.92;
        playTone(melNote, durSec, 'triangle', 0.14 * musicVolume * duckFactor);
      }
      if (bassNote) {
        playTone(bassNote, (activeTrack.tempoMs / 1000) * 1.4, 'sine', 0.1 * musicVolume * duckFactor);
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
      case 'click':
        playTone(620, 0.045, 'sine', 0.09, 0);
        playTone(880, 0.06, 'triangle', 0.07, 0.025);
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
