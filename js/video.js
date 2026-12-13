// Pengelola Menu Video (YouTube Langsung di Link + Video Animasi Bawaan + MP4 Lokal)

const VideoModule = (() => {
  const YOUTUBE_EMBED_SRC = 'https://www.youtube.com/embed/rUohhTzyATA?rel=0';
  const SCENES = [
    {
      id: 'intro',
      badge: 'Bab 1 / 6 • Pembukaan',
      title: 'Petualangan Si Tetes Air',
      durationMs: 7500,
      subtitle: 'Halo teman-teman! Tahukah kamu mengapa air di Bumi tidak pernah habis? Karena air terus berputar dalam Siklus Air!',
      effect: 'default',
      svg: `
        <svg viewBox="0 0 600 300" width="100%" height="100%">
          <rect width="600" height="300" fill="#bae6fd"/>
          <circle cx="510" cy="60" r="36" fill="#facc15"/>
          <rect y="220" width="600" height="80" fill="#22c55e"/>
          <path d="M350 225 Q475 215 600 225 L600 300 L350 300 Z" fill="#0284c7"/>
          <g class="anim-jump">
            <path d="M270 110 C270 110 235 160 235 188 C235 210 250 224 270 224 C290 224 305 210 305 188 C305 160 270 110 270 110 Z" fill="#0ea5e9" stroke="#0369a1" stroke-width="4"/>
            <circle cx="258" cy="182" r="4" fill="#0f172a"/>
            <circle cx="282" cy="182" r="4" fill="#0f172a"/>
            <path d="M260 196 Q270 205 280 196" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
          </g>
          <text x="300" y="55" text-anchor="middle" fill="#0c4a6e" font-size="24" font-weight="800">Petualangan Si Tetes di Siklus Air</text>
        </svg>`
    },
    {
      id: 'evaporasi',
      badge: 'Bab 2 / 6 • Evaporasi',
      title: '1. Evaporasi (Penguapan)',
      durationMs: 8000,
      subtitle: 'Sinar matahari memanaskan air laut, sungai, dan danau sehingga berubah menjadi uap air dan naik ke langit (Evaporasi).',
      effect: 'evaporasi',
      svg: `
        <svg viewBox="0 0 600 300" width="100%" height="100%">
          <rect width="600" height="300" fill="#e0f2fe"/>
          <circle cx="515" cy="58" r="40" fill="#facc15"/>
          <rect y="210" width="600" height="90" fill="#0284c7"/>
          <g class="anim-jump">
            <circle cx="240" cy="150" r="14" fill="#ffffff" opacity="0.85"/>
            <circle cx="290" cy="125" r="18" fill="#ffffff" opacity="0.85"/>
            <circle cx="345" cy="155" r="14" fill="#ffffff" opacity="0.85"/>
            <path d="M170 190 L170 95 M160 110 L170 92 L180 110" stroke="#0369a1" stroke-width="5" fill="none" stroke-linecap="round"/>
            <path d="M415 190 L415 95 M405 110 L415 92 L425 110" stroke="#0369a1" stroke-width="5" fill="none" stroke-linecap="round"/>
          </g>
          <text x="300" y="50" text-anchor="middle" fill="#0369a1" font-size="24" font-weight="800">1. EVAPORASI (Penguapan Air Laut)</text>
        </svg>`
    },
    {
      id: 'transpirasi',
      badge: 'Bab 3 / 6 • Transpirasi',
      title: '2. Transpirasi (Uap Daun)',
      durationMs: 8000,
      subtitle: 'Tumbuhan juga melepaskan uap air ke udara melalui pori-pori kecil di daun atau stomata (Transpirasi).',
      effect: 'transpirasi',
      svg: `
        <svg viewBox="0 0 600 300" width="100%" height="100%">
          <rect width="600" height="300" fill="#dcfce7"/>
          <rect y="235" width="600" height="65" fill="#16a34a"/>
          <g transform="translate(220,115)">
            <rect x="-12" y="50" width="24" height="75" fill="#78350f"/>
            <circle cx="0" cy="25" r="48" fill="#15803d"/>
            <circle cx="-35" cy="40" r="32" fill="#16a34a"/>
            <circle cx="35" cy="40" r="32" fill="#22c55e"/>
          </g>
          <g class="anim-jump">
            <circle cx="320" cy="120" r="12" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>
            <circle cx="360" cy="95" r="15" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>
            <path d="M340 165 L340 75 M331 90 L340 72 L349 90" stroke="#15803d" stroke-width="4" fill="none" stroke-linecap="round"/>
          </g>
          <text x="300" y="48" text-anchor="middle" fill="#166534" font-size="23" font-weight="800">2. TRANSPIRASI (Uap dari Daun)</text>
        </svg>`
    },
    {
      id: 'kondensasi',
      badge: 'Bab 4 / 6 • Kondensasi',
      title: '3. Kondensasi (Awan)',
      durationMs: 8000,
      subtitle: 'Di langit tinggi suhu udara dingin, sehingga uap air berubah menjadi titik-titik air membentuk awan (Kondensasi).',
      effect: 'kondensasi',
      svg: `
        <svg viewBox="0 0 600 300" width="100%" height="100%">
          <rect width="600" height="300" fill="#e0e7ff"/>
          <g class="anim-join-left" fill="#ffffff" stroke="#818cf8" stroke-width="3">
            <circle cx="215" cy="155" r="36"/><circle cx="255" cy="140" r="42"/>
          </g>
          <g class="anim-join-right" fill="#ffffff" stroke="#6366f1" stroke-width="3">
            <circle cx="335" cy="145" r="40"/><circle cx="380" cy="155" r="34"/>
          </g>
          <text x="300" y="48" text-anchor="middle" fill="#3730a3" font-size="23" font-weight="800">3. KONDENSASI (Pembentukan Awan)</text>
        </svg>`
    },
    {
      id: 'presipitasi',
      badge: 'Bab 5 / 6 • Presipitasi',
      title: '4. Presipitasi (Hujan)',
      durationMs: 8000,
      subtitle: 'Saat awan sudah penuh dan berat, butiran air jatuh ke permukaan Bumi sebagai hujan (Presipitasi).',
      effect: 'presipitasi',
      svg: `
        <svg viewBox="0 0 600 300" width="100%" height="100%">
          <rect width="600" height="300" fill="#cbd5e1"/>
          <g fill="#64748b">
            <circle cx="220" cy="80" r="36"/><circle cx="285" cy="65" r="46"/><circle cx="355" cy="80" r="36"/>
          </g>
          <g stroke="#0284c7" stroke-width="5" stroke-linecap="round">
            <line x1="190" y1="135" x2="180" y2="175"/><line x1="250" y1="145" x2="240" y2="185"/>
            <line x1="310" y1="135" x2="300" y2="175"/><line x1="370" y1="145" x2="360" y2="185"/>
          </g>
          <rect y="245" width="600" height="55" fill="#22c55e"/>
          <text x="300" y="280" text-anchor="middle" fill="#ffffff" font-size="22" font-weight="800">4. PRESIPITASI (Hujan Turun ke Bumi)</text>
        </svg>`
    },
    {
      id: 'infiltrasi',
      badge: 'Bab 6 / 6 • Infiltrasi',
      title: '5. Infiltrasi (Resapan)',
      durationMs: 8500,
      subtitle: 'Air hujan meresap masuk ke pori-pori tanah melalui akar tumbuhan menjadi cadangan air tanah (Infiltrasi).',
      effect: 'infiltrasi',
      svg: `
        <svg viewBox="0 0 600 300" width="100%" height="100%">
          <rect width="600" height="300" fill="#e0f2fe"/>
          <rect y="140" width="600" height="22" fill="#22c55e"/>
          <rect y="162" width="600" height="138" fill="#78350f"/>
          <path d="M0 245 Q150 235 300 245 T600 245 L600 300 L0 300 Z" fill="#0ea5e9" opacity="0.85"/>
          <g fill="#38bdf8">
            <circle cx="180" cy="195" r="7"/><circle cx="280" cy="210" r="8"/><circle cx="390" cy="192" r="7"/>
          </g>
          <text x="300" y="278" text-anchor="middle" fill="#ffffff" font-size="18" font-weight="800">Cadangan Air Tanah Terisi Kembali</text>
          <text x="300" y="55" text-anchor="middle" fill="#0c4a6e" font-size="23" font-weight="800">5. INFILTRASI (Meresap ke Tanah)</text>
        </svg>`
    }
  ];

  let sceneIdx = 0;
  let isPlaying = false;
  let sceneTimer = null;
  let progressTimer = null;
  let activeObjectUrl = null;

  function init() {
    renderChapterButtons();
    renderScene(0, false);

    const isFileProtocol = window.location.protocol === 'file:';
    const fileAlert = document.getElementById('fileProtocolAlert');
    if (isFileProtocol && fileAlert) {
      fileAlert.classList.remove('hidden');
    }

    // Tab pemilih mode video
    document.querySelectorAll('#videoModeTabs [data-vmode]').forEach((btn) => {
      btn.addEventListener('click', () => switchVideoMode(btn.dataset.vmode));
    });

    // Jika dibuka langsung via file://, tampilkan Video Animasi bawaan agar tidak kena Error 153;
    // jika dibuka lewat link web (GitHub Pages / http), langsung tampilkan Video YouTube!
    switchVideoMode(isFileProtocol ? 'animasi' : 'youtube');

    document.getElementById('videoPlayPauseBtn').addEventListener('click', togglePlay);
    document.getElementById('videoRestartBtn').addEventListener('click', () => {
      stopAnimPlayback();
      renderScene(0, true);
    });

    // Pilihan file MP4 pribadi
    document.getElementById('personalVideoInput').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      if (activeObjectUrl) URL.revokeObjectURL(activeObjectUrl);
      activeObjectUrl = URL.createObjectURL(file);
      const localPlayer = document.getElementById('personalVideoPlayer');
      localPlayer.src = activeObjectUrl;
      document.getElementById('personalVideoFileName').textContent = `🎞️ Memutar file lokal: ${file.name}`;
      switchVideoMode('lokal');
      localPlayer.play().catch(() => {});
    });

    const markBtn = document.getElementById('markVideoWatchedBtn');
    if (markBtn) {
      markBtn.addEventListener('click', () => {
        if (window.PBLManager) PBLManager.awardStars(2, 'video_watched');
        SoundEngine.playEffect('success');
        markBtn.textContent = '✅ Video Sudah Ditandai (+2 Bintang)!';
        markBtn.disabled = true;
      });
    }
  }

  function switchVideoMode(mode) {
    stopAnimPlayback();
    const localPlayer = document.getElementById('personalVideoPlayer');
    if (mode !== 'lokal' && localPlayer && !localPlayer.paused) localPlayer.pause();

    document.querySelectorAll('#videoModeTabs [data-vmode]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.vmode === mode);
    });

    document.getElementById('videoPanelYoutube').classList.toggle('hidden', mode !== 'youtube');
    document.getElementById('videoPanelAnimasi').classList.toggle('hidden', mode !== 'animasi');
    document.getElementById('videoPanelLokal').classList.toggle('hidden', mode !== 'lokal');
  }

  function renderChapterButtons() {
    const bar = document.getElementById('videoChaptersBar');
    bar.innerHTML = '';
    SCENES.forEach((sc, idx) => {
      const btn = document.createElement('button');
      btn.className = 'chapter-btn';
      btn.textContent = sc.title;
      btn.addEventListener('click', () => renderScene(idx, true));
      bar.appendChild(btn);
    });
  }

  function renderScene(idx, autoAdvance) {
    sceneIdx = idx;
    const sc = SCENES[sceneIdx];

    document.getElementById('videoSceneBadge').textContent = sc.badge;
    document.getElementById('videoAnimatedStage').innerHTML = sc.svg;
    document.getElementById('videoSubtitleBar').textContent = sc.subtitle;
    document.getElementById('videoChapterStatus').textContent = `Adegan ${sceneIdx + 1} / ${SCENES.length}`;

    document.querySelectorAll('#videoChaptersBar .chapter-btn').forEach((btn, bIdx) => {
      btn.classList.toggle('active', bIdx === sceneIdx);
    });

    if (autoAdvance) {
      isPlaying = true;
      updatePlayBtn();
      SoundEngine.playEffect(sc.effect);
      SoundEngine.speak(sc.subtitle);
      scheduleNextScene(sc.durationMs);
    } else {
      document.getElementById('videoProgressFill').style.width = `${((sceneIdx + 1) / SCENES.length) * 100}%`;
    }
  }

  function scheduleNextScene(durationMs) {
    clearTimers();
    const fill = document.getElementById('videoProgressFill');
    const start = Date.now();

    progressTimer = setInterval(() => {
      const pct = Math.min(100, ((Date.now() - start) / durationMs) * 100);
      fill.style.width = `${pct}%`;
    }, 60);

    sceneTimer = setTimeout(() => {
      if (!isPlaying) return;
      if (sceneIdx + 1 < SCENES.length) {
        renderScene(sceneIdx + 1, true);
      } else {
        stopAnimPlayback();
        if (window.PBLManager) PBLManager.awardStars(2, 'video_watched');
        SoundEngine.playEffect('success');
      }
    }, durationMs);
  }

  function togglePlay() {
    if (isPlaying) stopAnimPlayback();
    else renderScene(sceneIdx, true);
  }

  function stopAnimPlayback() {
    isPlaying = false;
    clearTimers();
    SoundEngine.stopSpeech();
    updatePlayBtn();
  }

  function clearTimers() {
    if (sceneTimer) clearTimeout(sceneTimer);
    if (progressTimer) clearInterval(progressTimer);
    sceneTimer = null;
    progressTimer = null;
  }

  function updatePlayBtn() {
    const btn = document.getElementById('videoPlayPauseBtn');
    if (btn) btn.textContent = isPlaying ? '⏸ Jeda Video' : '▶ Putar Video';
  }

  function stopPlayback() {
    stopAnimPlayback();
    const localPlayer = document.getElementById('personalVideoPlayer');
    if (localPlayer && !localPlayer.paused) localPlayer.pause();
    const yt = document.getElementById('mainYoutubePlayer');
    if (yt && yt.src) yt.src = YOUTUBE_EMBED_SRC;
  }

  return { init, stopPlayback };
})();
