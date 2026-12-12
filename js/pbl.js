// Pengelola Alur PBL Berdiferensiasi (Tahap 1, 2, 4, 5 + Sistem Bintang & Karya)

const PBLManager = (() => {
  const STORAGE_KEY = 'siklus_air_pbl_v1';
  const SHEET_STORAGE_KEY = 'siklus_air_spreadsheet_v1';
  const GSHEET_URL_KEY = 'siklus_air_gsheet_url';
  const defaultState = {
    studentName: 'Penjelajah Cilik',
    studentClass: 'Kelas 4',
    curiosityQuestion: 'Bagaimana air laut yang asin bisa menjadi hujan yang tawar?',
    hypothesis: '',
    learningStyle: 'visual',
    stars: 0,
    earnedKeys: [],
    posterTheme: 'ocean',
    quizLevel: 'dasar',
    mood: ''
  };

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...defaultState, ...JSON.parse(raw) } : { ...defaultState };
    } catch (_) {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function awardStars(amount, key) {
    if (key && state.earnedKeys.includes(key)) return;
    if (key) state.earnedKeys.push(key);
    state.stars += amount;
    saveState();
    updateTopBadge();
  }

  function updateTopBadge() {
    document.getElementById('studentNameDisplay').textContent = state.studentName || 'Penjelajah Cilik';
    document.getElementById('totalStars').textContent = state.stars;
    document.getElementById('profileBadgeIcon').textContent = '💧';
  }

  function init() {
    updateTopBadge();
    initStage1();
    initStage2();
    initStage5();
  }

  // ==================== TAHAP 1 ====================
  function initStage1() {
    const nameInput = document.getElementById('studentNameInput');
    const hypInput = document.getElementById('initialHypothesis');
    if (state.studentName !== 'Penjelajah Cilik') nameInput.value = state.studentName;
    if (state.hypothesis) hypInput.value = state.hypothesis;

    document.getElementById('listenIntroBtn').addEventListener('click', () => {
      SoundEngine.speak(
        'Halo teman-teman kelas empat! Mengapa air di Bumi tidak pernah habis walau kita pakai setiap hari, namun di beberapa tempat bisa terjadi kekeringan atau banjir saat hujan? Ayo kita selidiki lewat siklus air dan permainan gerakan seru!'
      );
    });

    document.querySelectorAll('#curiosityChips .chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('#curiosityChips .chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        state.curiosityQuestion = chip.dataset.q;
        saveState();
      });
    });

    document.getElementById('saveHypothesisBtn').addEventListener('click', () => {
      const typedName = nameInput.value.trim();
      state.studentName = typedName || 'Penjelajah Cilik';
      state.hypothesis = hypInput.value.trim();
      awardStars(1, 'stage1_hypothesis');
      saveState();
      updateTopBadge();
      SoundEngine.playEffect('success');
      if (window.AppNav) window.AppNav.goToMenu('materi');
    });
  }

  // ==================== TAHAP 2: MATERI SIKLUS AIR ====================
  function initStage2() {
    const listenBtn = document.getElementById('listenConceptBtn');
    if (listenBtn) {
      listenBtn.addEventListener('click', () => {
        SoundEngine.speak(
          'Siklus air adalah perputaran air secara terus-menerus dari Bumi ke langit dan kembali lagi ke Bumi. Pertama evaporasi, air laut dan sungai menguap karena panas matahari. Kedua transpirasi, tumbuhan melepaskan uap air dari daun. Ketiga kondensasi, uap air mendingin menjadi awan. Keempat presipitasi, titik air awan turun menjadi hujan. Kelima infiltrasi, air hujan meresap ke tanah menjadi cadangan air tanah!'
        );
      });
    }
    renderFiveStageCards();
  }

  const visitedStages = new Set();

  function renderFiveStageCards() {
    const grid = document.getElementById('fiveStagesGrid');
    grid.innerHTML = '';
    WATER_CYCLE_STAGES.forEach((stage, idx) => {
      const card = document.createElement('div');
      card.className = 'cycle-card';
      card.style.borderTop = `5px solid ${stage.color}`;
      const isVisited = visitedStages.has(stage.id);
      card.innerHTML = `
        <div>
          <div class="cycle-card-top">
            <span class="cycle-num" style="background:${stage.color}">${stage.order}</span>
            ${isVisited ? '<span class="visited-pill">✓ Dipelajari</span>' : `<span class="cycle-emoji">${stage.emoji}</span>`}
          </div>
          <h4>${stage.name}</h4>
          <p>${stage.shortDesc}</p>
        </div>
        <div>
          <div class="move-badge" style="background:#e0f2fe;border-color:#7dd3fc;color:#0369a1;">📍 ${stage.locationTag}</div>
          <div class="card-cta-hint">Klik untuk masuk &amp; pelajari ➜</div>
        </div>
      `;
      card.addEventListener('click', () => openStageDetail(idx));
      grid.appendChild(card);
    });
  }

  function getStageDetailSvg(stageId) {
    switch (stageId) {
      case 'evaporasi':
        return `
          <svg viewBox="0 0 420 240" width="100%" height="auto">
            <rect width="420" height="240" fill="#e0f2fe"/>
            <circle cx="350" cy="52" r="34" fill="#facc15"/>
            <circle cx="350" cy="52" r="44" fill="#fde047" opacity="0.35" class="sun-pulse"/>
            <path d="M0 170 Q105 158 210 170 T420 170 L420 240 L0 240 Z" fill="#0284c7"/>
            <g class="anim-jump">
              <path d="M120 155 L120 75 M110 88 L120 72 L130 88" stroke="#0369a1" stroke-width="4" fill="none" stroke-linecap="round"/>
              <path d="M210 155 L210 65 M200 78 L210 62 L220 78" stroke="#0369a1" stroke-width="4" fill="none" stroke-linecap="round"/>
              <path d="M300 155 L300 85 M290 98 L300 82 L310 98" stroke="#0369a1" stroke-width="4" fill="none" stroke-linecap="round"/>
              <circle cx="155" cy="105" r="8" fill="#ffffff" opacity="0.9"/>
              <circle cx="250" cy="95" r="10" fill="#ffffff" opacity="0.9"/>
            </g>
            <text x="210" y="212" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="800">Air Cair + Panas Matahari → Uap Air (Gas)</text>
          </svg>`;
      case 'transpirasi':
        return `
          <svg viewBox="0 0 420 240" width="100%" height="auto">
            <rect width="420" height="240" fill="#dcfce7"/>
            <circle cx="360" cy="48" r="28" fill="#facc15"/>
            <rect y="195" width="420" height="45" fill="#16a34a"/>
            <g transform="translate(150,80)">
              <rect x="-12" y="55" width="24" height="65" fill="#78350f"/>
              <circle cx="0" cy="30" r="46" fill="#15803d"/>
              <circle cx="-32" cy="42" r="28" fill="#16a34a"/>
              <circle cx="32" cy="42" r="28" fill="#22c55e"/>
            </g>
            <g class="anim-jump">
              <circle cx="235" cy="95" r="10" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>
              <circle cx="270" cy="70" r="12" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>
              <path d="M255 125 L255 48 M246 60 L255 45 L264 60" stroke="#15803d" stroke-width="4" fill="none" stroke-linecap="round"/>
            </g>
            <text x="210" y="222" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800">Stomata Daun Melepaskan Uap Air</text>
          </svg>`;
      case 'kondensasi':
        return `
          <svg viewBox="0 0 420 240" width="100%" height="auto">
            <rect width="420" height="240" fill="#e0e7ff"/>
            <text x="210" y="34" text-anchor="middle" fill="#4338ca" font-size="14" font-weight="800">❄️ Udara Tinggi Sangat Dingin</text>
            <g class="anim-join-left" fill="#ffffff" stroke="#6366f1" stroke-width="2.5">
              <circle cx="155" cy="125" r="28"/><circle cx="190" cy="112" r="34"/>
            </g>
            <g class="anim-join-right" fill="#ffffff" stroke="#6366f1" stroke-width="2.5">
              <circle cx="245" cy="115" r="32"/><circle cx="280" cy="126" r="26"/>
            </g>
            <text x="210" y="210" text-anchor="middle" fill="#3730a3" font-size="14" font-weight="800">Uap Air (Gas) → Titik Air Pembentuk Awan</text>
          </svg>`;
      case 'presipitasi':
        return `
          <svg viewBox="0 0 420 240" width="100%" height="auto">
            <rect width="420" height="240" fill="#cbd5e1"/>
            <g fill="#64748b">
              <circle cx="155" cy="65" r="28"/><circle cx="205" cy="52" r="36"/><circle cx="260" cy="65" r="28"/>
            </g>
            <g stroke="#0284c7" stroke-width="4" stroke-linecap="round">
              <line x1="145" y1="108" x2="137" y2="145"/><line x1="190" y1="115" x2="182" y2="152"/>
              <line x1="235" y1="108" x2="227" y2="145"/><line x1="275" y1="115" x2="267" y2="152"/>
            </g>
            <rect y="195" width="420" height="45" fill="#22c55e"/>
            <text x="210" y="222" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800">Awan Berat Menjatuhkan Hujan ke Bumi</text>
          </svg>`;
      case 'infiltrasi':
        return `
          <svg viewBox="0 0 420 240" width="100%" height="auto">
            <rect width="420" height="240" fill="#e0f2fe"/>
            <rect y="100" width="420" height="18" fill="#22c55e"/>
            <rect y="118" width="420" height="122" fill="#78350f"/>
            <path d="M0 192 Q105 182 210 192 T420 192 L420 240 L0 240 Z" fill="#0ea5e9" opacity="0.85"/>
            <path d="M140 112 L140 175 M132 165 L140 178 L148 165" stroke="#38bdf8" stroke-width="4" fill="none" stroke-linecap="round"/>
            <path d="M270 112 L270 175 M262 165 L270 178 L278 165" stroke="#38bdf8" stroke-width="4" fill="none" stroke-linecap="round"/>
            <text x="210" y="222" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800">Air Meresap Mengisi Cadangan Air Tanah</text>
          </svg>`;
      default:
        return '';
    }
  }

  function openStageDetail(idx) {
    const stage = WATER_CYCLE_STAGES[idx];
    if (!stage) return;

    visitedStages.add(stage.id);
    if (visitedStages.size === WATER_CYCLE_STAGES.length) {
      awardStars(2, 'read_all_5_stages');
    }

    const overview = document.getElementById('stagesOverviewView');
    const detail = document.getElementById('stageDetailView');
    overview.classList.add('hidden');
    detail.classList.remove('hidden');

    const prevIdx = idx > 0 ? idx - 1 : null;
    const nextIdx = idx < WATER_CYCLE_STAGES.length - 1 ? idx + 1 : null;

    detail.innerHTML = `
      <div class="stage-detail-card" style="border-top:6px solid ${stage.color};">
        <div class="detail-top-bar">
          <button class="btn-secondary" id="backToFiveStagesBtn">⬅ Kembali ke Daftar 5 Tahapan</button>
          <div class="detail-pills">
            <span class="detail-pill">📍 Lokasi: ${stage.locationTag}</span>
            <span class="detail-pill">🔄 Perubahan: ${stage.processTag}</span>
          </div>
        </div>

        <div class="detail-hero-grid">
          <div class="detail-visual-box">
            ${getStageDetailSvg(stage.id)}
          </div>
          <div>
            <div class="detail-title-row">
              <span class="detail-num-circle" style="background:${stage.color}">${stage.order}</span>
              <h2>${stage.emoji} ${stage.name}</h2>
            </div>
            <p class="detail-lead">${stage.scienceDetail}</p>
            <button class="btn-primary" id="speakDetailStageBtn">🔊 Dengarkan Penjelasan Tahap ${stage.order}</button>
          </div>
        </div>

        <div class="detail-two-col">
          <div class="detail-box">
            <h4>🔍 Bagaimana Prosesnya Terjadi?</h4>
            <ol class="detail-list">
              ${stage.concreteSteps.map((st) => `<li>${st}</li>`).join('')}
            </ol>
          </div>
          <div class="detail-box">
            <h4>🌍 Contoh Nyata di Sekitarmu:</h4>
            <ul class="detail-list">
              ${stage.dailyExamples.map((ex) => `<li>${ex}</li>`).join('')}
            </ul>
          </div>
        </div>

        <div class="detail-funfact">
          <strong>💡 Tahukah Kamu?</strong> ${stage.funFact}
        </div>

        <div class="detail-nav-bar">
          <div>
            ${prevIdx !== null ? `<button class="btn-secondary" id="prevDetailBtn">⬅ ${WATER_CYCLE_STAGES[prevIdx].order}. ${WATER_CYCLE_STAGES[prevIdx].name}</button>` : ''}
          </div>
          <span style="font-weight:800;color:#475569;">Tahap ${stage.order} dari ${WATER_CYCLE_STAGES.length}</span>
          <div>
            ${nextIdx !== null ? `<button class="btn-primary" id="nextDetailBtn">${WATER_CYCLE_STAGES[nextIdx].order}. ${WATER_CYCLE_STAGES[nextIdx].name} ➜</button>` : `<button class="btn-primary" id="finishStagesToLabBtn">🔬 Lanjut ke Lab Simulasi ➜</button>`}
          </div>
        </div>
      </div>
    `;

    SoundEngine.playEffect(stage.id);
    SoundEngine.speak(`${stage.order}. ${stage.name}. ${stage.scienceDetail}`);

    document.getElementById('backToFiveStagesBtn').addEventListener('click', closeStageDetail);
    document.getElementById('speakDetailStageBtn').addEventListener('click', () => {
      SoundEngine.speak(`${stage.name}. ${stage.scienceDetail} ${stage.concreteSteps.join(' ')} ${stage.funFact}`);
    });

    const prevBtn = document.getElementById('prevDetailBtn');
    if (prevBtn) prevBtn.addEventListener('click', () => openStageDetail(prevIdx));

    const nextBtn = document.getElementById('nextDetailBtn');
    if (nextBtn) nextBtn.addEventListener('click', () => openStageDetail(nextIdx));

    const labBtn = document.getElementById('finishStagesToLabBtn');
    if (labBtn) {
      labBtn.addEventListener('click', () => {
        closeStageDetail();
        const labTab = document.querySelector('[data-subtab="materi-lab"]');
        if (labTab) labTab.click();
      });
    }
  }

  function closeStageDetail() {
    document.getElementById('stageDetailView').classList.add('hidden');
    document.getElementById('stagesOverviewView').classList.remove('hidden');
    SoundEngine.stopSpeech();
    renderFiveStageCards();
  }

  // ==================== TAHAP 5: KUIS 1 PER 1, SERTIFIKAT & SPREADSHEET GURU ====================
  let currentQuizIdx = 0;
  let quizSessionAnswers = []; // [{ letter: 'A', isCorrect: true, label: 'A (Benar)' }]
  let lastQuizSummary = { points: 0, correct: 0 };

  function initStage5() {
    const nameEl = document.getElementById('quizStudentNameInput');
    const classEl = document.getElementById('quizStudentClassInput');
    if (state.studentName && state.studentName !== 'Penjelajah Cilik') nameEl.value = state.studentName;
    if (state.studentClass) classEl.value = state.studentClass;

    document.getElementById('startQuizBtn').addEventListener('click', () => {
      const enteredName = nameEl.value.trim();
      const enteredClass = classEl.value.trim();
      if (!enteredName) {
        alert('Silakan tulis nama lengkapmu dulu sebelum mulai kuis ya!');
        nameEl.focus();
        return;
      }
      state.studentName = enteredName;
      state.studentClass = enteredClass || 'Kelas 4';
      saveState();
      updateTopBadge();
      startSingleQuiz();
    });

    const advanceQuizStep = () => {
      document.getElementById('quizFeedbackModal').classList.add('hidden');
      SoundEngine.stopSpeech();
      if (currentQuizIdx + 1 < QUIZ_QUESTIONS.length) {
        showSingleQuestion(currentQuizIdx + 1);
      } else {
        finishSingleQuiz();
      }
    };

    document.getElementById('quizNextBtn').addEventListener('click', advanceQuizStep);
    document.getElementById('quizPopupNextBtn').addEventListener('click', advanceQuizStep);

    document.getElementById('quizSpeakQuestionBtn').addEventListener('click', () => {
      const item = QUIZ_QUESTIONS[currentQuizIdx];
      if (!item) return;
      SoundEngine.speak(`Soal nomor ${currentQuizIdx + 1}. ${item.q}`);
    });

    document.getElementById('retakeQuizBtn').addEventListener('click', () => {
      document.getElementById('quizResultView').classList.add('hidden');
      document.getElementById('quizStartView').classList.remove('hidden');
    });

    document.getElementById('downloadCertBtn').addEventListener('click', downloadCertificatePng);

    // Refleksi
    document.querySelectorAll('#moodPicker .mood-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#moodPicker .mood-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.mood = btn.dataset.mood;
      });
    });

    document.getElementById('saveReflectionBtn').addEventListener('click', () => {
      awardStars(2, 'reflection_saved');
      document.getElementById('reflectionSavedMsg').classList.remove('hidden');
      updateCertificateMeta();
      SoundEngine.playEffect('success');
    });

    initTeacherSpreadsheet();
  }

  function startSingleQuiz() {
    currentQuizIdx = 0;
    quizSessionAnswers = [];
    document.getElementById('quizStartView').classList.add('hidden');
    document.getElementById('quizResultView').classList.add('hidden');
    document.getElementById('quizQuestionView').classList.remove('hidden');
    showSingleQuestion(0);
  }

  function showSingleQuestion(idx) {
    currentQuizIdx = idx;
    const total = QUIZ_QUESTIONS.length;
    const item = QUIZ_QUESTIONS[idx];
    const letters = ['A', 'B', 'C', 'D'];

    const currentPoints = quizSessionAnswers.filter((a) => a.isCorrect).length * 10;
    document.getElementById('quizStepNum').textContent = idx + 1;
    document.getElementById('quizLivePoints').textContent = currentPoints;
    document.getElementById('quizProgressFill').style.width = `${((idx + 1) / total) * 100}%`;

    document.getElementById('quizSingleQuestionText').textContent = `${idx + 1}. ${item.q}`;

    const optsWrap = document.getElementById('quizSingleOptions');
    const explainBox = document.getElementById('quizSingleExplain');
    const nextWrap = document.getElementById('quizNextWrap');
    const nextBtn = document.getElementById('quizNextBtn');

    optsWrap.innerHTML = '';
    explainBox.classList.add('hidden');
    nextWrap.classList.add('hidden');

    let locked = false;

    item.options.forEach((optText, oIdx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'single-opt-btn';
      btn.innerHTML = `<span class="opt-letter">${letters[oIdx]}</span><span>${optText}</span>`;

      btn.addEventListener('click', () => {
        if (locked) return;
        locked = true;

        const isCorrect = oIdx === item.answer;
        quizSessionAnswers[idx] = {
          letter: letters[oIdx],
          isCorrect,
          cellText: `${letters[oIdx]} (${isCorrect ? '✓' : '✕'})`
        };

        optsWrap.querySelectorAll('.single-opt-btn').forEach((b, bi) => {
          b.disabled = true;
          if (bi === item.answer) b.classList.add('is-correct');
        });

        if (isCorrect) {
          SoundEngine.playEffect('success');
          awardStars(1, `quiz_single_${idx}`);
        } else {
          btn.classList.add('is-wrong');
          SoundEngine.playEffect('wrong');
        }

        const updatedPoints = quizSessionAnswers.filter((a) => a.isCorrect).length * 10;
        document.getElementById('quizLivePoints').textContent = updatedPoints;

        const nextLabel = idx + 1 < total ? 'Soal Berikutnya ➜' : '🎓 Selesai & Lihat Poin + Sertifikat!';
        nextBtn.textContent = nextLabel;
        nextWrap.classList.remove('hidden');

        // Tampilkan Pop-Up Benar / Salah singkat (musik efek sudah berbunyi di atas)
        const correctLetter = letters[item.answer];
        const correctText = item.options[item.answer];
        showQuizFeedbackPopup(isCorrect, correctLetter, correctText, nextLabel);
      });

      optsWrap.appendChild(btn);
    });
  }

  function showQuizFeedbackPopup(isCorrect, correctLetter, correctText, nextLabel) {
    const modal = document.getElementById('quizFeedbackModal');
    const card = document.getElementById('quizPopupCard');
    const icon = document.getElementById('quizPopupIcon');
    const title = document.getElementById('quizPopupTitle');
    const answerInfo = document.getElementById('quizPopupAnswerInfo');
    const nextBtn = document.getElementById('quizPopupNextBtn');

    card.classList.remove('is-correct', 'is-wrong');
    if (isCorrect) {
      card.classList.add('is-correct');
      icon.textContent = '🎉';
      title.textContent = 'Benar!';
      answerInfo.textContent = '⭐ +10 Poin';
    } else {
      card.classList.add('is-wrong');
      icon.textContent = '😅';
      title.textContent = 'Salah!';
      answerInfo.textContent = `Jawaban benar: ${correctLetter}. ${correctText}`;
    }

    nextBtn.textContent = nextLabel;
    modal.classList.remove('hidden');
  }

  function finishSingleQuiz() {
    const total = QUIZ_QUESTIONS.length;
    const correctCount = quizSessionAnswers.filter((a) => a.isCorrect).length;
    const totalPoints = correctCount * 10;
    lastQuizSummary = { points: totalPoints, correct: correctCount };

    let predikat = 'Semangat Berlatih!';
    if (totalPoints >= 90) predikat = '🌟 Luar Biasa!';
    else if (totalPoints >= 70) predikat = '👏 Hebat!';
    else if (totalPoints >= 50) predikat = '💪 Cukup Baik!';

    document.getElementById('quizQuestionView').classList.add('hidden');
    document.getElementById('quizResultView').classList.remove('hidden');

    document.getElementById('quizFinalPoints').textContent = `${totalPoints} Poin`;
    document.getElementById('quizFinalCorrect').textContent = `${correctCount} / ${total}`;
    document.getElementById('quizFinalBadge').textContent = predikat;

    document.getElementById('certStudentName').textContent = state.studentName;
    document.getElementById('certScoreText').textContent = `${totalPoints} Poin (Benar ${correctCount}/${total})`;
    updateCertificateMeta();

    awardStars(3, 'quiz_complete_10');
    saveAttemptToSpreadsheet(totalPoints, correctCount);

    SoundEngine.playEffect('success');
    SoundEngine.speak(`Selamat ${state.studentName}! Kuis selesai. Total poinmu ${totalPoints}, dan sertifikatmu sudah siap!`);
  }

  function updateCertificateMeta() {
    const commitment = document.getElementById('commitmentSelect').value;
    const todayStr = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    document.getElementById('certMetaInfo').textContent =
      `${state.studentClass} • ${todayStr} • Total Bintang: ⭐ ${state.stars} • Janji Aksi: ${commitment}`;
  }

  function downloadCertificatePng() {
    const canvas = document.createElement('canvas');
    canvas.width = 900;
    canvas.height = 600;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#fffbeb';
    ctx.fillRect(0, 0, 900, 600);

    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 12;
    ctx.strokeRect(24, 24, 852, 552);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 4;
    ctx.strokeRect(42, 42, 816, 516);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#d97706';
    ctx.font = 'bold 22px Nunito, sans-serif';
    ctx.fillText('🏅 SERTIFIKAT PENGHARGAAN DUTA SIKLUS AIR 🏅', 450, 108);

    ctx.fillStyle = '#475569';
    ctx.font = '600 20px Nunito, sans-serif';
    ctx.fillText('Diberikan dengan bangga kepada:', 450, 165);

    ctx.fillStyle = '#0369a1';
    ctx.font = 'bold 44px Nunito, sans-serif';
    ctx.fillText(state.studentName, 450, 232);

    ctx.fillStyle = '#0f172a';
    ctx.font = '600 20px Nunito, sans-serif';
    ctx.fillText('Telah menuntaskan Pembelajaran & Kuis Siklus Air (IPAS Kelas 4 SD)', 450, 295);

    ctx.fillStyle = '#16a34a';
    ctx.font = 'bold 28px Nunito, sans-serif';
    ctx.fillText(`Skor Akhir: ${lastQuizSummary.points} Poin (Benar ${lastQuizSummary.correct} / 10)`, 450, 355);

    const meta = document.getElementById('certMetaInfo').textContent;
    ctx.fillStyle = '#475569';
    ctx.font = '600 16px Nunito, sans-serif';
    ctx.fillText(meta, 450, 440);

    ctx.fillStyle = '#0284c7';
    ctx.font = 'bold 18px Nunito, sans-serif';
    ctx.fillText('Kurikulum Merdeka • Petualangan Si Tetes', 450, 515);

    const link = document.createElement('a');
    link.download = `sertifikat-siklus-air-${state.studentName.replace(/\s+/g, '-').toLowerCase()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  // ==================== SPREADSHEET GURU (LOKAL CSV + GOOGLE SHEETS) ====================
  function getSpreadsheetRows() {
    try {
      const raw = localStorage.getItem(SHEET_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function saveAttemptToSpreadsheet(points, correctCount) {
    const now = new Date();
    const waktu = now.toLocaleString('id-ID', {
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });

    const row = {
      waktu,
      nama: state.studentName,
      kelas: state.studentClass || 'Kelas 4',
      poin: points,
      benar: `${correctCount}/10`
    };

    for (let i = 0; i < 10; i++) {
      const ans = quizSessionAnswers[i];
      row[`s${i + 1}`] = ans ? ans.cellText : '-';
    }

    const rows = getSpreadsheetRows();
    rows.push(row);
    try {
      localStorage.setItem(SHEET_STORAGE_KEY, JSON.stringify(rows));
    } catch (_) {}

    renderTeacherSpreadsheet();

    // Kirim ke Google Sheets jika guru sudah mengisi URL Web App
    const webhookUrl = localStorage.getItem(GSHEET_URL_KEY) || '';
    const statusEl = document.getElementById('sheetSyncStatus');
    if (webhookUrl) {
      fetch(webhookUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(row)
      })
        .then(() => {
          statusEl.textContent = '☁️ Jawaban (Soal 1–10) & poinmu sudah tersimpan di Spreadsheet Guru & Google Sheets!';
        })
        .catch(() => {
          statusEl.textContent = '📊 Jawaban (Soal 1–10) & poinmu tersimpan di Rekap Spreadsheet Guru (lokal)!';
        });
    } else {
      statusEl.textContent = '📊 Jawaban (Soal 1–10) & poinmu sudah masuk ke Rekap Spreadsheet Guru!';
    }
  }

  function renderTeacherSpreadsheet() {
    const tbody = document.getElementById('teacherSpreadsheetBody');
    if (!tbody) return;
    const rows = getSpreadsheetRows();

    if (rows.length === 0) {
      tbody.innerHTML = '<tr><td colspan="16" style="text-align:center;color:#64748b;padding:18px;">Belum ada siswa yang menyelesaikan kuis.</td></tr>';
      return;
    }

    tbody.innerHTML = '';
    rows.forEach((r, idx) => {
      const tr = document.createElement('tr');
      let cells = `
        <td>${idx + 1}</td>
        <td>${r.waktu}</td>
        <td><strong>${r.nama}</strong></td>
        <td>${r.kelas}</td>
        <td><strong>${r.poin}</strong></td>
        <td>${r.benar}</td>
      `;
      for (let i = 1; i <= 10; i++) {
        const val = r[`s${i}`] || '-';
        const cls = val.includes('✓') ? 'cell-ok' : val.includes('✕') ? 'cell-no' : '';
        cells += `<td class="${cls}">${val}</td>`;
      }
      tr.innerHTML = cells;
      tbody.appendChild(tr);
    });
  }

  function exportSpreadsheetCsv() {
    const rows = getSpreadsheetRows();
    if (rows.length === 0) {
      alert('Belum ada data jawaban siswa untuk diunduh.');
      return;
    }

    const headers = ['No', 'Waktu', 'Nama Siswa', 'Kelas', 'Poin', 'Benar', 'S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8', 'S9', 'S10'];
    const csvLines = [headers.join(',')];

    rows.forEach((r, idx) => {
      const vals = [
        idx + 1,
        `"${r.waktu}"`,
        `"${String(r.nama).replace(/"/g, '""')}"`,
        `"${String(r.kelas).replace(/"/g, '""')}"`,
        r.poin,
        `"${r.benar}"`
      ];
      for (let i = 1; i <= 10; i++) {
        vals.push(`"${r[`s${i}`] || '-'}"`);
      }
      csvLines.push(vals.join(','));
    });

    // UTF-8 BOM agar Excel langsung membaca karakter Indonesia & simbol dengan rapi
    const blob = new Blob(['\uFEFF' + csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'rekap-spreadsheet-kuis-siklus-air.csv';
    link.click();
  }

  function initTeacherSpreadsheet() {
    renderTeacherSpreadsheet();

    const urlInput = document.getElementById('gsheetWebhookInput');
    const savedUrl = localStorage.getItem(GSHEET_URL_KEY) || '';
    if (savedUrl) urlInput.value = savedUrl;

    document.getElementById('saveGsheetWebhookBtn').addEventListener('click', () => {
      const val = urlInput.value.trim();
      localStorage.setItem(GSHEET_URL_KEY, val);
      alert(val ? 'URL Google Sheets berhasil disimpan! Jawaban siswa berikutnya otomatis dikirim ke Google Sheets.' : 'URL Google Sheets dikosongkan.');
    });

    document.getElementById('exportCsvBtn').addEventListener('click', exportSpreadsheetCsv);

    document.getElementById('clearSheetBtn').addEventListener('click', () => {
      if (confirm('Hapus seluruh data rekap jawaban siswa di tabel spreadsheet lokal?')) {
        localStorage.removeItem(SHEET_STORAGE_KEY);
        renderTeacherSpreadsheet();
      }
    });
  }

  return { init, awardStars, renderTeacherSpreadsheet, getState: () => state };
})();

