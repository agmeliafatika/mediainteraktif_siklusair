// Data Kurikulum Merdeka IPAS Kelas 4 SD: Siklus Air & Model PBL Berdiferensiasi

const WATER_CYCLE_STAGES = [
  {
    id: 'evaporasi',
    order: 1,
    name: 'Evaporasi',
    emoji: '☀️💧',
    color: '#0284c7',
    locationTag: 'Laut, Sungai & Danau',
    processTag: 'Cair → Uap Air (Gas)',
    posterSummary: 'Penguapan air laut & sungai',
    shortDesc: 'Air di laut, sungai, dan danau menguap naik ke langit karena panas matahari.',
    scienceDetail: 'Panas matahari membuat air cair berubah menjadi uap air (gas) yang ringan lalu naik tinggi ke atmosfer.',
    concreteSteps: [
      'Sinar matahari memanaskan air di laut, sungai, danau, dan kolam.',
      'Air yang hangat berubah wujud dari benda cair menjadi gas (uap air) yang tidak terlihat.',
      'Karena uap air sangat ringan, uap tersebut naik perlahan menuju langit.'
    ],
    dailyExamples: [
      '👕 Baju basah yang dijemur di bawah matahari lama-lama menjadi kering.',
      '💧 Genangan air hujan di halaman sekolah hilang saat siang hari yang terik.',
      '🍲 Air di dalam panci berkurang saat direbus hingga mendidih.'
    ],
    funFact: 'Meskipun air laut rasanya asin, saat terjadi evaporasi hanya air murni yang menguap—garamnya tertinggal di laut! Itulah sebabnya air hujan rasanya tawar.',
    // Khusus untuk Menu Games
    gameMove: 'Meloncat!',
    gameMoveFull: 'Meloncat ke atas setinggi-tingginya sambil mengangkat tangan seperti uap air yang naik!',
    voiceCall: 'Evaporasi! Ayo meloncat naik ke atas seperti uap air!',
    clueEmoji: '⬆️🤸'
  },
  {
    id: 'transpirasi',
    order: 2,
    name: 'Transpirasi',
    emoji: '🌿💨',
    color: '#16a34a',
    locationTag: 'Daun Tumbuhan & Hutan',
    processTag: 'Daun → Uap Air',
    posterSummary: 'Penguapan dari daun tumbuhan',
    shortDesc: 'Penguapan air yang berasal dari daun-daun tumbuhan dan pepohonan.',
    scienceDetail: 'Tumbuhan ikut melepaskan uap air melalui pori-pori kecil di daun (stomata) saat terkena sinar matahari.',
    concreteSteps: [
      'Akar tumbuhan menyerap air dari dalam tanah lalu mengalirkannya ke batang dan daun.',
      'Di permukaan daun terdapat mulut daun (stomata) yang sangat kecil.',
      'Saat terkena panas matahari, uap air keluar dari stomata menuju udara bebas.'
    ],
    dailyExamples: [
      '🌿 Saat membungkus ranting berdaun dengan plastik bening di siang hari, muncul titik embun di dalam plastik.',
      '🌳 Udara di sekitar hutan atau taman yang banyak pohon terasa sejuk dan lembap.'
    ],
    funFact: 'Satu pohon besar yang rindang bisa melepaskan ratusan liter uap air ke udara setiap harinya untuk membantu pembentukan awan!',
    // Khusus untuk Menu Games
    gameMove: 'Melepaskan Gandengan Tangan!',
    gameMoveFull: 'Lepaskan gandengan tangan dengan teman di sebelahmu, seperti daun yang melepaskan uap air ke udara!',
    voiceCall: 'Transpirasi! Lepaskan gandengan tanganmu!',
    clueEmoji: '👐🌿'
  },
  {
    id: 'kondensasi',
    order: 3,
    name: 'Kondensasi',
    emoji: '☁️❄️',
    color: '#6366f1',
    locationTag: 'Langit / Atmosfer',
    processTag: 'Uap Air → Titik Air (Awan)',
    posterSummary: 'Uap air mendingin menjadi awan',
    shortDesc: 'Uap air mendingin di langit tinggi lalu berkumpul membentuk titik-titik air dan awan.',
    scienceDetail: 'Di tempat tinggi udara dingin, sehingga uap air berubah kembali menjadi titik-titik air kecil yang berkumpul rapat menjadi awan.',
    concreteSteps: [
      'Uap air dari evaporasi dan transpirasi terus naik hingga mencapai langit yang tinggi.',
      'Suhu udara di langit atas sangat dingin sehingga uap air mendingin.',
      'Uap air (gas) berubah wujud kembali menjadi titik-titik air cair kecil yang berkumpul membentuk awan.'
    ],
    dailyExamples: [
      '🧊 Munculnya titik-titik air di bagian luar gelas yang berisi es batu.',
      '🌫️ Kaca jendela mobil berembun saat hujan atau udara luar dingin.',
      '🍲 Titik air yang menempel di bagian dalam tutup panci saat memasak.'
    ],
    funFact: 'Awan putih yang terlihat ringan di langit sebenarnya terdiri dari jutaan titik air atau kristal es super kecil yang melayang bersama!',
    // Khusus untuk Menu Games
    gameMove: 'Kembali Bergandengan Tangan!',
    gameMoveFull: 'Ayo cepat kembali bergandengan tangan dengan teman-temanmu membentuk gumpalan awan yang rapat!',
    voiceCall: 'Kondensasi! Kembali bergandengan tangan membentuk awan!',
    clueEmoji: '🤝☁️'
  },
  {
    id: 'presipitasi',
    order: 4,
    name: 'Presipitasi',
    emoji: '🌧️☔',
    color: '#0ea5e9',
    locationTag: 'Awan → Permukaan Bumi',
    processTag: 'Butiran Awan → Hujan',
    posterSummary: 'Titik air jatuh sebagai hujan',
    shortDesc: 'Titik-titik air di awan menjadi berat dan jatuh ke Bumi sebagai hujan.',
    scienceDetail: 'Saat awan sudah penuh dan terlalu berat, butiran air jatuh ke permukaan Bumi sebagai titik hujan (atau salju di tempat sangat dingin).',
    concreteSteps: [
      'Titik-titik air di dalam awan saling bergabung sehingga ukurannya semakin besar dan berat.',
      'Udara tidak lagi mampu menahan berat butiran air tersebut.',
      'Gaya gravitasi Bumi menarik butiran air jatuh ke bawah sebagai hujan (atau salju di daerah bersuhu beku).'
    ],
    dailyExamples: [
      '🌧️ Turunnya air hujan membasahi atap rumah, jalanan, sawah, dan kebun.',
      '❄️ Turunnya salju atau hujan es di daerah yang bersuhu sangat dingin.'
    ],
    funFact: 'Presipitasi tidak hanya berupa hujan air, lho! Hujan gerimis, hujan deras, hujan es, dan salju semuanya termasuk presipitasi.',
    // Khusus untuk Menu Games
    gameMove: 'Loncat ke Jongkok!',
    gameMoveFull: 'Meloncatlah lalu mendarat jongkok ke bawah seperti air hujan yang jatuh dari langit ke Bumi!',
    voiceCall: 'Presipitasi! Loncat ke jongkok seperti hujan turun!',
    clueEmoji: '⬇️🌧️'
  },
  {
    id: 'infiltrasi',
    order: 5,
    name: 'Infiltrasi',
    emoji: '🌱🌀',
    color: '#b45309',
    locationTag: 'Pori-pori Tanah & Akar',
    processTag: 'Air Hujan → Air Tanah',
    posterSummary: 'Air meresap masuk ke tanah',
    shortDesc: 'Air hujan meresap masuk melalui pori-pori tanah dan akar pohon menjadi air tanah.',
    scienceDetail: 'Air yang jatuh ke tanah berumput dan berhutan meresap ke dalam lapisan tanah menjadi cadangan air sumur dan mata air.',
    concreteSteps: [
      'Air hujan yang jatuh ke daratan mengalir ke tanah berumput, kebun, dan hutan.',
      'Melalui pori-pori tanah dan bantuan akar pohon, air masuk meresap ke lapisan bawah tanah.',
      'Air berkumpul di lapisan tanah dalam menjadi cadangan air tanah, mengisi sumur dan mata air.'
    ],
    dailyExamples: [
      '🌱 Air siraman tanaman cepat masuk menghilang ke dalam tanah pot atau kebun.',
      '🕳️ Lubang biopori dan taman hijau membantu air hujan cepat meresap agar tidak banjir.'
    ],
    funFact: 'Jika seluruh halaman ditutup aspal atau beton, air hujan tidak bisa melakukan infiltrasi. Akibatnya jalanan mudah banjir saat hujan dan sumur kering saat kemarau!',
    // Khusus untuk Menu Games
    gameMove: 'Gandengan Buat Lingkaran dan Berputar!',
    gameMoveFull: 'Bergandengan tangan membuat lingkaran bersama kelompok lalu berputar perlahan seperti air yang meresap berputar ke dalam tanah!',
    voiceCall: 'Infiltrasi! Bergandengan buat lingkaran dan berputar!',
    clueEmoji: '⭕🔄'
  }
];

