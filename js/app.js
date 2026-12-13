// Koordinator Utama Aplikasi Pembelajaran Siklus Air (Menu: Beranda, Materi, Video, Games, Kuis)

const AppNav = (() => {
  function goToMenu(menuName) {
    if (menuName !== 'games') {
      if (window.CycleGame) {
        CycleGame.stopLoop();
        CycleGame.stopRunnerGame();
      }
    }
    if (menuName !== 'games' && menuName !== 'materi') {
      if (window.SoundEngine) {
        SoundEngine.stopMusic();
        if (window.syncGamesMusicUi) window.syncGamesMusicUi();
        if (window.syncLabMusicUi) window.syncLabMusicUi();
      }
    }
    if (menuName !== 'video' && window.VideoModule) {
      VideoModule.stopPlayback();
    }

    document.querySelectorAll('.main-menu .menu-tab').forEach((tab) => {
      tab.classList.toggle('active', tab.dataset.menu === menuName);
    });

    document.querySelectorAll('.stage-panel').forEach((panel) => {
      panel.classList.toggle('active', panel.id === `menu-${menuName}`);
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function initNavigation() {
    document.querySelectorAll('.main-menu .menu-tab').forEach((tab) => {
      tab.addEventListener('click', () => goToMenu(tab.dataset.menu));
    });

    document.querySelectorAll('[data-goto]').forEach((btn) => {
      btn.addEventListener('click', () => goToMenu(btn.dataset.goto));
    });

    // Sub-tabs per menu group (Materi & Games)
    document.querySelectorAll('.subtab-bar').forEach((bar) => {
      const parentPanel = bar.closest('.stage-panel');
      bar.querySelectorAll('.subtab-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = btn.dataset.subtab;
          if (!target) return;
          if (target !== 'game-kelas' && window.CycleGame) {
            CycleGame.stopLoop();
          }
          if (target !== 'game-runner' && window.CycleGame) {
            CycleGame.stopRunnerGame();
          }
          bar.querySelectorAll('.subtab-btn').forEach((b) => b.classList.remove('active'));
          parentPanel.querySelectorAll('.subtab-panel').forEach((p) => p.classList.remove('active'));
          btn.classList.add('active');
          document.getElementById(`subtab-${target}`).classList.add('active');
        });
      });
    });
  }

  function initGlobalControls() {
    const soundBtn = document.getElementById('soundToggleBtn');
    soundBtn.addEventListener('click', () => {
      const enabled = SoundEngine.toggle();
      if (!enabled) {
        if (window.syncGamesMusicUi) window.syncGamesMusicUi();
        if (window.syncLabMusicUi) window.syncLabMusicUi();
      }
      soundBtn.innerHTML = enabled
        ? '🔊 <span class="btn-label">Suara On</span>'
        : '🔇 <span class="btn-label">Suara Off</span>';
      if (enabled) SoundEngine.playEffect('click');
    });

    const modal = document.getElementById('teacherModal');
    document.getElementById('teacherGuideContent').innerHTML = TEACHER_GUIDE_HTML;
    document.getElementById('openTeacherModalBtn').addEventListener('click', () => {
      if (window.PBLManager) PBLManager.renderTeacherSpreadsheet();
      modal.classList.remove('hidden');
    });

    // Tab dalam Modal Guru (Spreadsheet vs Panduan)
    document.querySelectorAll('.teacher-modal-tabs .t-tab-btn').forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => {
        document.querySelectorAll('.teacher-modal-tabs .t-tab-btn').forEach((b) => b.classList.remove('active'));
        document.querySelectorAll('.t-tab-panel').forEach((p) => p.classList.remove('active'));
        tabBtn.classList.add('active');
        const targetId = tabBtn.dataset.ttab === 'sheet' ? 'teacherTabSheet' : 'teacherTabGuide';
        document.getElementById(targetId).classList.add('active');
      });
    });
    const closeModal = () => modal.classList.add('hidden');
    document.getElementById('closeTeacherModalBtn').addEventListener('click', closeModal);
    document.getElementById('closeTeacherModalBtn2').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    const tips = [
      'Evaporasi = Penguapan air laut, sungai, dan danau karena panas matahari! ☀️',
      'Transpirasi = Penguapan air dari daun-daun tumbuhan melalui stomata! 🌿',
      'Kondensasi = Uap air mendingin di langit lalu berkumpul membentuk awan! ☁️',
      'Presipitasi = Titik air di awan menjadi berat lalu turun sebagai hujan! 🌧️',
      'Infiltrasi = Air hujan meresap ke pori-pori tanah menjadi cadangan air tanah! 🌱',
      'Sudah paham materinya? Yuk buka menu Games untuk berdiri bermain gerakan bersama teman! 🎮'
    ];
    let tipIdx = 0;
    const bubble = document.getElementById('mascotBubble');
    const msg = document.getElementById('mascotMessage');
    document.getElementById('mascotBtn').addEventListener('click', () => {
      msg.textContent = tips[tipIdx % tips.length];
      tipIdx += 1;
      bubble.classList.remove('hidden');
      SoundEngine.playEffect('default');
    });
    document.getElementById('mascotCloseBtn').addEventListener('click', () => {
      bubble.classList.add('hidden');
    });

    // Suara klik untuk semua tombol di seluruh menu
    document.addEventListener('click', (e) => {
      const target = e.target.closest('button, .cycle-card, .trigger-card-btn, .quick-card, .chip, .mood-btn, .menu-tab, .subtab-btn, .chapter-btn, .t-tab-btn, a.btn-secondary');
      if (!target) return;
      if (target.id === 'soundToggleBtn' || target.id === 'mascotBtn' || target.id === 'runnerJumpBtn') return;
      if (target.classList.contains('single-opt-btn')) return; // kuis sudah punya musik benar/salah
      if (!SoundEngine.isEnabled()) return;
      SoundEngine.playEffect('click');
    });
  }

  function init() {
    initNavigation();
    initGlobalControls();
    WaterSimulation.init();
    VideoModule.init();
    CycleGame.init();
    PBLManager.init();
  }

  return { init, goToMenu };
})();

window.AppNav = AppNav;
window.PBLManager = PBLManager;
window.CycleGame = CycleGame;
window.VideoModule = VideoModule;

document.addEventListener('DOMContentLoaded', () => {
  AppNav.init();
});
