// Arena Game Gerak Siklus Air + Musik Penyemangat + Game Seru Petualangan Lompat Si Tetes

const CycleGame = (() => {
  let loopTimer = null;
  let progressInterval = null;
  let currentRound = 0;
  let seqIndex = 0;
  let currentMode = null; // 'sequence' | 'random'

  function init() {
    renderManualTriggerButtons();
    renderIdleCharacter();

    document.getElementById('startAutoCycleBtn').addEventListener('click', () => startLoop('sequence'));
    document.getElementById('startRandomGameBtn').addEventListener('click', () => startLoop('random'));
    document.getElementById('stopGameBtn').addEventListener('click', stopLoop);

    initMusicControls();
    initRunnerGame();
  }

  function initMusicControls() {
    const toggleBtn = document.getElementById('toggleMusicBtn');
    const trackSelect = document.getElementById('musicTrackSelect');
    const volSlider = document.getElementById('musicVolumeSlider');
    const customInput = document.getElementById('customMusicInput');
    const iconEl = document.getElementById('musicNoteIcon');

    const syncUi = () => {
      const playing = SoundEngine.isMusicPlaying();
      toggleBtn.textContent = playing ? '⏹ Matikan Musik' : '▶ Putar Musik!';
      iconEl.classList.toggle('playing', playing);
    };

    toggleBtn.addEventListener('click', () => {
      if (SoundEngine.isMusicPlaying()) {
        SoundEngine.stopMusic();
      } else {
        SoundEngine.startMusic(trackSelect.value);
      }
      syncUi();
      if (window.syncLabMusicUi) window.syncLabMusicUi();
    });

    trackSelect.addEventListener('change', () => {
      if (SoundEngine.isMusicPlaying()) {
        SoundEngine.startMusic(trackSelect.value);
        syncUi();
      }
    });

    volSlider.addEventListener('input', (e) => {
      SoundEngine.setMusicVolume(e.target.value);
    });

    customInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      SoundEngine.setCustomTrack(file);
      syncUi();
    });

    window.syncGamesMusicUi = syncUi;
  }

  function renderManualTriggerButtons() {
    const grid = document.getElementById('manualTriggerGrid');
    grid.innerHTML = '';
    WATER_CYCLE_STAGES.forEach((stage) => {
      const btn = document.createElement('button');
      btn.className = 'trigger-card-btn';
      btn.dataset.stageId = stage.id;
      btn.innerHTML = `
        <span class="t-emoji">${stage.emoji}</span>
        <strong>${stage.order}. ${stage.name}</strong>
        <span>${stage.gameMove}</span>
      `;
      btn.addEventListener('click', () => {
        stopLoop();
        activateStageCommand(stage);
      });
      grid.appendChild(btn);
    });
  }

  function renderIdleCharacter() {
    document.getElementById('characterAnimationStage').innerHTML = `
      <svg viewBox="0 0 200 190" width="210" height="190">
        <circle cx="100" cy="70" r="24" fill="#38bdf8" stroke="#0369a1" stroke-width="3"/>
        <circle cx="92" cy="66" r="3" fill="#0f172a"/>
        <circle cx="108" cy="66" r="3" fill="#0f172a"/>
        <path d="M93 76 Q100 82 107 76" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>
        <rect x="82" y="96" width="36" height="44" rx="14" fill="#0284c7"/>
        <line x1="82" y1="108" x2="58" y2="124" stroke="#0369a1" stroke-width="7" stroke-linecap="round"/>
        <line x1="118" y1="108" x2="142" y2="124" stroke="#0369a1" stroke-width="7" stroke-linecap="round"/>
        <line x1="90" y1="140" x2="86" y2="168" stroke="#0369a1" stroke-width="8" stroke-linecap="round"/>
        <line x1="110" y1="140" x2="114" y2="168" stroke="#0369a1" stroke-width="8" stroke-linecap="round"/>
        <text x="100" y="185" text-anchor="middle" fill="#0369a1" font-size="13" font-weight="800">Siap Bergerak!</text>
      </svg>
    `;
  }

  function getCharacterSvg(stageId) {
    switch (stageId) {
      case 'evaporasi':
        return `
          <svg viewBox="0 0 200 190" width="210" height="190">
            <path d="M35 120 L35 60 M27 70 L35 58 L43 70" stroke="#0284c7" stroke-width="4" fill="none" stroke-linecap="round"/>
            <path d="M165 120 L165 60 M157 70 L165 58 L173 70" stroke="#0284c7" stroke-width="4" fill="none" stroke-linecap="round"/>
            <g class="anim-jump">
              <circle cx="100" cy="70" r="22" fill="#38bdf8" stroke="#0369a1" stroke-width="3"/>
              <circle cx="93" cy="66" r="2.8" fill="#0f172a"/>
              <circle cx="107" cy="66" r="2.8" fill="#0f172a"/>
              <path d="M93 75 Q100 81 107 75" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>
              <rect x="83" y="94" width="34" height="40" rx="12" fill="#0284c7"/>
              <line x1="83" y1="102" x2="60" y2="75" stroke="#0369a1" stroke-width="7" stroke-linecap="round"/>
              <line x1="117" y1="102" x2="140" y2="75" stroke="#0369a1" stroke-width="7" stroke-linecap="round"/>
              <line x1="91" y1="134" x2="85" y2="158" stroke="#0369a1" stroke-width="7" stroke-linecap="round"/>
              <line x1="109" y1="134" x2="115" y2="158" stroke="#0369a1" stroke-width="7" stroke-linecap="round"/>
            </g>
            <text x="100" y="182" text-anchor="middle" fill="#0369a1" font-size="13" font-weight="800">MELONCAT KE ATAS!</text>
          </svg>`;

      case 'transpirasi':
        return `
          <svg viewBox="0 0 200 190" width="210" height="190">
            <ellipse cx="100" cy="30" rx="34" ry="14" fill="#bbf7d0" stroke="#16a34a" stroke-width="2"/>
            <text x="100" y="34" text-anchor="middle" fill="#166534" font-size="11" font-weight="800">Uap Daun Lepas!</text>
            <g class="anim-release-left">
              <circle cx="62" cy="78" r="17" fill="#4ade80" stroke="#15803d" stroke-width="2.5"/>
              <rect x="48" y="97" width="28" height="36" rx="10" fill="#16a34a"/>
              <line x1="76" y1="108" x2="90" y2="115" stroke="#15803d" stroke-width="6" stroke-linecap="round"/>
              <line x1="56" y1="133" x2="54" y2="158" stroke="#15803d" stroke-width="6" stroke-linecap="round"/>
              <line x1="68" y1="133" x2="70" y2="158" stroke="#15803d" stroke-width="6" stroke-linecap="round"/>
            </g>
            <g class="anim-release-right">
              <circle cx="138" cy="78" r="17" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5"/>
              <rect x="124" y="97" width="28" height="36" rx="10" fill="#0284c7"/>
              <line x1="124" y1="108" x2="110" y2="115" stroke="#0369a1" stroke-width="6" stroke-linecap="round"/>
              <line x1="132" y1="133" x2="130" y2="158" stroke="#0369a1" stroke-width="6" stroke-linecap="round"/>
              <line x1="144" y1="133" x2="146" y2="158" stroke="#0369a1" stroke-width="6" stroke-linecap="round"/>
            </g>
            <text x="100" y="182" text-anchor="middle" fill="#15803d" font-size="12.5" font-weight="800">LEPASKAN GANDENGAN!</text>
          </svg>`;

      case 'kondensasi':
        return `
          <svg viewBox="0 0 200 190" width="210" height="190">
            <g fill="#e0e7ff" opacity="0.8">
              <circle cx="70" cy="40" r="22"/><circle cx="100" cy="34" r="26"/><circle cx="130" cy="40" r="22"/>
            </g>
            <g class="anim-join-left">
              <circle cx="72" cy="80" r="17" fill="#818cf8" stroke="#4338ca" stroke-width="2.5"/>
              <rect x="58" y="99" width="28" height="36" rx="10" fill="#6366f1"/>
              <line x1="86" y1="112" x2="102" y2="112" stroke="#4338ca" stroke-width="6" stroke-linecap="round"/>
              <line x1="66" y1="135" x2="64" y2="158" stroke="#4338ca" stroke-width="6" stroke-linecap="round"/>
              <line x1="78" y1="135" x2="80" y2="158" stroke="#4338ca" stroke-width="6" stroke-linecap="round"/>
            </g>
            <g class="anim-join-right">
              <circle cx="128" cy="80" r="17" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5"/>
              <rect x="114" y="99" width="28" height="36" rx="10" fill="#0284c7"/>
              <line x1="114" y1="112" x2="98" y2="112" stroke="#0369a1" stroke-width="6" stroke-linecap="round"/>
              <line x1="122" y1="135" x2="120" y2="158" stroke="#0369a1" stroke-width="6" stroke-linecap="round"/>
              <line x1="134" y1="135" x2="136" y2="158" stroke="#0369a1" stroke-width="6" stroke-linecap="round"/>
            </g>
            <text x="100" y="182" text-anchor="middle" fill="#4338ca" font-size="12" font-weight="800">KEMBALI BERGANDENGAN!</text>
          </svg>`;

      case 'presipitasi':
        return `
          <svg viewBox="0 0 200 190" width="210" height="190">
            <line x1="40" y1="25" x2="35" y2="48" stroke="#0ea5e9" stroke-width="3" stroke-linecap="round"/>
            <line x1="160" y1="25" x2="155" y2="48" stroke="#0ea5e9" stroke-width="3" stroke-linecap="round"/>
            <path d="M100 22 L100 50 M92 42 L100 52 L108 42" stroke="#0284c7" stroke-width="4" fill="none" stroke-linecap="round"/>
            <g class="anim-jump-squat">
              <circle cx="100" cy="76" r="20" fill="#38bdf8" stroke="#0369a1" stroke-width="3"/>
              <circle cx="94" cy="72" r="2.6" fill="#0f172a"/>
              <circle cx="106" cy="72" r="2.6" fill="#0f172a"/>
              <path d="M94 81 Q100 86 106 81" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>
              <rect x="83" y="97" width="34" height="36" rx="12" fill="#0284c7"/>
              <line x1="83" y1="108" x2="65" y2="122" stroke="#0369a1" stroke-width="6" stroke-linecap="round"/>
              <line x1="117" y1="108" x2="135" y2="122" stroke="#0369a1" stroke-width="6" stroke-linecap="round"/>
              <line x1="90" y1="133" x2="82" y2="156" stroke="#0369a1" stroke-width="7" stroke-linecap="round"/>
              <line x1="110" y1="133" x2="118" y2="156" stroke="#0369a1" stroke-width="7" stroke-linecap="round"/>
            </g>
            <text x="100" y="182" text-anchor="middle" fill="#0369a1" font-size="13" font-weight="800">LONCAT KE JONGKOK!</text>
          </svg>`;

      case 'infiltrasi':
        return `
          <svg viewBox="0 0 200 190" width="210" height="190">
            <rect x="16" y="154" width="168" height="12" rx="6" fill="#d97706" opacity="0.25"/>
            <g class="anim-circle-spin">
              <circle cx="100" cy="95" r="46" fill="none" stroke="#b45309" stroke-width="5" stroke-dasharray="8 6"/>
              <circle cx="100" cy="49" r="14" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5"/>
              <circle cx="146" cy="95" r="14" fill="#4ade80" stroke="#15803d" stroke-width="2.5"/>
              <circle cx="100" cy="141" r="14" fill="#fbbf24" stroke="#b45309" stroke-width="2.5"/>
              <circle cx="54" cy="95" r="14" fill="#818cf8" stroke="#4338ca" stroke-width="2.5"/>
            </g>
            <text x="100" y="99" text-anchor="middle" fill="#92400e" font-size="12" font-weight="800">PUTAR!</text>
            <text x="100" y="182" text-anchor="middle" fill="#92400e" font-size="11.5" font-weight="800">GANDENGAN LINGKARAN &amp; BERPUTAR!</text>
          </svg>`;

      default:
        return '';
    }
  }

  function activateStageCommand(stage) {
    document.querySelectorAll('.trigger-card-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.stageId === stage.id);
    });

    document.getElementById('arenaStageBadge').textContent = `TAHAP ${stage.order} • GERAKAN AKTIF`;
    document.getElementById('arenaStageName').textContent = `${stage.emoji} ${stage.name.toUpperCase()}`;
    document.getElementById('arenaMoveCommand').innerHTML = `👉 GERAKAN: <b>${stage.gameMove.toUpperCase()}</b><br/><small style="font-size:0.95rem;font-weight:700;">${stage.gameMoveFull}</small>`;
    document.getElementById('arenaScienceNote').textContent = stage.scienceDetail;
    document.getElementById('characterAnimationStage').innerHTML = getCharacterSvg(stage.id);
  }

  function startLoop(mode) {
    stopLoop();
    currentMode = mode;
    currentRound = 0;
    seqIndex = 0;
    const speedMs = Number(document.getElementById('gameSpeedSelect').value);

    document.getElementById('stopGameBtn').classList.remove('hidden');

    if (SoundEngine.isEnabled() && !SoundEngine.isMusicPlaying()) {
      const trackVal = document.getElementById('musicTrackSelect').value || 'becak';
      SoundEngine.startMusic(trackVal);
      if (window.syncGamesMusicUi) window.syncGamesMusicUi();
      if (window.syncLabMusicUi) window.syncLabMusicUi();
    }

    const runStep = () => {
      currentRound += 1;
      let stage;
      if (currentMode === 'sequence') {
        stage = WATER_CYCLE_STAGES[seqIndex % WATER_CYCLE_STAGES.length];
        seqIndex += 1;
      } else {
        const idx = Math.floor(Math.random() * WATER_CYCLE_STAGES.length);
        stage = WATER_CYCLE_STAGES[idx];
      }

      document.getElementById('arenaRoundBadge').textContent =
        `${currentMode === 'sequence' ? 'Mode Berurutan' : 'Mode Acak'} • Putaran ${currentRound}`;

      activateStageCommand(stage);
      animateProgressBar(speedMs);
    };

    runStep();
    loopTimer = setInterval(runStep, speedMs);
  }

  function animateProgressBar(durationMs) {
    if (progressInterval) clearInterval(progressInterval);
    const bar = document.getElementById('arenaTimerBar');
    const start = Date.now();
    bar.style.width = '100%';
    progressInterval = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.max(0, 100 - (elapsed / durationMs) * 100);
      bar.style.width = `${pct}%`;
      if (pct <= 0) clearInterval(progressInterval);
    }, 50);
  }

  function stopLoop() {
    if (loopTimer) clearInterval(loopTimer);
    if (progressInterval) clearInterval(progressInterval);
    loopTimer = null;
    progressInterval = null;
    document.getElementById('stopGameBtn').classList.add('hidden');
    document.getElementById('arenaTimerBar').style.width = '0%';
    document.getElementById('arenaRoundBadge').textContent = 'Mode Manual / Berhenti';
  }

  // ==================== GAME 2: PETUALANGAN LOMPAT SI TETES (5 ZONA SIKLUS AIR) ====================
  const BEST_SCORE_KEY = 'siklus_air_runner_best';
  const ZONES = [
    { name: '1. Evaporasi', skyTop: '#38bdf8', skyBot: '#fef08a', ground: '#0284c7', bonus: '💧', star: '☀️', bad: '🗑️' },
    { name: '2. Transpirasi', skyTop: '#86efac', skyBot: '#e0f2fe', ground: '#16a34a', bonus: '🌿', star: '💧', bad: '🪓' },
    { name: '3. Kondensasi', skyTop: '#818cf8', skyBot: '#e0e7ff', ground: '#6366f1', bonus: '❄️', star: '☁️', bad: '⚡' },
    { name: '4. Presipitasi', skyTop: '#64748b', skyBot: '#bae6fd', ground: '#0ea5e9', bonus: '☔', star: '💧', bad: '🏭' },
    { name: '5. Infiltrasi', skyTop: '#bae6fd', skyBot: '#dcfce7', ground: '#92400e', bonus: '🌱', star: '⭐', bad: '🧱' }
  ];

  let runner = {
    running: false,
    rafId: null,
    groundY: 315,
    playerX: 110,
    playerY: 270,
    vy: 0,
    jumpsLeft: 2,
    invulnFrames: 0,
    score: 0,
    best: Number(localStorage.getItem(BEST_SCORE_KEY) || 0),
    lives: 3,
    zoneIdx: 0,
    speed: 4.5,
    spawnTick: 0,
    cloudOffset: 0,
    entities: [],
    popups: [],
    sparkles: []
  };

  function initRunnerGame() {
    const canvas = document.getElementById('runnerCanvas');
    const startBtn = document.getElementById('startRunnerBtn');
    const jumpBtn = document.getElementById('runnerJumpBtn');

    document.getElementById('runnerBest').textContent = runner.best;

    startBtn.addEventListener('click', startRunnerGame);
    jumpBtn.addEventListener('click', triggerRunnerJump);
    canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (runner.running) triggerRunnerJump();
    });

    document.addEventListener('keydown', (e) => {
      if (!runner.running) return;
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        triggerRunnerJump();
      }
    });

    drawRunnerScene(canvas.getContext('2d'), canvas);
  }

  function triggerRunnerJump() {
    if (!runner.running) return;
    if (runner.jumpsLeft > 0) {
      runner.vy = runner.jumpsLeft === 2 ? -12.6 : -10.8;
      runner.jumpsLeft -= 1;
      SoundEngine.playEffect('evaporasi');
      for (let i = 0; i < 6; i++) {
        runner.sparkles.push({
          x: runner.playerX + (Math.random() - 0.5) * 18,
          y: runner.playerY + 20,
          vx: -1.5 - Math.random() * 2,
          vy: (Math.random() - 0.5) * 2,
          life: 18
        });
      }
    }
  }

  function startRunnerGame() {
    runner.running = true;
    runner.playerY = runner.groundY - 40;
    runner.vy = 0;
    runner.jumpsLeft = 2;
    runner.invulnFrames = 0;
    runner.score = 0;
    runner.lives = 3;
    runner.zoneIdx = 0;
    runner.speed = 4.6;
    runner.spawnTick = 0;
    runner.entities = [];
    runner.popups = [];
    runner.sparkles = [];

    updateRunnerHud();
    document.getElementById('runnerOverlay').classList.add('hidden');
    if (runner.rafId) cancelAnimationFrame(runner.rafId);
    runnerLoop();
  }

  function stopRunnerGame() {
    runner.running = false;
    if (runner.rafId) {
      cancelAnimationFrame(runner.rafId);
      runner.rafId = null;
    }
  }

  function updateRunnerHud() {
    document.getElementById('runnerLives').textContent = runner.lives;
    document.getElementById('runnerScore').textContent = runner.score;
    document.getElementById('runnerBest').textContent = runner.best;
    document.getElementById('runnerZone').textContent = ZONES[runner.zoneIdx].name;
  }

  function drawRunnerScene(ctx, canvas) {
    const z = ZONES[runner.zoneIdx];
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, z.skyTop);
    grad.addColorStop(1, z.skyBot);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Awan bergerak
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    for (let i = 0; i < 4; i++) {
      const cx = ((i * 230 - runner.cloudOffset) % (canvas.width + 160) + (canvas.width + 160)) % (canvas.width + 160) - 80;
      const cy = 50 + (i % 2) * 32;
      ctx.beginPath();
      ctx.arc(cx, cy, 22, 0, Math.PI * 2);
      ctx.arc(cx + 26, cy - 8, 28, 0, Math.PI * 2);
      ctx.arc(cx + 54, cy, 22, 0, Math.PI * 2);
      ctx.fill();
    }

    // Label zona di kanan atas kanvas
    ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
    ctx.fillRect(14, 14, 175, 32);
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 14px Nunito, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`Zona: ${z.name}`, 24, 35);

    // Tanah / permukaan zona
    ctx.fillStyle = z.ground;
    ctx.fillRect(0, runner.groundY, canvas.width, canvas.height - runner.groundY);
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.fillRect(0, runner.groundY, canvas.width, 6);

    // Karakter Si Tetes
    if (runner.invulnFrames % 6 < 4) {
      const px = runner.playerX;
      const py = runner.playerY;
      ctx.save();
      ctx.translate(px, py);
      ctx.fillStyle = '#0ea5e9';
      ctx.strokeStyle = '#0369a1';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, -10);
      ctx.bezierCurveTo(22, 12, 22, 38, 0, 38);
      ctx.bezierCurveTo(-22, 38, -22, 12, 0, -10);
      ctx.fill();
      ctx.stroke();

      // Mata & senyum
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(-6, 17, 2.8, 0, Math.PI * 2);
      ctx.arc(6, 17, 2.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, 23, 6, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.restore();
    }
  }

  function runnerLoop() {
    if (!runner.running) return;
    const canvas = document.getElementById('runnerCanvas');
    const ctx = canvas.getContext('2d');

    runner.cloudOffset += 0.9;
    if (runner.invulnFrames > 0) runner.invulnFrames -= 1;

    // Fisika lompatan Si Tetes
    runner.vy += 0.62;
    runner.playerY += runner.vy;
    if (runner.playerY >= runner.groundY - 40) {
      runner.playerY = runner.groundY - 40;
      runner.vy = 0;
      runner.jumpsLeft = 2;
    }

    // Spawn rintangan & item bonus
    runner.spawnTick += 1;
    const spawnGap = Math.max(36, 62 - runner.zoneIdx * 5);
    if (runner.spawnTick >= spawnGap) {
      runner.spawnTick = 0;
      const z = ZONES[runner.zoneIdx];
      const roll = Math.random();
      if (roll < 0.44) {
        // Rintangan di tanah atau melayang rendah
        const flying = Math.random() > 0.72;
        runner.entities.push({
          type: 'bad',
          icon: z.bad,
          x: canvas.width + 30,
          y: flying ? runner.groundY - 95 : runner.groundY - 22
        });
      } else if (roll < 0.84) {
        // Item bonus
        runner.entities.push({
          type: 'bonus',
          icon: z.bonus,
          x: canvas.width + 30,
          y: runner.groundY - (30 + Math.random() * 145)
        });
      } else {
        // Bintang emas (+30)
        runner.entities.push({
          type: 'star',
          icon: z.star,
          x: canvas.width + 30,
          y: runner.groundY - (95 + Math.random() * 95)
        });
      }
    }

    drawRunnerScene(ctx, canvas);

    // Sparkles
    const nextSparkles = [];
    for (const sp of runner.sparkles) {
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.life -= 1;
      ctx.fillStyle = `rgba(255,255,255,${sp.life / 18})`;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, 4, 0, Math.PI * 2);
      ctx.fill();
      if (sp.life > 0) nextSparkles.push(sp);
    }
    runner.sparkles = nextSparkles;

    // Update & gambar rintangan/bonus
    const nextEntities = [];
    for (const ent of runner.entities) {
      ent.x -= runner.speed;
      ctx.font = '30px Segoe UI Emoji, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(ent.icon, ent.x, ent.y);

      const dx = Math.abs(ent.x - runner.playerX);
      const dy = Math.abs(ent.y - (runner.playerY + 18));
      const hit = dx < 26 && dy < 26;

      if (hit) {
        if (ent.type === 'bad') {
          if (runner.invulnFrames === 0) {
            runner.lives -= 1;
            runner.invulnFrames = 45;
            runner.popups.push({ text: '-1 ❤️', x: runner.playerX, y: runner.playerY - 12, color: '#ef4444', life: 30 });
            SoundEngine.playEffect('wrong');
            updateRunnerHud();
          }
        } else {
          const pts = ent.type === 'star' ? 30 : 15;
          runner.score += pts;
          if (runner.score > runner.best) {
            runner.best = runner.score;
            try { localStorage.setItem(BEST_SCORE_KEY, String(runner.best)); } catch (_) {}
          }
          const newZone = Math.min(ZONES.length - 1, Math.floor(runner.score / 90));
          if (newZone > runner.zoneIdx) {
            runner.zoneIdx = newZone;
            runner.speed = 4.6 + runner.zoneIdx * 0.65;
            runner.popups.push({ text: `🌍 ${ZONES[runner.zoneIdx].name}!`, x: 380, y: 120, color: '#0369a1', life: 48 });
            SoundEngine.playEffect('success');
          } else {
            SoundEngine.playEffect('catch');
          }
          runner.popups.push({ text: `+${pts}`, x: runner.playerX + 12, y: runner.playerY - 14, color: '#15803d', life: 28 });
          updateRunnerHud();
        }
      } else if (ent.x > -40) {
        nextEntities.push(ent);
      }
    }
    runner.entities = nextEntities;

    // Popups
    const nextPopups = [];
    for (const pop of runner.popups) {
      pop.y -= 1.2;
      pop.life -= 1;
      ctx.fillStyle = pop.color;
      ctx.font = 'bold 17px Nunito, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(pop.text, pop.x, pop.y);
      if (pop.life > 0) nextPopups.push(pop);
    }
    runner.popups = nextPopups;

    if (runner.lives <= 0) {
      endRunnerGame();
      return;
    }

    runner.rafId = requestAnimationFrame(runnerLoop);
  }

  function endRunnerGame() {
    stopRunnerGame();
    document.getElementById('runnerOverlayTitle').textContent = `🎉 Hebat! Skormu: ${runner.score} Poin!`;
    document.getElementById('runnerOverlayDesc').textContent =
      `Kamu berhasil menjelajah sampai Zona ${ZONES[runner.zoneIdx].name}! Rekor terbaikmu: ${runner.best} Poin.`;
    document.getElementById('startRunnerBtn').textContent = '🔄 Main Lagi!';
    document.getElementById('runnerOverlay').classList.remove('hidden');

    if (runner.score >= 60 && window.PBLManager) {
      window.PBLManager.awardStars(3, 'runner_game_win');
    }
  }

  return { init, stopLoop, stopRunnerGame, activateStageCommand };
})();