const LEARNING_STYLE_CONTENT = {
  visual: {
    title: '🎨 Panduan Jalur Visual: Peta Warna Siklus Air',
    summary: 'Perhatikan urutan warna dan proses perjalanan air di alam dari permukaan Bumi ke langit, lalu kembali lagi ke Bumi:',
    bullets: [
      '🔵 <b>Evaporasi (Biru Laut):</b> Panas matahari menguapkan air laut, sungai, dan danau naik ke atmosfer.',
      '🟢 <b>Transpirasi (Hijau Daun):</b> Tumbuhan melepaskan uap air dari daun melalui stomata ke udara.',
      '🟣 <b>Kondensasi (Ungu Awan):</b> Di langit yang dingin, uap air mengembun dan berkumpul menjadi awan.',
      '🩵 <b>Presipitasi (Biru Hujan):</b> Awan yang penuh dan berat menjatuhkan butiran air sebagai hujan.',
      '🟤 <b>Infiltrasi (Cokelat Tanah):</b> Air hujan meresap melalui pori-pori tanah dan akar menjadi cadangan air tanah.'
    ]
  },
  auditori: {
    title: '🎧 Panduan Jalur Auditori: Dengarkan Cerita Perjalanan Si Tetes',
    summary: 'Klik tombol di bawah untuk mendengarkan cerita suara ramah anak tentang bagaimana siklus air berlangsung di alam:',
    bullets: [
      '🗣️ <i>"Aku Si Tetes! Saat matahari bersinar terik, aku memanas di laut lalu menguap naik ke langit — itulah <b>Evaporasi</b>."</i>',
      '🗣️ <i>"Air di daun-daun pohon juga ikut menguap ke udara melalui stomata — itulah <b>Transpirasi</b>."</i>',
      '🗣️ <i>"Di langit yang tinggi dan dingin, kami berkumpul membentuk gumpalan awan — itulah <b>Kondensasi</b>."</i>',
      '🗣️ <i>"Saat awan sudah terlalu berat, kami jatuh ke daratan sebagai titik hujan — itulah <b>Presipitasi</b>."</i>',
      '🗣️ <i>"Di tanah berumput dan berhutan, kami meresap masuk ke dalam tanah menjadi cadangan air sumur — itulah <b>Infiltrasi</b>."</i>'
    ],
    hasAudioButton: true
  },
  kinestetik: {
    title: '🤸 Panduan Jalur Kinestetik: Eksperimen & Praktik Langsung!',
    summary: 'Pelajari siklus air lewat percobaan sederhana dan simulasi langsung di Lab Siklus Air:',
    bullets: [
      '🔬 <b>Uji Lab Simulasi:</b> Buka tab <i>Lab Simulasi Siklus Air</i> di atas, lalu ubah-ubah slider Matahari, Hutan, dan Permukaan Tanah untuk mengamati dampaknya.',
      '☀️ <b>Amati Penguapan:</b> Letakkan mangkuk berisi air di bawah sinar matahari selama 1 jam dan amati berkurangnya permukaan air (Evaporasi).',
      '🌿 <b>Amati Transpirasi Daun:</b> Bungkus sehelai ranting berdaun dengan plastik bening; dalam beberapa jam akan muncul embun air di dalam plastik!',
      '🌱 <b>Amati Infiltrasi:</b> Tuang air ke tanah berumput dibandingkan ke atas keramik/semen, lalu amati mana yang menyerap air lebih cepat.',
      '🎮 <b>Siap Bermain?</b> Setelah paham materinya, buka menu <b>Games</b> untuk melakukan permainan gerak berdiri bersama teman sekelas!'
    ]
  }
};

