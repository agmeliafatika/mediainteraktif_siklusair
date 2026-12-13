// Lab Simulasi Interaktif Siklus Air (Variabel Matahari, Hutan/Pohon, dan Permukaan Tanah)

const WaterSimulation = (() => {
  const state = {
    sunLevel: 2, // 1=Redup, 2=Sedang, 3=Terik
    treeLevel: 3, // 0=Gundul, 1=Sedikit, 2=Sedang, 3=Rindang
    surface: 'soil' // 'soil' | 'asphalt'
  };

  let particles = [];
  let animFrameId = null;

  function init() {
    const sunSlider = document.getElementById('sunSlider');
    const treeSlider = document.getElementById('treeSlider');
    const surfaceToggle = document.getElementById('surfaceToggle');
    const resetBtn = document.getElementById('simResetBtn');

    sunSlider.addEventListener('input', (e) => {
      state.sunLevel = Number(e.target.value);
      updateVisuals();
    });

    treeSlider.addEventListener('input', (e) => {
      state.treeLevel = Number(e.target.value);
      updateVisuals();
    });

    surfaceToggle.querySelectorAll('.toggle-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        surfaceToggle.querySelectorAll('.toggle-opt').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.surface = btn.dataset.surface;
        updateVisuals();
      });
    });

    resetBtn.addEventListener('click', () => {
      state.sunLevel = 2;
      state.treeLevel = 3;
      state.surface = 'soil';
      sunSlider.value = '2';
      treeSlider.value = '3';
      surfaceToggle.querySelectorAll('.toggle-opt').forEach((b) => {
        b.classList.toggle('active', b.dataset.surface === 'soil');
      });
      updateVisuals();
      SoundEngine.playEffect('success');
    });

    // Klik hotspot tahapan di SVG
    document.querySelectorAll('#waterCycleSvg .hotspot-btn, #waterCycleSvg .sim-clickable').forEach((el) => {
      el.addEventListener('click', () => {
        const stageId = el.dataset.stageId;
        showStageDetail(stageId);
      });
    });

    updateVisuals();
    startParticleLoop();
    initLabMusic();
  }

  function initLabMusic() {
    const toggleBtn = document.getElementById('labToggleMusicBtn');
    const trackSelect = document.getElementById('labMusicTrackSelect');
    const volSlider = document.getElementById('labMusicVolumeSlider');
    const customInput = document.getElementById('labCustomMusicInput');
    const iconEl = document.getElementById('labMusicNoteIcon');

    const syncUi = () => {
      const playing = SoundEngine.isMusicPlaying();
      toggleBtn.textContent = playing ? '⏹ Matikan Musik' : '▶ Putar Musik Anak!';
      iconEl.classList.toggle('playing', playing);
    };

    toggleBtn.addEventListener('click', () => {
      if (SoundEngine.isMusicPlaying()) {
        SoundEngine.stopMusic();
      } else {
        SoundEngine.startMusic(trackSelect.value);
      }
      syncUi();
      if (window.syncGamesMusicUi) window.syncGamesMusicUi();
    });

    trackSelect.addEventListener('change', () => {
      if (SoundEngine.isMusicPlaying()) {
        SoundEngine.startMusic(trackSelect.value);
        syncUi();
      }
    });

    volSlider.addEventListener('input', (e) => {
      SoundEngine.setMusicVolume(e.target.value);
      const gamesVol = document.getElementById('musicVolumeSlider');
      if (gamesVol) gamesVol.value = e.target.value;
    });

    customInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      SoundEngine.setCustomTrack(file);
      syncUi();
      if (window.syncGamesMusicUi) window.syncGamesMusicUi();
    });

    window.syncLabMusicUi = syncUi;
  }

  function showStageDetail(stageId) {
    const stage = WATER_CYCLE_STAGES.find((s) => s.id === stageId);
    if (!stage) return;
    document.getElementById('simDetailTitle').textContent = `${stage.order}. ${stage.name}`;
    document.getElementById('simDetailText').textContent = stage.scienceDetail;
    document.getElementById('simDetailMove').textContent = `Proses: ${stage.processTag}`;
    document.querySelector('.sim-detail-icon').textContent = stage.emoji;
    SoundEngine.playEffect(stage.id);
    SoundEngine.speak(`${stage.name}. ${stage.scienceDetail}`);
  }

  function updateVisuals() {
    const sunNames = { 1: 'Redup', 2: 'Sedang', 3: 'Terik' };
    const treeNames = { 0: 'Gundul', 1: 'Sedikit', 2: 'Sedang', 3: 'Rindang' };

    document.getElementById('sunLabel').textContent = sunNames[state.sunLevel];
    document.getElementById('treeLabel').textContent = treeNames[state.treeLevel];

    // Skala matahari
    const sunEl = document.getElementById('svgSun');
    const sunScale = 0.78 + state.sunLevel * 0.14;
    sunEl.setAttribute('transform', `translate(690, 75) scale(${sunScale})`);

    // Jumlah pohon terlihat
    const trees = document.querySelectorAll('#svgTrees .tree-item');
    trees.forEach((tree, idx) => {
      tree.style.display = idx < state.treeLevel ? 'inline' : 'none';
    });

    // Permukaan tanah (rumput hijau vs aspal abu-abu)
    const surfaceRect = document.getElementById('svgSurface');
    surfaceRect.setAttribute('fill', state.surface === 'soil' ? '#22c55e' : '#475569');

    // Hitung cadangan air tanah & risiko banjir
    let infiltrationScore = (state.surface === 'soil' ? 55 : 15) + state.treeLevel * 12;
    infiltrationScore = Math.max(10, Math.min(96, infiltrationScore));
    const floodRisk = 100 - infiltrationScore;

    // Ubah tinggi cadangan air tanah di SVG
    const gwY = 470 - infiltrationScore * 0.52;
    const gwPath = `M 0 ${gwY} Q 130 ${gwY - 10} 260 ${gwY} T 520 ${gwY} L 520 480 L 0 480 Z`;
    document.getElementById('svgGroundwater').setAttribute('d', gwPath);

    document.getElementById('groundwaterMeter').style.width = `${infiltrationScore}%`;
    document.getElementById('floodMeter').style.width = `${floodRisk}%`;

    // Narasi pengamatan otomatis
    const obsText = document.getElementById('simObservationText');
    if (state.surface === 'asphalt' && state.treeLevel <= 1) {
      obsText.textContent = '⚠️ Bahaya! Tanah tertutup beton/aspal dan pohon sangat sedikit. Air hujan gagal melakukan INFILTRASI, sehingga berisiko BANJIR saat hujan dan KEKERINGAN saat kemarau!';
    } else if (state.surface === 'asphalt') {
      obsText.textContent = '🛣️ Permukaan aspal menghambat peresapan (infiltrasi). Meski masih ada pohon, banyak air langsung mengalir ke sungai.';
    } else if (state.treeLevel === 0) {
      obsText.textContent = '🏜️ Hutan gundul! Tahap TRANSPIRASI dari daun berkurang dan akar penahan air tanah melemah.';
    } else if (state.sunLevel === 3) {
      obsText.textContent = '☀️ Matahari sangat terik! EVAPORASI dan TRANSPIRASI meningkat cepat sehingga awan cepat terbentuk.';
    } else {
      obsText.textContent = '🌿 Siklus air seimbang! Pohon membantu transpirasi dan tanah berumput menyerap air hujan (infiltrasi) menjadi cadangan air sumur.';
    }
  }

  function spawnParticle(type) {
    if (type === 'evap') {
      return {
        type: 'evap',
        x: 545 + Math.random() * 210,
        y: 330,
        vy: -(0.7 + state.sunLevel * 0.45),
        r: 4 + Math.random() * 2,
        life: 0,
        maxLife: 130
      };
    }
    if (type === 'transp') {
      return {
        type: 'transp',
        x: 265 + Math.random() * 185,
        y: 260,
        vy: -(0.6 + state.sunLevel * 0.35),
        r: 3.5,
        life: 0,
        maxLife: 100
      };
    }
    if (type === 'rain') {
      return {
        type: 'rain',
        x: 130 + Math.random() * 280,
        y: 125,
        vy: 2.2 + state.sunLevel * 0.4,
        r: 3,
        life: 0,
        maxLife: 95
      };
    }
    if (type === 'infil') {
      return {
        type: 'infil',
        x: 120 + Math.random() * 290,
        y: 335,
        vy: 0.9,
        r: 3.5,
        life: 0,
        maxLife: 80
      };
    }
    return {
      type: 'runoff',
      x: 150 + Math.random() * 250,
      y: 318,
      vx: 2.2,
      vy: 0.1,
      r: 4,
      life: 0,
      maxLife: 90
    };
  }

  function startParticleLoop() {
    const layer = document.getElementById('svgParticles');
    const ns = 'http://www.w3.org/2000/svg';

    function tick() {
      // Tambah partikel sesuai parameter alam
      if (particles.length < 48) {
        if (Math.random() < 0.14 * state.sunLevel) particles.push(spawnParticle('evap'));
        if (state.treeLevel > 0 && Math.random() < 0.08 * state.treeLevel) particles.push(spawnParticle('transp'));
        if (Math.random() < 0.18 + state.sunLevel * 0.06) particles.push(spawnParticle('rain'));
        if (state.surface === 'soil' && Math.random() < 0.12 + state.treeLevel * 0.04) {
          particles.push(spawnParticle('infil'));
        } else if (state.surface === 'asphalt' && Math.random() < 0.22) {
          particles.push(spawnParticle('runoff'));
        }
      }

      layer.innerHTML = '';
      const next = [];

      for (const p of particles) {
        p.life += 1;
        if (p.vx) p.x += p.vx;
        if (p.vy) p.y += p.vy;

        if (p.life < p.maxLife && (p.x < 525 || p.type === 'evap')) {
          next.push(p);
          const alpha = Math.max(0.15, 1 - p.life / p.maxLife);
          if (p.type === 'rain') {
            const line = document.createElementNS(ns, 'line');
            line.setAttribute('x1', p.x);
            line.setAttribute('y1', p.y);
            line.setAttribute('x2', p.x - 2);
            line.setAttribute('y2', p.y + 10);
            line.setAttribute('stroke', '#0284c7');
            line.setAttribute('stroke-width', '2.4');
            line.setAttribute('opacity', alpha.toFixed(2));
            layer.appendChild(line);
          } else {
            const c = document.createElementNS(ns, 'circle');
            c.setAttribute('cx', p.x);
            c.setAttribute('cy', p.y);
            c.setAttribute('r', p.r);
            const colorMap = {
              evap: '#ffffff',
              transp: '#86efac',
              infil: '#38bdf8',
              runoff: '#f59e0b'
            };
            c.setAttribute('fill', colorMap[p.type] || '#fff');
            c.setAttribute('opacity', alpha.toFixed(2));
            layer.appendChild(c);
          }
        }
      }

      particles = next;
      animFrameId = requestAnimationFrame(tick);
    }

    if (animFrameId) cancelAnimationFrame(animFrameId);
    animFrameId = requestAnimationFrame(tick);
  }

  return { init, showStageDetail };
})();

