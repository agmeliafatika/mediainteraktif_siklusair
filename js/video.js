// Pengelola Menu Video (Pemutar Video Pribadi / Lokal Guru)

const VideoModule = (() => {
  let activeObjectUrl = null;

  function init() {
    const player = document.getElementById('personalVideoPlayer');
    const emptyState = document.getElementById('videoEmptyState');
    const dropzone = document.getElementById('personalVideoDropzone');
    const fileNameLabel = document.getElementById('personalVideoFileName');
    const inputMain = document.getElementById('personalVideoInput');
    const inputChange = document.getElementById('personalVideoChangeInput');
    const markBtn = document.getElementById('markVideoWatchedBtn');

    const loadVideoFile = (file) => {
      if (!file || !file.type.startsWith('video/')) {
        alert('Silakan pilih file video (MP4, WebM, MOV, atau MKV).');
        return;
      }
      if (activeObjectUrl) {
        URL.revokeObjectURL(activeObjectUrl);
      }
      activeObjectUrl = URL.createObjectURL(file);
      player.src = activeObjectUrl;
      player.classList.remove('hidden');
      emptyState.classList.add('hidden');
      fileNameLabel.textContent = `🎞️ ${file.name}`;
      player.play().catch(() => {});
    };

    // Coba muat otomatis jika ada file default video/siklus-air.mp4
    player.addEventListener('loadedmetadata', () => {
      if (!activeObjectUrl && player.src) {
        player.classList.remove('hidden');
        emptyState.classList.add('hidden');
        fileNameLabel.textContent = '🎞️ video/siklus-air.mp4 (otomatis)';
      }
    });
    player.addEventListener('error', () => {
      if (!activeObjectUrl) {
        player.classList.add('hidden');
        emptyState.classList.remove('hidden');
      }
    });
    player.src = 'video/siklus-air.mp4';

    inputMain.addEventListener('change', (e) => {
      if (e.target.files[0]) loadVideoFile(e.target.files[0]);
    });

    inputChange.addEventListener('change', (e) => {
      if (e.target.files[0]) loadVideoFile(e.target.files[0]);
    });

    // Dukungan Drag & Drop langsung ke kotak video
    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('is-dragover');
    });
    dropzone.addEventListener('dragleave', () => {
      dropzone.classList.remove('is-dragover');
    });
    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('is-dragover');
      const file = e.dataTransfer.files[0];
      if (file) loadVideoFile(file);
    });

    if (markBtn) {
      markBtn.addEventListener('click', () => {
        if (window.PBLManager) PBLManager.awardStars(2, 'video_watched');
        SoundEngine.playEffect('success');
        markBtn.textContent = '✅ Video Sudah Ditandai (+2 Bintang)!';
        markBtn.disabled = true;
      });
    }
  }

  function stopPlayback() {
    const player = document.getElementById('personalVideoPlayer');
    if (player && !player.paused) {
      player.pause();
    }
  }

  return { init, stopPlayback };
})();