const QUIZ_QUESTIONS = [
  {
    q: 'Proses menguapnya air laut, sungai, dan danau karena panas matahari disebut...',
    options: ['Evaporasi', 'Presipitasi', 'Infiltrasi', 'Kondensasi'],
    answer: 0,
    explain: 'Evaporasi adalah penguapan air dari permukaan laut, sungai, atau danau akibat panas matahari.'
  },
  {
    q: 'Penguapan air yang berasal dari daun-daun tumbuhan melalui stomata disebut...',
    options: ['Kondensasi', 'Transpirasi', 'Presipitasi', 'Infiltrasi'],
    answer: 1,
    explain: 'Transpirasi adalah proses penguapan air dari bagian tumbuhan, terutama melalui pori-pori daun (stomata).'
  },
  {
    q: 'Uap air yang naik ke langit tinggi akan mendingin dan berkumpul membentuk awan. Proses ini disebut...',
    options: ['Transpirasi', 'Infiltrasi', 'Kondensasi', 'Evaporasi'],
    answer: 2,
    explain: 'Kondensasi (pengembunan) adalah perubahan uap air menjadi titik-titik air kecil yang membentuk awan.'
  },
  {
    q: 'Proses turunnya titik-titik air dari awan ke permukaan Bumi sebagai hujan disebut...',
    options: ['Evaporasi', 'Presipitasi', 'Infiltrasi', 'Transpirasi'],
    answer: 1,
    explain: 'Presipitasi adalah jatuhnya air dari awan ke Bumi dalam bentuk hujan (atau salju di tempat bersuhu sangat dingin).'
  },
  {
    q: 'Tahap saat air hujan meresap masuk ke dalam pori-pori tanah menjadi cadangan air tanah disebut...',
    options: ['Infiltrasi', 'Evaporasi', 'Kondensasi', 'Presipitasi'],
    answer: 0,
    explain: 'Infiltrasi adalah meresapnya air hujan ke dalam tanah menjadi cadangan air sumur dan mata air.'
  },
  {
    q: 'Urutan tahapan siklus air yang benar dari permukaan laut hingga meresap kembali ke tanah adalah...',
    options: [
      'Evaporasi → Kondensasi → Presipitasi → Infiltrasi',
      'Presipitasi → Evaporasi → Infiltrasi → Kondensasi',
      'Infiltrasi → Kondensasi → Evaporasi → Presipitasi',
      'Kondensasi → Presipitasi → Evaporasi → Infiltrasi'
    ],
    answer: 0,
    explain: 'Air menguap (Evaporasi), membentuk awan (Kondensasi), turun hujan (Presipitasi), lalu meresap ke tanah (Infiltrasi).'
  },
  {
    q: 'Contoh nyata peristiwa kondensasi yang sering kita lihat di kehidupan sehari-hari adalah...',
    options: [
      'Baju basah mengering saat dijemur di bawah matahari',
      'Titik-titik air yang muncul di bagian luar gelas berisi es',
      'Air siraman tanaman meresap ke dalam tanah pot',
      'Genangan air mengering di jalanan saat siang terik'
    ],
    answer: 1,
    explain: 'Uap air di udara mendingin saat menyentuh gelas es dan berubah menjadi titik-titik air (kondensasi).'
  },
  {
    q: 'Mengapa air hujan yang turun ke daratan rasanya tawar, padahal banyak uap air berasal dari air laut yang asin?',
    options: [
      'Karena ikan di laut memakan seluruh garamnya',
      'Karena saat evaporasi hanya air murni yang menguap, sedangkan garam tertinggal di laut',
      'Karena awan menyaring garam dengan bantuan angin',
      'Karena tanah mengubah rasa air laut sebelum menguap'
    ],
    answer: 1,
    explain: 'Saat evaporasi, molekul air berubah menjadi uap dan naik ke udara, sedangkan partikel garam tetap tinggal di laut.'
  },
  {
    q: 'Sebuah kota sering mengalami banjir saat hujan deras, namun sumur warganya kering saat kemarau. Penyebab utamanya adalah...',
    options: [
      'Proses kondensasi terlalu cepat di langit',
      'Permukaan tanah tertutup beton dan aspal sehingga infiltrasi terhambat',
      'Tumbuhan terlalu banyak melakukan transpirasi',
      'Matahari bersinar terlalu redup sepanjang tahun'
    ],
    answer: 1,
    explain: 'Saat permukaan tanah tertutup beton/aspal, air hujan sulit meresap (infiltrasi), sehingga memicu banjir saat hujan dan kekeringan sumur saat kemarau.'
  },
  {
    q: 'Cara paling efektif untuk menjaga kelancaran tahap Transpirasi dan Infiltrasi di lingkungan sekolah atau rumah adalah...',
    options: [
      'Menutup seluruh halaman dengan semen dan keramik',
      'Menanam pohon peneduh dan membuat lubang resapan biopori atau taman hijau',
      'Membuang sampah plastik ke selokan agar cepat mengalir',
      'Membiarkan keran air terus menyala sepanjang hari'
    ],
    answer: 1,
    explain: 'Menanam pohon menjaga proses transpirasi dan akar membantu infiltrasi, sedangkan biopori mempercepat peresapan air hujan ke tanah!'
  }
];

