/* ==========================================================================
   DATA PORTOFOLIO BACKEND DEVELOPER (PLACEHOLDER)
   Semua teks, foto, skill, proyek, pengalaman & artikel dikelola di sini.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    monogram: 'Sahrul',
    greeting: "Hi! I'm Sahrul",
    fullName: 'Sahrul yusup', // Placeholder
    role: 'Web Developer & QA',
    email: 'Yusufsahrul994@gmail.com',
    phone: '+62 856692582541',
    location: 'Bogor, Indonesia',
    resumeUrl: 'cv.html', // Membuka halaman CV ATS yang siap disimpan sebagai PDF
    images: {
      sidebarAvatar: 'assets/Foto1-sahrul.jpg',
      collageWorkspace: 'assets/Foto2-sahrul.jpg',
      collagePortrait: 'assets/foto3-sahrul.jpg'
    },
    aboutHeadline:
      'Web Developer & QA Specialist Focused on Reliable Digital Solutions',
    aboutDescription:
      'Saya adalah seorang Web Developer dan Quality Assurance (QA) yang berfokus pada pengembangan aplikasi web yang fungsional, rapi, dan ramah pengguna menggunakan Laravel, PHP, dan JavaScript. Dengan pengalaman di bidang perangkat lunak kesehatan dan manajemen data, saya terbiasa memastikan setiap alur sistem berjalan lancar, bebas bug, serta siap mendukung kebutuhan operasional bisnis maupun pengguna akhir.',
    quickStats: [
      { value: '1+ Thn', label: 'Pengalaman' },
      { value: '7+', label: 'Proyek Selesai' },
      { value: '99.9%', label: 'Responsif & Teruji' }
    ],
    codeSnippet: `const api = createRouter();

api.get('/v1/health', async (req, res) => {
  const db = await pg.ping();
  const cache = await redis.ping();
  return res.status(200).json({
    status: 'OK',
    latency: '12ms',
    services: { db, cache }
  });
});`,
    socials: [
      {
        name: 'GitHub',
        url: 'https://github.com/sahrulyusuf',
        color: '#2dd4bf',
        icon: 'github'
      },
      {
        name: 'LinkedIn',
        url: 'https://www.linkedin.com/in/muhammad-sahrul/', // Ganti jika slug URL profil LinkedIn-mu berbeda
        color: '#38bdf8',
        icon: 'linkedin'
      },
      {
        name: 'Instagram',
        url: 'https://www.instagram.com/mhmdshrysf077/',
        color: '#f43f5e',
        icon: 'instagram'
      },
      {
        name: 'Email',
        url: 'mailto:Yusufsahrul994@gmail.com',
        color: '#6366f1',
        icon: 'mail'
      }
    ],
    hireFacts: [
      { label: 'Target Peran', value: 'Web Developer / QA Specialist' },
      { label: 'Sistem Kerja', value: 'Full-time / Freelance (On-site / Hybrid / Remote)' },
      { label: 'Lokasi', value: 'Bogor, Jawa Barat, Indonesia (WIB / UTC+7)' },
      { label: 'Ketersediaan', value: 'Segera / Fleksibel' }
    ]
  },

  // Grid kartu "My Experience" di bagian bawah halaman About (gaya 4 kolom seperti referensi)
  techExperience: [
    { name: 'Laravel', level: 'PHP Framework', icon: 'api', color: '#fb7185' },
    { name: 'PHP', level: 'Backend & Logic', icon: 'code', color: '#818cf8' },
    { name: 'JavaScript', level: 'Frontend Interactivity', icon: 'code', color: '#facc15' },
    { name: 'HTML & CSS', level: 'UI & Responsive Web', icon: 'code', color: '#fb923c' },
    { name: 'Tailwind / Bootstrap', level: 'CSS Framework', icon: 'code', color: '#38bdf8' },
    { name: 'MySQL', level: 'Relational Database', icon: 'db', color: '#f59e0b' },
    { name: 'QA Testing', level: 'Bug Tracking & UAT', icon: 'qa', color: '#4ade80' },
    { name: 'VS Code & Git', level: 'Dev Environment', icon: 'infra', color: '#a78bfa' }
  ],

  // Riwayat kerja (ditampilkan rapi di bawah My Experience)
  careers: [
    {
      role: 'QA & Digital Product Support',
      company: 'PT Prakaris Mulya Teknik',
      period: '2026 — Sekarang',
      location: 'Bogor, Indonesia',
      highlights: [
        'Melakukan pengujian kualitas (QA testing) dan pelaporan bug untuk perangkat lunak kesehatan dan digital seperti SIMRS, Klinik, Apotek, Prakaris Secure, dan Palugada.',
        'Menyiapkan dan merapikan master data sistem serta berkolaborasi dengan tim developer untuk memastikan alur aplikasi berjalan stabil.',
        'Mendukung riset pasar dan pengelolaan database prospek (lead generation) untuk kebutuhan pemasaran produk.'
      ]
    },
    {
      role: 'Web Developer (Freelance / Proyek)',
      company: 'Proyek Mandiri & Skripsi',
      period: '2025 — Sekarang',
      location: 'Remote / Mandiri',
      highlights: [
        'Membangun sistem pendukung keputusan prioritas restok obat berbasis Laravel dengan metode Simple Additive Weighting (SAW) untuk Apotek Leuwiliang.',
        'Mengembangkan KawanTumbuh, aplikasi web edukasi interaktif berbasis Laravel untuk anak usia dini (PAUD/TK).',
        'Merancang aplikasi manajemen apotek mandiri lengkap dengan pengolahan data terstruktur dan antarmuka responsif.'
      ]
    }
  ],

  // Urutan tombol filter di tab Portfolio
  projectCategories: ['All', 'Web App', 'Sistem Informasi', 'QA & Testing'],

  // Tab Portfolio — Studi Kasus Proyek
  projects: [
    {
      id: 'spk-restok-obat-saw',
      category: 'Sistem Informasi',
      title: 'SPK Prioritas Restok Obat — Metode SAW',
      summary:
        'Aplikasi web berbasis Laravel untuk membantu Apotek Leuwiliang menentukan prioritas restok obat secara objektif menggunakan metode Simple Additive Weighting (SAW) dengan 10 kriteria penilaian.',
      impact: 'Mengotomatiskan perankingan 100+ data obat beserta ekspor laporan prioritas restok siap pakai.',
      stack: ['Laravel', 'PHP', 'MySQL', 'Bootstrap', 'SAW'],
      repoUrl: 'https://github.com/sahrulyusuf',
      demoUrl: '#',
      details: {
        problem:
          'Penentuan prioritas pembelian ulang obat sebelumnya dilakukan secara manual berdasarkan perkiraan, sehingga sering terjadi kekosongan obat fast-moving maupun penumpukan stok yang kurang prioritas.',
        solution:
          'Membangun Sistem Pendukung Keputusan berbasis Laravel yang menerima impor data obat (CSV), menormalisasi matriks 10 kriteria (C1–C10) dengan metode SAW, dan menghasilkan peringkat prioritas restok beserta ekspor laporan otomatis.',
        architecture: [
          'Data Obat (CSV)',
          'Hitung SAW (C1–C10)',
          'Prioritas Restok',
          'Ekspor Laporan PDF/Excel'
        ],
        features: [
          { badge: 'MODUL', name: 'Import & Validasi Data Obat', desc: 'Unggah 100+ data stok obat dari CSV secara cepat dan tervalidasi' },
          { badge: 'SAW', name: 'Normalisasi & Pembobotan C1–C10', desc: 'Perhitungan otomatis kriteria benefit/cost sesuai bobot apotek' },
          { badge: 'REPORT', name: 'Ranking & Ekspor Laporan', desc: 'Menampilkan daftar prioritas restok dan unduh laporan siap pakai' }
        ],
        metrics: [
          'Mengotomatiskan perankingan 100+ item obat dalam hitungan detik',
          'Keputusan restok lebih objektif berdasarkan 10 kriteria terukur',
          'Memudahkan apoteker menyusun daftar pengadaan rutin'
        ]
      }
    },
    {
      id: 'kawantumbuh-edukasi',
      category: 'Web App',
      title: 'KawanTumbuh — Aplikasi Edukasi Interaktif',
      summary:
        'Aplikasi web edukasi responsif untuk anak usia dini (PAUD/TK) dengan fitur belajar membaca, berhitung, kanvas menggambar layar sentuh, serta halaman pantauan untuk orang tua dan guru.',
      impact: 'Menghadirkan media belajar interaktif ramah perangkat mobile yang mudah diakses tanpa instalasi aplikasi.',
      stack: ['Laravel', 'PHP', 'JavaScript', 'HTML/CSS', 'MySQL'],
      repoUrl: 'https://github.com/sahrulyusuf',
      demoUrl: '#',
      details: {
        problem:
          'Orang tua dan guru PAUD/TK membutuhkan media belajar digital yang aman, interaktif, ramah layar sentuh, dan dapat dipantau perkembangannya tanpa harus menginstal aplikasi berat.',
        solution:
          'Merancang aplikasi web responsif berbasis Laravel & JavaScript dengan modul membaca, berhitung, kanvas menggambar interaktif, dan dashboard monitoring perkembangan anak bagi orang tua serta guru.',
        architecture: [
          'Siswa (PAUD/TK)',
          'Modul Interaktif',
          'Monitoring Orang Tua',
          'Database Progres (MySQL)'
        ],
        features: [
          { badge: 'BELAJAR', name: 'Modul Membaca & Berhitung', desc: 'Latihan visual interaktif ramah anak usia dini' },
          { badge: 'KANVAS', name: 'Kanvas Menggambar Layar Sentuh', desc: 'Mendukung sentuhan jari di HP/tablet maupun mouse di laptop' },
          { badge: 'PANTAU', name: 'Dashboard Orang Tua & Guru', desc: 'Memantau aktivitas serta riwayat kemajuan belajar anak' }
        ],
        metrics: [
          'Akses langsung lewat browser HP/tablet tanpa perlu instalasi',
          'Antarmuka besar, cerah, dan mudah dipahami anak PAUD/TK',
          'Membantu guru & orang tua memantau progres belajar secara terstruktur'
        ]
      }
    },
    {
      id: 'manajemen-apotek-mandiri',
      category: 'Sistem Informasi',
      title: 'Aplikasi Manajemen Apotek Mandiri',
      summary:
        'Aplikasi pengelolaan operasional apotek berbasis web yang mencakup manajemen master obat, pencatatan stok masuk/keluar, transaksi kasir, dan rekap laporan terstruktur.',
      impact: 'Merapikan pencatatan stok harian serta meminimalkan risiko selisih data dan obat kadaluarsa.',
      stack: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS', 'JavaScript'],
      repoUrl: 'https://github.com/sahrulyusuf',
      demoUrl: '#',
      details: {
        problem:
          'Pencatatan stok obat, tanggal kedaluwarsa, dan transaksi penjualan yang masih terpisah menyulitkan pemantauan ketersediaan barang secara akurat.',
        solution:
          'Membangun sistem informasi manajemen apotek terintegrasi dengan pengelolaan master data obat, pencatatan transaksi otomatis mengurangi stok, serta tampilan responsif untuk operasional harian.',
        architecture: [
          'Master Data Obat',
          'Transaksi & Stok',
          'Laporan Harian'
        ],
        features: [
          { badge: 'MASTER', name: 'Manajemen Obat & Supplier', desc: 'Pengelolaan kategori, satuan, harga, dan tanggal kedaluwarsa' },
          { badge: 'STOK', name: 'Kontrol Stok Masuk & Keluar', desc: 'Pembaruan otomatis jumlah stok setiap transaksi' },
          { badge: 'LAPORAN', name: 'Rekap Penjualan & Stok Kritis', desc: 'Peringatan dini stok menipis dan ringkasan penjualan periodik' }
        ],
        metrics: [
          'Alur pencatatan obat dan transaksi lebih cepat dan terpusat',
          'Memudahkan pengecekan stok menipis dan masa berlaku obat',
          'Antarmuka bersih dan mudah dioperasikan staf apotek'
        ]
      }
    },
    {
      id: 'qa-sistem-kesehatan',
      category: 'QA & Testing',
      title: 'QA Testing & Validasi Produk Kesehatan Digital',
      summary:
        'Pengujian kualitas (QA testing), validasi master data, dan pelaporan bug terstruktur untuk sistem SIMRS, Klinik, Apotek, Prakaris Secure, dan Palugada di PT Prakaris Mulya Teknik.',
      impact: 'Membantu menjaga stabilitas alur sistem dan menurunkan bug kritis sebelum implementasi ke pengguna.',
      stack: ['QA Testing', 'UAT', 'Bug Tracking', 'Master Data', 'MySQL'],
      repoUrl: 'https://github.com/sahrulyusuf',
      demoUrl: '#',
      details: {
        problem:
          'Perangkat lunak kesehatan (SIMRS, Klinik, Apotek) memiliki alur transaksi dan data pasien yang kompleks sehingga kesalahan kecil pada validasi atau master data dapat menghambat operasional layanan.',
        solution:
          'Menyusun skenario pengujian fungsional & UAT, menata master data sistem agar konsisten, serta mendokumentasikan bug dengan langkah reproduksi jelas untuk mempercepat perbaikan tim developer.',
        architecture: [
          'Skenario UAT',
          'QA & Bug Tracking',
          'Release Stabil'
        ],
        features: [
          { badge: 'UAT', name: 'Pengujian Alur End-to-End', desc: 'Validasi modul pendaftaran, layanan klinis, farmasi, dan kasir' },
          { badge: 'BUG', name: 'Pelaporan & Verifikasi Bug', desc: 'Dokumentasi temuan lengkap dengan langkah reproduksi dan re-test' },
          { badge: 'DATA', name: 'Penyiapan Master Data', desc: 'Merapikan dan memverifikasi kelengkapan master data sebelum go-live' }
        ],
        metrics: [
          'Mencakup pengujian 5+ produk digital (SIMRS, Klinik, Apotek, Prakaris Secure, Palugada)',
          'Kolaborasi cepat dengan developer mempercepat siklus perbaikan bug',
          'Kesiapan master data lebih rapi dan terstruktur untuk operasional klien'
        ]
      }
    }
  ],

  // Tab Articles — Catatan Teknis Web Dev & QA
  articles: [
    {
      id: 'saw-prioritas-restok-obat',
      tag: 'Laravel',
      date: '12 Des 2026',
      readTime: '5 menit baca',
      title: 'Menerapkan Metode Simple Additive Weighting (SAW) untuk Prioritas Restok Obat',
      excerpt:
        'Catatan teknis membangun fitur impor CSV, pembobotan kriteria benefit & cost, hingga perankingan otomatis menggunakan Laravel dan MySQL.',
      content: [
        'Menentukan obat mana yang harus diprioritaskan saat restok di apotek bukan hanya soal stok tersisa, melainkan gabungan berbagai faktor seperti tingkat penjualan, stok minimum, masa kadaluarsa, hingga harga beli.',
        'Dengan metode Simple Additive Weighting (SAW), setiap kriteria (C1–C10) dikelompokkan sebagai atribut benefit atau cost lalu dinormalisasi terhadap nilai maksimum/minimum di seluruh data obat yang diimpor dari file CSV.',
        'Di Laravel, proses perhitungan ini dipisahkan ke dalam service class tersendiri agar controller tetap bersih, mudah diuji, dan hasil akhirnya bisa langsung ditampilkan sebagai ranking serta diekspor ke laporan siap pakai.'
      ]
    },
    {
      id: 'skenario-uat-aplikasi-klinik',
      tag: 'QA Testing',
      date: '28 Nov 2026',
      readTime: '4 menit baca',
      title: 'Pentingnya Skenario UAT & Pelaporan Bug yang Jelas pada Aplikasi Klinik',
      excerpt:
        'Pengalaman menyusun skenario pengujian alur pasien, kasir, dan stok farmasi agar komunikasi antara tim QA dan developer lebih efektif.',
      content: [
        'Pada sistem kesehatan seperti SIMRS, Klinik, dan Apotek, setiap modul saling terhubung erat—mulai dari pendaftaran pasien, pemeriksaan dokter, resep farmasi, hingga pembayaran di kasir.',
        'Menyusun skenario User Acceptance Testing (UAT) yang mencakup kondisi normal maupun edge case (seperti stok obat nol, pembatalan transaksi, atau perubahan data pasien) sangat membantu mendeteksi celah sebelum aplikasi dipakai di lapangan.',
        'Saat melaporkan bug ke developer, sertakan langkah reproduksi berurutan, data uji yang dipakai, hasil aktual vs hasil yang diharapkan, serta tangkapan layar. Laporan yang terstruktur mempercepat perbaikan dan meminimalkan miskomunikasi.'
      ]
    },
    {
      id: 'error-419-konfigurasi-laravel-lokal',
      tag: 'Troubleshooting',
      date: '10 Nov 2026',
      readTime: '3 menit baca',
      title: 'Mengatasi Error 419 Page Expired & Konfigurasi Lokal pada Proyek Laravel',
      excerpt:
        'Rangkuman solusi cepat saat migrasi proyek Laravel dan database MySQL ke perangkat baru menggunakan XAMPP, VS Code, dan phpMyAdmin.',
      content: [
        'Saat memindahkan proyek Laravel ke laptop baru dengan XAMPP, error "419 Page Expired" cukup sering muncul pada form login atau submit data meskipun token @csrf sudah terpasang.',
        'Penyebab umumnya antara lain APP_KEY belum di-generate (jalankan php artisan key:generate), folder storage/framework/sessions belum dapat ditulis, atau konfigurasi SESSION_DOMAIN dan APP_URL di file .env tidak cocok dengan alamat lokal yang diakses.',
        'Membersihkan cache konfigurasi dengan php artisan config:clear dan php artisan cache:clear, serta memastikan nama database MySQL di phpMyAdmin sesuai dengan DB_DATABASE di .env, biasanya langsung menyelesaikan masalah ini dalam hitungan menit.'
      ]
    }
  ]
};