const TEACHER_GUIDE_HTML = `
  <p><strong>Satuan Pendidikan:</strong> SD Kelas 4 (Fase B) • <strong>Mata Pelajaran:</strong> IPAS (Kurikulum Merdeka)</p>
  <p><strong>Materi Pokok:</strong> Siklus Air dan Pelestarian Air • <strong>Model:</strong> Problem-Based Learning (PBL) Berdiferensiasi</p>

  <h3 style="margin-top:14px;color:#0369a1;">1. Pemetaan Pembelajaran Berdiferensiasi</h3>
  <table class="guide-table">
    <thead>
      <tr>
        <th>Aspek Diferensiasi</th>
        <th>Implementasi di Website Ini</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Diferensiasi Konten</strong><br/>(Rujukan Gaya Belajar)</td>
        <td>Menu <strong>Materi</strong> &amp; <strong>Video</strong> memfasilitasi gaya belajar <em>Visual</em> (diagram warna &amp; video animasi), <em>Auditori</em> (narasi suara &amp; lagu), dan <em>Kinestetik</em> (percobaan mini &amp; simulasi) secara alami tanpa label teknis di tampilan siswa.</td>
      </tr>
      <tr>
        <td><strong>Diferensiasi Proses</strong><br/>(Aktivitas Penyelidikan)</td>
        <td>Menu <strong>Materi (Lab Simulasi)</strong> memfasilitasi eksperimen variabel alam, sedangkan Menu <strong>Games</strong> memfasilitasi praktik gerak berdiri bersama di kelas serta tantangan tebak cepat.</td>
      </tr>
      <tr>
        <td><strong>Diferensiasi Produk</strong><br/>(Presentasi &amp; Aksi)</td>
        <td>Siswa memilih cara menyampaikan hasil penyelidikan di kelas (cerita lisan, gambar di buku tulis, atau aksi nyata hemat air di Menu <strong>Kuis &amp; Refleksi</strong>).</td>
      </tr>
      <tr>
        <td><strong>Diferensiasi Evaluasi</strong><br/>(Kesiapan Kognitif)</td>
        <td>Menu <strong>Kuis</strong> menyajikan 10 soal berjenjang secara alami dari pemahaman dasar hingga penerapan masalah nyata, dilengkapi skor akhir dan pembahasan.</td>
      </tr>
    </tbody>
  </table>

  <h3 style="margin-top:14px;color:#0369a1;">2. Aturan Main di Menu Games (Siswa Berdiri Berkelompok)</h3>
  <p>Setelah memahami materi siklus air, ajak siswa berdiri berkelompok (4–6 anak) saling bergandengan tangan longgar. Buka menu <strong>Games → Game Gerak Kelas</strong> di layar proyektor:</p>
  <table class="guide-table">
    <thead>
      <tr><th>Tahap Siklus Air</th><th>Aba-aba Guru / Layar</th><th>Gerakan Siswa (Sambil Berdiri)</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>1. Evaporasi</strong></td><td>"Evaporasi!"</td><td><strong>Meloncat</strong> (uap air naik dari laut/sungai ke langit)</td></tr>
      <tr><td><strong>2. Transpirasi</strong></td><td>"Transpirasi!"</td><td><strong>Melepaskan gandengan tangan</strong> (uap air lepas dari daun tumbuhan)</td></tr>
      <tr><td><strong>3. Kondensasi</strong></td><td>"Kondensasi!"</td><td><strong>Kembali bergandengan tangan</strong> (titik air berkumpul membentuk awan)</td></tr>
      <tr><td><strong>4. Presipitasi</strong></td><td>"Presipitasi!"</td><td><strong>Loncat ke jongkok</strong> (air hujan turun dari awan ke bumi)</td></tr>
      <tr><td><strong>5. Infiltrasi</strong></td><td>"Infiltrasi!"</td><td><strong>Gandengan buat lingkaran dan berputar</strong> (air meresap masuk ke dalam tanah)</td></tr>
    </tbody>
  </table>
  <p style="margin-top:10px;font-size:0.9rem;color:#475569;"><em>Tips Fasilitasi:</em> Mulai dengan <strong>Mode Berurutan (Kecepatan Santai)</strong> untuk mengaitkan konsep materi dengan gerakan, lalu tingkatkan ke <strong>Mode Acak Cepat</strong> untuk melatih konsentrasi dan kegembiraan kelas!</p>
`;
