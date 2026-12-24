/**
 * RootUp.dev - Pusat Data & Konfigurasi (Bilingual ID / EN)
 * -------------------------------------------------------------------------
 * Panduan sebelum rilis ke calon klien:
 * 1. Ubah `brandName`, `whatsappNumber`, `email`, `location`, dan `socials`.
 * 2. Isi `team` dengan nama asli, foto (`photo: "assets/images/..."`), dan peran 3-5 anggota tim.
 * 3. Setelah Tahap B selesai, isi `liveUrl` pada masing-masing proyek di `projects`.
 * 4. Opsional: isi `formEndpoint` (Formspree / Web3Forms) agar formulir juga terkirim ke email.
 */

window.ROOTUP_DATA = {
  config: {
    brandName: "RootUp",
    brandSuffix: ".dev",
    descriptor: "Web Development",
    tagline: {
      id: "Website & Sistem Bisnis Custom untuk UMKM dan Toko",
      en: "Custom Websites & Business Systems for Growing SMEs"
    },
    whatsappNumber: "6285135926283",
    whatsappDisplay: "0851-3592-6283",
    email: "rootup.dev@gmail.com",
    siteUrl: "https://www.rootup.click",
    location: "Purwokerto, Jawa Tengah, Indonesia",
    serviceArea: {
      id: "Melayani tatap muka di area Purwokerto & konsultasi online seluruh Indonesia",
      en: "Available for in-person meetings in Purwokerto & online consultations across Indonesia"
    },
    formEndpoint: "",
    socials: [
      { label: "Instagram (@rootup.dev)", href: "https://www.instagram.com/rootup.dev/" }
    ]
  },

  i18n: {
    id: {
      meta: {
        homeTitle: "RootUp | Jasa Website Profil, Booking Jadwal & Kasir Usaha Lokal",
        homeDesc: "RootUp membantu pemilik usaha punya website yang rapi dan mudah dipakai di desktop dan mobile, mulai dari profil usaha, booking jadwal, sampai pesanan dan kasir.",
        aboutTitle: "Tentang Tim RootUp Purwokerto | Pengembang Web Usaha Lokal",
        aboutDesc: "Kenali 5 siswa SMK Telkom Purwokerto di balik RootUp yang membuat website profil, booking jadwal, dan kasir yang dibuat sesuai cara kerja usaha Anda.",
        servicesTitle: "Layanan & Pricelist Website, Booking & Kasir Usaha | RootUp",
        servicesDesc: "Daftar layanan dan pricelist website profil, booking jadwal, pre-order, live tracker, hingga kasir usaha plus fitur AI Boost dari RootUp.",
        projectsTitle: "Live Demo & Contoh Website Usaha Lokal | RootUp",
        projectsDesc: "Coba langsung demo interaktif website profil, booking jadwal, katering/PO, live tracker, dan kasir usaha buatan RootUp.",
        detailTitle: "Rincian Fitur & Alur Demo Usaha | RootUp",
        detailDesc: "Lihat rincian fitur, alur kerja harian, dan pratinjau tampilan website buatan tim RootUp untuk kebutuhan usaha lokal.",
        contactTitle: "Konsultasi Gratis Website & Sistem Usaha | RootUp",
        contactDesc: "Diskusikan kebutuhan website profil, booking jadwal, kasir, atau toko online usaha Anda gratis lewat WhatsApp atau formulir singkat bersama tim RootUp."
      },
      nav: {
        skip: "Lewati ke konten utama",
        home: "Beranda",
        projects: "Demo Live",
        services: "Pricelist",
        about: "Tim",
        contact: "Kontak",
        cta: "Konsultasi WA",
        ctaShort: "Chat WA",
        mobileHome: "Beranda",
        mobileProjects: "Demo",
        mobileServices: "Pricelist",
        mobileAbout: "Tim",
        mobileContact: "Kontak",
        menuOpen: "Buka menu navigasi",
        menuClose: "Tutup menu navigasi"
      },
      hero: {
        kicker: "Partner Digital UMKM · Bayar Sekali di Awal",
        title: "Kami bantu usaha Anda punya website yang rapi dan mudah dipakai setiap hari.",
        desc: "RootUp membuat website profil usaha, sistem booking jadwal, hingga pencatatan pesanan dan kasir yang mengikuti cara kerja usaha Anda. Bayar sekali di awal, tanpa biaya langganan tiap bulan.",
        ctaPrimary: "Lihat Contoh Website",
        ctaSecondary: "Konsultasi via WA",
        fact1Label: "Fokus Utama",
        fact1Value: "UMKM & Toko Fisik",
        fact2Label: "Pendekatan",
        fact2Value: "Dibuat Sesuai Cara Kerja Usaha",
        fact3Label: "Dukungan",
        fact3Value: "Pelatihan + Pendampingan",
        previewLabel: "Pratinjau Demo Usaha:",
        previewHint: "Buka Demo Live",
        tabs: [
          {
            id: "company-profile",
            num: "01",
            label: "Company Profile",
            caption: "01 · Company Profile",
            demoName: "Naya Aesthetic Clinic",
            badge: "Siap Promosi IG & Google · Booking WA",
            displayUrl: "rootup.click/demo/naya-clinic",
            image: "assets/images/hero/hero-top1-clinic.webp?v=20261219e",
            poster: "assets/videos/poster-naya-clinic.webp",
            pos: "center center",
            liveUrl: "demos/naya-clinic/index.html"
          },
          {
            id: "booking",
            num: "02",
            label: "Sistem Booking",
            caption: "02 · Sistem Booking",
            demoName: "Kovara Pilates Studio",
            badge: "Slot Alat Real-Time · Potong Paket 5x/10x",
            displayUrl: "rootup.click/demo/kovara-pilates",
            image: "assets/images/hero/hero-top2-pilates.webp?v=20261219e",
            poster: "assets/videos/poster-kovara-pilates.webp?v=20261219b",
            pos: "center center",
            liveUrl: "demos/kovara-pilates/index.html"
          },
          {
            id: "katering-po",
            num: "03",
            label: "Katering / PO",
            caption: "03 · Sistem Katering / Pre-Order (PO)",
            demoName: "Dapur Nusa Catering",
            badge: "Kalkulator Porsi · Proposal PDF & QRIS",
            displayUrl: "rootup.click/demo/dapur-nusa",
            image: "assets/images/hero/hero-top3-catering.webp?v=20261219e",
            poster: "assets/videos/poster-dapur-nusa.webp",
            pos: "center center",
            liveUrl: "demos/dapur-nusa-catering/index.html"
          }
        ]
      },
      marquee: {
        pauseLabel: "Jeda",
        playLabel: "Putar",
        items: [
          "Website Profil Usaha",
          "Booking Jadwal Otomatis",
          "Pre-Order & Katalog WA",
          "Cek Status Pengerjaan",
          "Sistem Kasir & Stok Toko",
          "Pelatihan & Pendampingan Tim"
        ]
      },
      solutionsSection: {
        kicker: "01 / Pengenalan RootUp",
        title: "Apa yang kami buat di RootUp?",
        lead: "Fokus kami membantu pemilik usaha, klinik, studio, sampai toko lokal punya website sendiri yang rapi dan mudah dipakai di desktop dan mobile.",
        cta: "Lihat paket & pricelist",
        calloutTitle: "Butuh penyesuaian fitur atau tambahan AI Boost?",
        calloutDesc: "Semua paket bisa disesuaikan dengan cara kerja usaha Anda, termasuk tambahan AI Boost untuk membantu balas chat dan rekap data otomatis.",
        calloutBtn: "Tanya Estimasi via WA",
        estimateLabel: "Estimasi:",
        benefitLabel: "Manfaat untuk Usaha",
        cards: [
          {
            num: "01",
            title: "Website Profil Usaha",
            desc: "Membantu usaha tampil rapi, meyakinkan, dan lebih mudah ditemukan calon pelanggan lewat Google.",
            fit: "Cocok untuk klinik, interior, wedding organizer, dan jasa lokal."
          },
          {
            num: "02",
            title: "Sistem Booking & Jadwal",
            desc: "Pelanggan bisa pilih jadwal sendiri di desktop dan mobile. Slot otomatis tertutup saat penuh dan langsung masuk ke WhatsApp.",
            fit: "Cocok untuk studio pilates, salon, klinik, dan penginapan."
          },
          {
            num: "03",
            title: "Sistem Pesanan, Katering & Kasir",
            desc: "Merapikan pesanan harian, pre-order, cek status pengerjaan, sampai kasir toko supaya tidak tercecer di chat.",
            fit: "Cocok untuk katering, bakery, laundry sepatu, kafe, dan toko ritel."
          }
        ]
      },
      projectsSection: {
        kicker: "02 / Contoh & Demo Sistem",
        title: "Contoh website yang bisa langsung Anda coba.",
        lead: "Klik salah satu contoh di bawah untuk mencoba tampilannya secara langsung di desktop dan mobile.",
        cta: "Lihat Semua Contoh (11 Demo)",
        tryDemo: "Coba Demo",
        readCase: "Lihat Detail Fitur",
        openDemo: "Buka Demo Live",
        discussCustom: "Diskusikan via WA",
        photoDisclaimer: "*Catatan: Seluruh nama brand demo, foto menu, ruangan, dan produk di halaman ini adalah contoh ilustrasi untuk uji coba sistem.",
        featuredDemos: [
          {
            slug: "naya-clinic",
            categoryLabel: "Company Profile",
            shortDesc: "Website profil klinik kecantikan lengkap dengan daftar layanan, galeri hasil, dan tombol booking langsung ke WhatsApp."
          },
          {
            slug: "kovara-pilates",
            categoryLabel: "Sistem Booking Pilates",
            shortDesc: "Booking kelas pilates langsung di desktop dan mobile. Pelanggan pilih jadwal, cek sisa alat, dan konfirmasi tanpa antre chat."
          },
          {
            slug: "dapur-nusa-catering",
            categoryLabel: "Katering & Pre-Order",
            shortDesc: "Katalog paket katering dengan hitung total porsi otomatis, pilih tanggal kirim, dan rincian pesanan siap kirim ke WhatsApp."
          }
        ]
      },
      homeIntro: {
        title: "Dibuat sesuai cara kerja usaha Anda, didampingi sampai lancar.",
        body: "Dikerjakan langsung oleh tim pengembang kami di Purwokerto. Anda cukup ceritakan kebutuhan harian usaha lewat chat, kami rancang dan dampingi sampai Anda serta karyawan lancar memakainya.",
        teamLink: "Kenali tim RootUp",
        priceLink: "Lihat daftar harga",
        stepsLabel: "Alur Pengerjaan Singkat",
        highlights: [
          {
            title: "Ikut Alur Usaha Anda",
            desc: "Menu dan tampilan disusun mengikuti cara kerja toko, sehingga tim Anda langsung paham saat memakainya."
          },
          {
            title: "Bayar Sekali di Awal",
            desc: "Tanpa biaya langganan aplikasi bulanan. Tahun berikutnya cukup perpanjang domain dan server ringan atas nama usaha Anda."
          },
          {
            title: "Bisa Ditambah AI Boost",
            desc: "Saat usaha makin ramai, Anda bisa menambah fitur AI Boost untuk membantu balas chat pelanggan dan rekap data otomatis."
          }
        ],
        steps: [
          {
            num: "01",
            title: "Obrolan Singkat",
            desc: "Ceritakan usaha dan kebutuhan utama Anda lewat WhatsApp tanpa perlu memakai istilah teknis."
          },
          {
            num: "02",
            title: "Rancangan & Harga Jelas",
            desc: "Kami kirim gambaran tampilan, lama pengerjaan, dan rincian biayanya sebelum pengerjaan dimulai."
          },
          {
            num: "03",
            title: "Pengerjaan Bertahap",
            desc: "Progres kami kirim berkala supaya Anda bisa mengecek dan memberi masukan lebih awal."
          },
          {
            num: "04",
            title: "Pelatihan & Siap Tayang",
            desc: "Website tayang di domain usaha Anda lengkap dengan sesi pelatihan singkat dan garansi perbaikan."
          }
        ]
      },
      demoHub: {
        backBtn: "Semua Kategori",
        viewGroupCta: "Lihat jenis demo",
        viewAllFlat: "Lihat semua demo sekaligus",
        backToCategories: "Kembali ke kelompok kategori",
        demoCountSuffix: "Demo Live",
        customLabel: "+ Custom",
        stepHint: "Pilih kategori untuk melihat contoh jenis usaha & demo live-nya",
        nicheLabel: "Cocok untuk jenis usaha:",
        customBannerTitle: "Usaha Anda belum ada di contoh di atas?",
        customBannerBtn: "Tanya Versi Usaha Anda"
      },
      whySection: {
        kicker: "03 / Kenapa Dibuat Khusus?",
        title: "Aplikasi yang mengikuti cara kerja toko Anda.",
        statement: "Banyak pemilik toko berhenti memakai template atau aplikasi langganan karena alurnya kaku, membingungkan kasir, dan penuh menu yang tidak dipakai.",
        body: "Sebelum mulai membangun, kami duduk bersama Anda untuk mencatat cara kerja harian toko. Dari situ kami susun tampilan dan fitur yang langsung terpakai.",
        compareLabel: "Pendampingan Setelah Rilis",
        compareText: "Setelah website atau kasir tayang, tim kami tetap mendampingi pelatihan pemakaian untuk Anda dan karyawan, ditambah garansi perbaikan jika muncul kendala.",
        cta: "Kenali tim kami",
        items: [
          {
            num: "01",
            title: "Ikut Alur Usaha Anda",
            desc: "Susunan katalog, metode bayar, dan rekap omzet dibuat sesuai cara kerja operasional toko Anda."
          },
          {
            num: "02",
            title: "Cepat Dibuka di HP",
            desc: "Sebagian besar pembeli dan pemilik usaha membuka web lewat ponsel. Semua halaman kami uji agar cepat dibuka dan terbaca jelas di layar kecil."
          },
          {
            num: "03",
            title: "Bisa Ditambah Fitur Kapan Saja",
            desc: "Bulan ini cukup mulai dari Website Profil atau Booking dulu. Saat butuh kasir atau toko online, fitur baru tinggal ditambahkan tanpa bongkar dari awal."
          },
          {
            num: "04",
            title: "Pelatihan & Garansi Teknis",
            desc: "Anda mendapat panduan pakai singkat, sesi pelatihan bersama karyawan, dan kontak langsung WhatsApp tim saat ada kendala."
          }
        ]
      },
      workflowSection: {
        kicker: "04 / Alur Kerja",
        title: "Lima tahap pengerjaan agar progres selalu jelas.",
        lead: "Setiap tahap kami laporkan dan disepakati bersama sebelum lanjut ke langkah berikutnya.",
        steps: [
          {
            num: "01",
            title: "Diskusi Gratis",
            desc: "Ceritakan kondisi toko dan kendala utamanya lewat WhatsApp atau obrolan singkat 15 menit."
          },
          {
            num: "02",
            title: "Rancangan & Estimasi",
            desc: "Kami kirim daftar fitur, gambaran awal tampilan, lama pengerjaan, dan rincian biaya."
          },
          {
            num: "03",
            title: "Pengerjaan Bertahap",
            desc: "Tim mengerjakan desain dan sistem sambil mengirim progres berkala agar Anda bisa memberi koreksi lebih awal."
          },
          {
            num: "04",
            title: "Uji Coba & Pelatihan",
            desc: "Kita tes bersama di HP dan komputer, lalu kami latih Anda serta karyawan sampai lancar memakainya."
          },
          {
            num: "05",
            title: "Rilis & Pendampingan",
            desc: "Website atau sistem tayang resmi di domain usaha Anda dengan garansi perbaikan bug."
          }
        ]
      },
      teamSection: {
        kicker: "05 / Tim Kami",
        title: "Dikerjakan langsung oleh tim pengembang di Purwokerto.",
        lead: "Anda berbicara langsung dengan 5 siswa SMK Telkom Purwokerto (Juara Harapan 3 CREATHON Bank Indonesia 2026) yang merancang, membangun, dan mendampingi sistem Anda setelah tayang.",
        trustLocationLabel: "Domisili & Pertemuan:",
        trustCta: "Hubungi via WhatsApp",
        photoPlaceholder: "[Foto Asli Tim]"
      },
      faqSection: {
        kicker: "06 / Pertanyaan Umum",
        title: "Pertanyaan yang paling sering ditanyakan pemilik usaha.",
        lead: "Jawaban singkat soal harga, cara pakai, kesiapan foto, dan lama pengerjaan sebelum Anda mulai.",
        ctaPrompt: "Masih ada pertanyaan soal kondisi usaha Anda?",
        ctaBtn: "Tanya di WhatsApp",
        items: [
          {
            q: "Apakah harga di daftar paket bersifat mengikat atau bisa disesuaikan?",
            a: "Harga di halaman Pricelist adalah patokan untuk tiap tingkatan paket (Ridge, Summit, Zenith) plus fitur tambahan AI Boost. Jika usaha Anda ingin menambah atau mengurangi fitur, biayanya langsung kami hitung ulang sebelum pengerjaan dimulai."
          },
          {
            q: "Saya kurang paham teknologi (gaptek), apakah nanti susah dipakai atau di-update?",
            a: "Halaman admin dan kasir kami buat sederhana supaya mudah dipakai harian di HP maupun komputer. Sebelum serah terima, kami adakan pelatihan langsung dan panduan singkat agar Anda atau karyawan bisa ganti harga, tambah produk, dan cek laporan sendiri."
          },
          {
            q: "Bagaimana kalau saya belum punya foto produk bagus, logo, atau tulisan website?",
            a: "Kami bantu menyusun teks halaman agar jelas dibaca pembeli dan memberi panduan singkat memotret produk pakai HP. Anda bisa mulai dari materi yang sudah ada di Instagram usaha Anda dulu."
          },
          {
            q: "Apakah ada biaya rutin bulanan atau tahunan setelah website jadi?",
            a: "Biaya pembuatan dibayar satu kali sesuai kesepakatan proyek. Biaya rutin yang perlu diperpanjang hanyalah domain (.com / .id) dan hosting/server tahunan sesuai trafik, dan semua akun didaftarkan atas nama usaha Anda."
          },
          {
            q: "Berapa lama proses pengerjaan dan bagaimana sistem pembayarannya?",
            a: "Website profil rata-rata selesai 1-2 minggu, sedangkan sistem booking, kasir, atau toko online sekitar 2-5 minggu tergantung jumlah fitur. Pembayaran dibagi dua tahap: DP 50% saat rancangan disetujui dan pelunasan 50% setelah sistem diuji coba dan siap tayang."
          },
          {
            q: "Bisakah saya mulai dari Company Profile dulu, lalu nanti tambah Kasir atau Toko Online?",
            a: "Bisa. Anda bisa mulai dari bagian yang paling mendesak dulu, lalu bisa ditambah fitur Kasir, Booking, atau Toko Online kapan saja tanpa perlu membongkar website dari nol."
          }
        ]
      },
      ctaBand: {
        kicker: "Konsultasi Gratis",
        title: "Belum yakin usaha Anda butuh website yang mana?",
        desc: "Ceritakan kondisi usaha Anda 10 menit lewat WhatsApp. Kami bantu pilihkan langkah yang paling pas secara gratis.",
        whatsappBtn: "Diskusi Gratis via WhatsApp",
        contactBtn: "Isi Formulir Singkat",
        priceBtn: "Lihat Pricelist"
      },
      aboutPage: {
        kicker: "Tentang Tim Kami",
        title: "Lima pengembang web yang membangun sistem praktis untuk usaha lokal.",
        lead: "RootUp beranggotakan 5 siswa SMK Telkom Purwokerto yang mengerjakan desain tampilan, pengembangan web, dan sistem operasional untuk UMKM.",
        visionKicker: "Cara Pandang Kami",
        visionTitle: "Sistem untuk UMKM harus mudah dipakai setiap hari.",
        visionBody: "Banyak usaha lokal punya produk dan pelayanan bagus, tetapi kesulitan merapikan katalog online atau pencatatan harian. Tugas kami membantu menyusun website dan sistem yang dibuat sesuai cara kerja usaha Anda agar langsung meringankan pekerjaan harian tim.",
        valuesTitle: "Prinsip Kerja Tim",
        values: [
          {
            num: "01",
            title: "Jujur Soal Status Proyek",
            desc: "Kami membedakan dengan jelas antara demo buatan tim dan proyek klien, tanpa angka buatan atau testimoni palsu."
          },
          {
            num: "02",
            title: "Komunikasi Tanpa Istilah Rumit",
            desc: "Kami menjelaskan pilihan fitur dari sisi manfaat operasional dan biaya, supaya pemilik toko tidak perlu pusing dengan istilah teknis."
          },
          {
            num: "03",
            title: "Dampingi Sampai Lancar Dipakai",
            desc: "Proyek kami anggap selesai ketika Anda dan karyawan sudah lancar memakainya untuk operasional harian."
          }
        ]
      },
      servicesPage: {
        kicker: "Layanan & Pricelist",
        title: "Website dan sistem yang dibuat mengikuti cara kerja usaha Anda.",
        lead: "Pilih jenis sistem dan paket yang sesuai tahap usaha Anda, lengkap dengan harga promo, manfaat, keterbatasan, dan fitur tambahan AI Boost.",
        detailHeading: "Rincian 4 Pilar Layanan Utama",
        deliverablesLabel: "Yang Termasuk dalam Pengerjaan",
        targetLabel: "Cocok Untuk",
        estimateLabel: "Estimasi Pengerjaan",
        consultCta: "Tanya Estimasi Layanan Ini",
        guideKicker: "Masih Membandingkan Pilihan?",
        guideTitle: "Ceritakan kendala harian toko Anda, kami bantu pilihkan prioritasnya.",
        guideBody: "Tidak semua usaha perlu langsung membuat toko online lengkap atau kasir rumit. Kadang cukup mulai dari halaman profil dengan order WhatsApp dulu. Hubungi kami jika ingin saran yang paling sesuai budget."
      },
      projectsPage: {
        kicker: "Demo & Contoh Karya",
        title: "Pilih kategori sistem, lalu coba demo sesuai jenis usaha Anda.",
        lead: "Semua contoh demo kami kelompokkan per kategori supaya lebih rapi dicari di HP. Klik salah satu kategori untuk melihat jenis usaha dan mencoba demonya langsung.",
        filterAll: "Semua Demo",
        legendTitle: "Keterangan Status:",
        emptyTitle: "Belum ada demo pada kategori ini.",
        emptyDesc: "Pilih kategori lain atau hubungi kami lewat WhatsApp untuk mendiskusikan sistem khusus bagi usaha Anda."
      },
      detailPage: {
        backToProjects: "Semua Demo",
        metaCategory: "Jenis Sistem",
        metaStatus: "Status",
        metaTarget: "Sektor Usaha",
        metaYear: "Tahun",
        tocTitle: "Ringkasan Sistem",
        sections: {
          overview: "01. Gambaran Sistem",
          background: "02. Masalah di Lapangan",
          challenges: "03. Kendala Pemilik Usaha",
          solutions: "04. Solusi yang Dibuat",
          features: "05. Fitur Operasional",
          result: "06. Manfaat bagi Usaha",
          demo: "07. Detail Teknis & Akses Demo"
        },
        contributionLabel: "Status Contoh Sistem",
        techLabel: "Komponen Utama",
        metricsTitle: "Kualitas & Kecepatan Website",
        metricsSource: "Sudah diuji di HP dan komputer",
        metricsPerf: "Cepat di HP",
        metricsA11y: "Nyaman Dibaca",
        metricsBp: "Aman Dipakai",
        metricsSeo: "Mudah Dicari di Google",
        metricsVerify: "Cek Kecepatan Website",
        liveBtn: "Buka Demo Interaktif",
        demoUnavailable: "Demo interaktif sedang disiapkan. Pratinjau di atas menunjukkan susunan tampilannya, dan kami bisa menjelaskan alurnya langsung lewat WhatsApp atau panggilan video.",
        nextProject: "Lihat Demo Berikutnya",
        discussProject: "Ingin Sistem Serupa untuk Usaha Anda?"
      },
      contactPage: {
        kicker: "Konsultasi Gratis",
        title: "Ceritakan kebutuhan toko atau usaha Anda.",
        lead: "Klik WhatsApp untuk ngobrol santai lebih cepat, atau isi formulir singkat di samping agar tim kami bisa menyiapkan rekomendasi fitur dan estimasi waktu sebelum diskusi.",
        waCardTitle: "Ngobrol Langsung via WhatsApp",
        waCardDesc: "Cara paling cepat untuk tanya estimasi, minta demo langsung, atau sekadar konsultasi apakah usaha Anda lebih cocok mulai dari Company Profile, Kasir, atau Toko Online.",
        waCardBtn: "Mulai Chat WhatsApp",
        infoTitle: "Informasi Tim",
        infoEmail: "Email Resmi",
        infoLocation: "Domisili & Area Layanan",
        infoHours: "Jam Respons",
        infoHoursVal: "Senin - Sabtu, 09.00 - 18.00 WIB",
        formTitle: "Formulir Ringkas Kebutuhan Usaha",
        formIntro: "Tidak perlu menulis teknis. Cukup ceritakan jenis usaha Anda dan kendala apa yang ingin dibantu.",
        labels: {
          fullName: "Nama Anda",
          businessName: "Nama Usaha / Toko",
          email: "Email atau Kontak Aktif",
          service: "Kebutuhan Utama",
          budget: "Gambaran Skala Proyek",
          optional: "(Opsional)",
          description: "Ceritakan Singkat Tentang Usaha & Kebutuhan Anda",
          submit: "Siapkan Ringkasan Konsultasi",
          submitting: "Menyiapkan ringkasan..."
        },
        placeholders: {
          fullName: "Contoh: Rina Wijaya",
          businessName: "Contoh: Kedai Morva / Nuvra Goods",
          email: "nama@usahaanda.com",
          serviceDefault: "Pilih kebutuhan utama",
          budgetDefault: "Pilih skala proyek (opsional)",
          description: "Contoh: Saya punya toko kue & kopi fisik, ingin sistem kasir biar stok dan laporan harian rapi, plus halaman profil agar gampang dicari di Google."
        },
        budgetOptions: [
          "Belum tahu, ingin diskusi & minta rekomendasi dulu",
          "Mulai dari sistem inti (Company Profile / Katalog WA)",
          "Sistem operasional (Kasir POS / Stok / Booking)",
          "Toko Online E-Commerce atau Paket Lengkap Custom"
        ],
        serviceConsult: "Belum yakin, butuh rekomendasi dulu",
        formNote: "Setelah dikirim, ringkasan kebutuhan Anda siap langsung diteruskan ke WhatsApp tim kami dalam 1 klik.",
        errors: {
          fullName: "Mohon isi nama Anda.",
          businessName: "Mohon isi nama usaha atau toko Anda.",
          emailRequired: "Mohon isi alamat email aktif Anda.",
          emailInvalid: "Format alamat email belum valid.",
          service: "Mohon pilih kebutuhan utama usaha Anda.",
          description: "Mohon tuliskan cerita singkat minimal 15 karakter agar tim kami memahami kebutuhan Anda."
        },
        successTitle: "Ringkasan konsultasi Anda siap dikirim.",
        successBody: "Terima kasih sudah menghubungi kami. Klik tombol di bawah untuk langsung meneruskan ringkasan ini ke WhatsApp tim kami agar segera dibalas.",
        successWaBtn: "Kirim Ringkasan ke WhatsApp",
        errorBanner: "Terjadi kendala saat mengirim formulir. Silakan periksa kembali isian atau hubungi kami langsung lewat WhatsApp."
      },
      footer: {
        navHeading: "Halaman",
        contactHeading: "Kontak Tim",
        rights: "Seluruh hak cipta dilindungi.",
        builtNote: "Website & Sistem Usaha yang Dibuat Sesuai Cara Kerja Anda",
        floatWa: "Konsultasi WA"
      },
      whatsappPrefill: "Halo tim RootUp, saya ingin konsultasi gratis mengenai pembuatan website untuk usaha saya."
    },

    en: {
      meta: {
        homeTitle: "RootUp | Custom Websites, POS & Business Systems for SMEs",
        homeDesc: "RootUp in Purwokerto builds custom company profiles, web POS cashiers, booking systems, and online stores for Indonesian SMEs and local shops.",
        aboutTitle: "About the RootUp Team Purwokerto | SME Web Developers",
        aboutDesc: "Meet the 5 SMK Telkom Purwokerto students behind RootUp building company profiles, POS cashiers, and custom business software for local SMEs.",
        servicesTitle: "Custom Website, POS Cashier & Online Store Solutions | RootUp",
        servicesDesc: "Custom company profiles, web POS cashier and stock systems, online stores, and booking tools built around your daily shop workflow.",
        projectsTitle: "Interactive SME Website & System Demos | RootUp",
        projectsDesc: "Try live interactive demos of web POS cashiers, company profiles, local online stores, queue booking, service tracking, and catering quote builders.",
        detailTitle: "Custom SME System Case Study & Features | RootUp",
        detailDesc: "See core features, daily operational flows, and interface previews of custom SME websites and systems built by RootUp.",
        contactTitle: "Free Website & Business System Consultation | RootUp",
        contactDesc: "Discuss your company profile, web POS cashier, booking system, or online store for free via WhatsApp or a short form with the RootUp team."
      },
      nav: {
        skip: "Skip to main content",
        home: "Home",
        projects: "Live Demos",
        services: "Pricelist",
        about: "Team",
        contact: "Contact",
        cta: "WhatsApp Us",
        ctaShort: "WhatsApp",
        mobileHome: "Home",
        mobileProjects: "Demos",
        mobileServices: "Pricelist",
        mobileAbout: "Team",
        mobileContact: "Contact",
        menuOpen: "Open navigation menu",
        menuClose: "Close navigation menu"
      },
      hero: {
        kicker: "Digital Partner for SMEs · One-Time Build",
        title: "Custom websites & systems for local businesses.",
        desc: "Company profiles, booking systems, catering/pre-order flows, and live trackers that streamline daily operations. Based in Purwokerto.",
        ctaPrimary: "Explore System Demos",
        ctaSecondary: "Chat on WhatsApp",
        fact1Label: "Primary Focus",
        fact1Value: "SMEs & Retail Shops",
        fact2Label: "Approach",
        fact2Value: "100% Custom Workflow",
        fact3Label: "After Launch",
        fact3Value: "Training + Support",
        previewLabel: "Custom System Preview:",
        previewHint: "Open Live Demo",
        tabs: [
          {
            id: "company-profile",
            num: "01",
            label: "Company Profile",
            caption: "01 · Company Profile",
            demoName: "Naya Aesthetic Clinic",
            badge: "Ad-Ready & Google SEO · WhatsApp Booking",
            displayUrl: "rootup.click/demo/naya-clinic",
            image: "assets/images/hero/hero-top1-clinic.webp?v=20261219e",
            poster: "assets/videos/poster-naya-clinic.webp",
            pos: "center center",
            liveUrl: "demos/naya-clinic/index.html"
          },
          {
            id: "booking",
            num: "02",
            label: "Booking System",
            caption: "02 · Booking System",
            demoName: "Kovara Pilates Studio",
            badge: "Real-Time Equipment Slots · 5x/10x Packs",
            displayUrl: "rootup.click/demo/kovara-pilates",
            image: "assets/images/hero/hero-top2-pilates.webp?v=20261219e",
            poster: "assets/videos/poster-kovara-pilates.webp?v=20261219b",
            pos: "center center",
            liveUrl: "demos/kovara-pilates/index.html"
          },
          {
            id: "katering-po",
            num: "03",
            label: "Catering / PO",
            caption: "03 · Catering & Pre-Order (PO)",
            demoName: "Dapur Nusa Catering",
            badge: "Portion Calculator · PDF Quote & QRIS",
            displayUrl: "rootup.click/demo/dapur-nusa",
            image: "assets/images/hero/hero-top3-catering.webp?v=20261219e",
            poster: "assets/videos/poster-dapur-nusa.webp",
            pos: "center center",
            liveUrl: "demos/dapur-nusa-catering/index.html"
          }
        ]
      },
      marquee: {
        pauseLabel: "Pause",
        playLabel: "Play",
        items: [
          "Custom Company Profiles",
          "Web POS Cashier Systems",
          "Local Brand E-Commerce",
          "Live Inventory & Sales",
          "WhatsApp Order Flows",
          "Staff Training & Support"
        ]
      },
      solutionsSection: {
        kicker: "01 / What RootUp Builds",
        title: "What do we build at RootUp?",
        lead: "We help business owners, clinics, studios, and local shops run smoother with websites built to work cleanly on both desktop and mobile.",
        cta: "View packages & pricelist",
        calloutTitle: "Need custom features or AI Boost?",
        calloutDesc: "Every package can be tailored to how your business works, including optional AI Boost to help answer chats and summarize daily data.",
        calloutBtn: "Ask for an Estimate",
        estimateLabel: "Timeline:",
        benefitLabel: "Business Outcome",
        cards: [
          {
            num: "01",
            title: "Business Profile Website",
            desc: "Helps your business look organized, trustworthy, and easy for customers to find on Google.",
            fit: "Great for clinics, interior studios, wedding organizers, and local services."
          },
          {
            num: "02",
            title: "Booking & Schedule System",
            desc: "Customers pick their own slots on desktop and mobile. Full slots lock automatically and details go straight to WhatsApp.",
            fit: "Great for pilates studios, salons, clinics, and boutique stays."
          },
          {
            num: "03",
            title: "Orders, Catering & Cashier",
            desc: "Keeps daily orders, pre-orders, job tracking, and counter sales neat instead of buried in chat threads.",
            fit: "Great for catering, bakeries, shoe care, cafes, and retail shops."
          }
        ]
      },
      projectsSection: {
        kicker: "02 / System Demos",
        title: "Websites you can try right away.",
        lead: "Click any example below to test how it works directly on desktop and mobile.",
        cta: "View All Examples (11 Demos)",
        tryDemo: "Try Demo",
        readCase: "Inspect Features",
        openDemo: "Open Live Demo",
        discussCustom: "Discuss on WA",
        photoDisclaimer: "*Note: All demo brand names, menu items, interiors, and product photos shown here are fictional examples for testing.",
        featuredDemos: [
          {
            slug: "naya-clinic",
            categoryLabel: "Company Profile",
            shortDesc: "Beauty clinic profile site with clear service menus, real result galleries, and direct WhatsApp booking."
          },
          {
            slug: "kovara-pilates",
            categoryLabel: "Pilates Booking System",
            shortDesc: "Book pilates classes on desktop and mobile. Pick a class, view live equipment availability, and confirm without waiting on chat."
          },
          {
            slug: "dapur-nusa-catering",
            categoryLabel: "Catering & Pre-Order",
            shortDesc: "Catering package catalog with automatic portion pricing, delivery date selection, and WhatsApp order summaries."
          }
        ]
      },
      homeIntro: {
        title: "Built around how your business works, supported until it runs smoothly.",
        body: "Built directly by our team in Purwokerto. Share your daily needs in plain language, and we design, build, and guide you and your staff until everything feels natural.",
        teamLink: "Meet the RootUp team",
        priceLink: "View pricelist",
        stepsLabel: "Simple Build Process",
        highlights: [
          {
            title: "Matches Your Daily Flow",
            desc: "Menus and screens follow how your shop works so your team picks it up quickly."
          },
          {
            title: "Pay Once Upfront",
            desc: "No monthly software fees. The following year only covers your own domain and light hosting."
          },
          {
            title: "Optional AI Boost",
            desc: "Add AI Boost anytime to help answer customer chats and summarize daily business data."
          }
        ],
        steps: [
          {
            num: "01",
            title: "Quick Chat",
            desc: "Tell us about your business and main goals over WhatsApp with zero technical jargon."
          },
          {
            num: "02",
            title: "Clear Scope & Quote",
            desc: "We send a clear layout preview, timeline, and exact cost before building begins."
          },
          {
            num: "03",
            title: "Iterative Progress",
            desc: "We share regular progress previews so you can review and adjust early."
          },
          {
            num: "04",
            title: "Training & Launch",
            desc: "Your website goes live on your own domain with hands-on staff training and fix warranty."
          }
        ]
      },
      demoHub: {
        backBtn: "All Categories",
        viewGroupCta: "Explore demos",
        viewAllFlat: "View all demos at once",
        backToCategories: "Back to category groups",
        demoCountSuffix: "Live Demos",
        customLabel: "+ Custom",
        stepHint: "Select a category to browse business types & live demos",
        nicheLabel: "Ideal business types:",
        customBannerTitle: "Don't see your exact business type above?",
        customBannerBtn: "Request Your Niche"
      },
      whySection: {
        kicker: "03 / Why Custom Software?",
        title: "Software built around how your shop works.",
        statement: "Many shop owners drop rigid templates and subscription apps because the workflow feels clunky, confuses cashiers, or charges for unused menus.",
        body: "We map your daily shop operations with you first, then build screens and features your staff can use right away.",
        compareLabel: "Support After Launch",
        compareText: "After go-live, we run hands-on training for owners and staff and stay reachable on WhatsApp with post-launch bug coverage.",
        cta: "Meet our team",
        items: [
          {
            num: "01",
            title: "Built Around Your Real Flow",
            desc: "Catalog structure, payment methods, and daily sales summaries match how your team already operates."
          },
          {
            num: "02",
            title: "Fast & Clear on Mobile Phones",
            desc: "Most SME buyers and owners open sites on smartphones, so every screen is tested for small displays first."
          },
          {
            num: "03",
            title: "Add Features Anytime",
            desc: "Begin with a Company Profile or POS today; add online ordering or branch reporting later without rebuilding from scratch."
          },
          {
            num: "04",
            title: "Staff Training & Post-Launch Care",
            desc: "Plain-language user guides, live onboarding walkthroughs, and direct technical support after go-live."
          }
        ]
      },
      workflowSection: {
        kicker: "04 / Clear Workflow",
        title: "Five clear checkpoints so you always know what comes next.",
        lead: "We review and approve each milestone together before moving to the next step.",
        steps: [
          {
            num: "01",
            title: "Free Discovery",
            desc: "Share your current shop operations and goals via WhatsApp or a brief 15-minute call."
          },
          {
            num: "02",
            title: "Scope & Estimate",
            desc: "We outline the exact features, initial layout direction, timeline, and custom quote."
          },
          {
            num: "03",
            title: "Iterative Build",
            desc: "Our team builds design and code with regular progress previews so you can give early feedback."
          },
          {
            num: "04",
            title: "Testing & Training",
            desc: "We test across phones and desktops together, then train you and your staff to use it comfortably."
          },
          {
            num: "05",
            title: "Launch & Care",
            desc: "Official deployment to your domain backed by bug-fix warranty and WhatsApp support."
          }
        ]
      },
      teamSection: {
        kicker: "05 / Our Team",
        title: "Built directly by our 5-person team in Purwokerto.",
        lead: "You work directly with 5 students from SMK Telkom Purwokerto (3rd Runner-Up, Bank Indonesia CREATHON 2026) who handle discovery, design, development, and support after launch.",
        trustLocationLabel: "Base & Meetings:",
        trustCta: "Say Hello on WhatsApp",
        photoPlaceholder: "[Real Team Photo]"
      },
      faqSection: {
        kicker: "06 / Frequently Asked Questions",
        title: "Common questions from business owners.",
        lead: "Direct answers on pricing, ease of use, content readiness, and timelines before you start.",
        ctaPrompt: "Have a specific question about your shop or workflow?",
        ctaBtn: "Ask Directly on WhatsApp",
        items: [
          {
            q: "Are the package prices fixed, or can features be adjusted to our budget?",
            a: "Our Pricelist gives baseline pricing across Ridge, Summit, and Zenith tiers plus optional AI Boost. If your shop wants to add or trim specific features, we recalculate the quote openly before starting."
          },
          {
            q: "I am not technical. Will it be hard to update products or operate the cashier?",
            a: "Admin and cashier screens are kept simple for daily use on phones and computers. Before handover, we run live training and leave a short guide so you and your staff can update prices, stock, and products independently."
          },
          {
            q: "What if I do not have professional product photos, a logo, or website copy yet?",
            a: "We help organize clear customer copy and give practical smartphone photography tips. You can start with the info already on your business Instagram."
          },
          {
            q: "Are there mandatory monthly software fees after launch?",
            a: "Build fees are paid once per project scope. The only recurring costs are standard yearly domain (.com / .id) and hosting/server renewals, registered under your own business name."
          },
          {
            q: "How long does a project take and how does payment work?",
            a: "Company profiles typically take 1-2 weeks, while custom POS systems or online stores take 2-5 weeks depending on feature depth. Payments run in two milestones: 50% deposit after scope approval, and 50% after testing and launch sign-off."
          },
          {
            q: "Can we start with a Company Profile now and add POS or E-Commerce later?",
            a: "Yes. Starting with your biggest bottleneck first usually makes the most sense. New features like POS or online ordering can be added anytime without rebuilding from scratch."
          }
        ]
      },
      ctaBand: {
        kicker: "Free Consultation",
        title: "Not sure which website fits your business best?",
        desc: "Tell us about your shop in a quick 10-minute WhatsApp chat. We will suggest a practical starting point for free.",
        whatsappBtn: "Free WhatsApp Consultation",
        contactBtn: "Fill Short Form",
        priceBtn: "View Pricelist"
      },
      aboutPage: {
        kicker: "About Our Team",
        title: "Five web developers building practical systems for local businesses.",
        lead: "RootUp is a 5-person team from SMK Telkom Purwokerto working on interface design, web development, and daily business tools for SMEs.",
        visionKicker: "Our Perspective",
        visionTitle: "SME software should be easy to use every day.",
        visionBody: "Many local businesses have strong products and service, yet struggle with scattered online catalogs or manual daily bookkeeping. We build clean websites and custom systems that simplify daily shop work.",
        valuesTitle: "How We Operate",
        values: [
          {
            num: "01",
            title: "Complete Portfolio Honesty",
            desc: "We clearly separate interactive system demos from client builds, with zero fabricated metrics or fake reviews."
          },
          {
            num: "02",
            title: "Plain Business Language",
            desc: "We explain every feature choice in terms of daily workflow and cost so owners never have to decode developer jargon."
          },
          {
            num: "03",
            title: "Support Until Daily Adoption",
            desc: "A project is finished when you and your shop staff feel comfortable using it every day."
          }
        ]
      },
      servicesPage: {
        kicker: "Custom Solutions",
        title: "Websites and business systems built around how your shop works.",
        lead: "Choose the system and package tier that fit your stage, complete with promo pricing, benefits, limitations, and optional AI Boost.",
        detailHeading: "4 Core Solution Pillars",
        deliverablesLabel: "What Is Included",
        targetLabel: "Ideal For",
        estimateLabel: "Estimated Timeline",
        consultCta: "Request Custom Estimate",
        guideKicker: "Comparing Options?",
        guideTitle: "Share your daily shop bottleneck and we will suggest the leanest first step.",
        guideBody: "Not every business needs a full online store on day one. Sometimes a focused profile with structured WhatsApp ordering is enough to start. Message us if you want practical advice for your budget."
      },
      projectsPage: {
        kicker: "Demos & Work",
        title: "Pick a system category, then try the demo for your business.",
        lead: "Demos are grouped by system category so browsing on mobile stays clean. Tap a category to see business types and test the live demos.",
        filterAll: "All Demos",
        legendTitle: "Status Legend:",
        emptyTitle: "No demos match this category yet.",
        emptyDesc: "Select another category or message us on WhatsApp to discuss a custom build for your business."
      },
      detailPage: {
        backToProjects: "All Demos",
        metaCategory: "System Type",
        metaStatus: "Status",
        metaTarget: "Business Sector",
        metaYear: "Year",
        tocTitle: "System Outline",
        sections: {
          overview: "01. System Overview",
          background: "02. Common Business Reality",
          challenges: "03. Owner Pain Points",
          solutions: "04. Custom Solution",
          features: "05. Key Operational Features",
          result: "06. Business Impact",
          demo: "07. Technical Stack & Demo"
        },
        contributionLabel: "Demo Status",
        techLabel: "Core Components",
        metricsTitle: "Performance & Technical Quality (Google Lighthouse)",
        metricsSource: "Tested via Google Lighthouse Desktop",
        metricsPerf: "Fast on Mobile",
        metricsA11y: "Easy to Read",
        metricsBp: "Safe to Use",
        metricsSeo: "Easy to Find on Google",
        metricsVerify: "Check Website Speed",
        liveBtn: "Open Interactive Demo",
        demoUnavailable: "The interactive live demo is being prepared. The preview above shows the planned structure, and we can walk you through it via WhatsApp or video call.",
        nextProject: "View Next Demo",
        discussProject: "Want a Similar System for Your Business?"
      },
      contactPage: {
        kicker: "Free Consultation",
        title: "Tell us about your shop or business goals.",
        lead: "Message us directly on WhatsApp for the quickest response, or complete this short form so our team can prepare relevant feature recommendations.",
        waCardTitle: "Chat Directly on WhatsApp",
        waCardDesc: "Best for quick questions about scope, timeline estimates, or deciding between Company Profile, POS Cashier, and E-Commerce.",
        waCardBtn: "Open WhatsApp Chat",
        infoTitle: "Team Information",
        infoEmail: "Official Email",
        infoLocation: "Base & Coverage",
        infoHours: "Response Hours",
        infoHoursVal: "Monday - Saturday, 09:00 - 18:00 WIB",
        formTitle: "Short Business Inquiry Form",
        formIntro: "No technical specification required. Just describe your business and what you want to improve.",
        labels: {
          fullName: "Your Name",
          businessName: "Business / Shop Name",
          email: "Active Email Address",
          service: "Primary Need",
          budget: "Expected Project Scope",
          optional: "(Optional)",
          description: "Brief Description of Your Business & Goals",
          submit: "Prepare Consultation Summary",
          submitting: "Preparing summary..."
        },
        placeholders: {
          fullName: "Example: Rina Wijaya",
          businessName: "Example: Kedai Morva / Nuvra Goods",
          email: "name@yourbusiness.com",
          serviceDefault: "Select your primary need",
          budgetDefault: "Select project scope (optional)",
          description: "Example: We run a local bakery and coffee shop and need a simple POS for daily sales and stock, plus a clean business website."
        },
        budgetOptions: [
          "Undecided, would like a recommendation first",
          "Core Starter (Company Profile / WhatsApp Catalog)",
          "Operational System (POS Cashier / Stock / Booking)",
          "Online Store E-Commerce or Complete Custom Suite"
        ],
        serviceConsult: "Not sure yet, need guidance first",
        formNote: "Once submitted, your structured summary can be forwarded directly to our WhatsApp in one tap.",
        errors: {
          fullName: "Please enter your name.",
          businessName: "Please enter your business or shop name.",
          emailRequired: "Please enter your active email address.",
          emailInvalid: "Please enter a valid email address.",
          service: "Please select your primary need.",
          description: "Please write at least 15 characters so our team understands your context."
        },
        successTitle: "Your consultation summary is ready.",
        successBody: "Thank you for reaching out. Tap the button below to send this structured summary straight to our team on WhatsApp.",
        successWaBtn: "Forward Summary to WhatsApp",
        errorBanner: "Unable to submit right now. Please review the highlighted fields or chat with us directly on WhatsApp."
      },
      footer: {
        navHeading: "Pages",
        contactHeading: "Team Contact",
        rights: "All rights reserved.",
        builtNote: "Custom Websites & Business Systems for SMEs",
        floatWa: "WhatsApp Us"
      },
      whatsappPrefill: "Hello RootUp team, I visited your portfolio website and would like a free consultation about building a website or custom system for my business."
    }
  },

  categories: [
    { id: "company-profile", label: { id: "Company Profile", en: "Company Profile" } },
    { id: "booking", label: { id: "Sistem Booking", en: "Booking System" } },
    { id: "katering-po", label: { id: "Sistem Katering / Pre-Order (PO)", en: "Catering & Pre-Order (PO)" } },
    { id: "live-tracking", label: { id: "Sistem Live Tracker", en: "Live Tracker System" } },
    { id: "ecommerce", label: { id: "E-Commerce", en: "E-Commerce" } },
    { id: "pos-kasir", label: { id: "Sistem Kasir (POS)", en: "POS Cashier" } }
  ],

  demoGroups: [
    {
      id: "company-profile",
      num: "01",
      title: { id: "Company Profile", en: "Company Profile" },
      desc: {
        id: "Website profil resmi lengkap dengan halaman promosi, galeri hasil kerja, dan tombol langsung ke WhatsApp.",
        en: "Official business website with promotional pages, work gallery, and direct WhatsApp contact button."
      },
      startPrice: { id: "Mulai Rp 899.000", en: "From IDR 899,000" },
      priceNote: { id: "sekali bayar", en: "one-time" },
      niches: {
        id: ["Interior & Furnitur", "Klinik Kecantikan", "Wedding Organizer", "Jasa Lokal"],
        en: ["Interior & Furniture", "Beauty Clinic", "Wedding Organizer", "Local Services"]
      },
      previewImage: "assets/videos/poster-ruang-karya-interior.webp?v=20261213z",
      projectSlugs: ["ruang-karya-interior", "naya-clinic", "loka-wedding"],
      customHint: {
        id: "Butuh Company Profile untuk klinik, salon, butik baju, kontraktor, atau usaha jasa lainnya? Tampilan dan isinya kami sesuaikan 100% dengan brand Anda.",
        en: "Need a Company Profile for a clinic, salon, apparel brand, contractor, or local service? We tailor layout and content 100% to your brand."
      }
    },
    {
      id: "booking",
      num: "02",
      title: { id: "Sistem Booking", en: "Booking System" },
      desc: {
        id: "Reservasi jadwal online anti-bentrok dengan pilihan unit/layanan, pembayaran QRIS atau DP untuk cegah batal sepihak, dan panel admin.",
        en: "Conflict-free online scheduling with visual unit/service cards, QRIS or deposit checkout to prevent no-shows, and an admin panel."
      },
      startPrice: { id: "Mulai Rp 1.850.000", en: "From IDR 1,850,000" },
      priceNote: { id: "sekali bayar", en: "one-time" },
      niches: {
        id: ["Villa & Hotel", "Studio Pilates", "Foto Studio", "Klinik & Salon"],
        en: ["Villas & Hotels", "Pilates Studios", "Photo Studios", "Clinics & Salons"]
      },
      previewImage: "assets/videos/poster-selaras-booking.webp?v=20261213z",
      projectSlugs: ["selaras-booking", "kovara-pilates", "ruang-lensa"],
      customHint: {
        id: "Ingin sistem booking khusus studio pilates/yoga, klinik, salon, barbershop, atau penginapan? Slot alat/jam, kuota paket, dan aturan reschedule kami atur sesuai operasional usaha Anda.",
        en: "Want a tailored booking system for pilates/yoga studios, clinics, salons, barbershops, or stays? We customize slots, session packages, and cancellation rules."
      }
    },
    {
      id: "katering-po",
      num: "03",
      title: { id: "Sistem Katering / Pre-Order (PO)", en: "Catering & Pre-Order (PO)" },
      desc: {
        id: "Katalog paket & kalkulator Pre-Order otomatis untuk merapikan rekap pesanan WA, hitung diskon grosir, hingga cetak proposal penawaran PDF.",
        en: "Interactive package & Pre-Order builder that replaces messy WhatsApp order recaps with live bulk pricing and printable PDF quotes."
      },
      startPrice: { id: "Mulai Rp 1.850.000", en: "From IDR 1,850,000" },
      priceNote: { id: "sekali bayar", en: "one-time" },
      niches: {
        id: ["Katering & Nasi Kotak", "Bakery & Kue", "Hampers & Florist", "Katering Diet"],
        en: ["Catering & Meal Boxes", "Bakery & Cakes", "Hampers & Florist", "Diet Meal Plans"]
      },
      previewImage: "assets/videos/poster-dapur-nusa.webp?v=20261213z",
      projectSlugs: ["dapur-nusa-catering"],
      customHint: {
        id: "Cocok untuk katering harian/diet, bakery PO, hampers musiman, maupun florist custom warna & kartu ucapan agar pesanan masuk rapi tanpa salah rekap.",
        en: "Ideal for daily/diet catering, bakery pre-orders, seasonal hampers, and custom florists so every order arrives structured without manual errors."
      }
    },
    {
      id: "live-tracking",
      num: "04",
      title: { id: "Sistem Live Tracker", en: "Live Tracker System" },
      desc: {
        id: "Halaman cek status pengerjaan realtime lewat kode nota atau nomor WA, lengkap dengan persetujuan biaya tambahan dan dashboard teknisi.",
        en: "Real-time job status tracking by ticket code or WhatsApp number, complete with extra-cost approvals and a technician dashboard."
      },
      startPrice: { id: "Mulai Rp 1.750.000", en: "From IDR 1,750,000" },
      priceNote: { id: "sekali bayar", en: "one-time" },
      niches: {
        id: ["Servis HP & Laptop", "Laundry Sepatu", "Bengkel", "Konveksi & Cetak"],
        en: ["Phone & Laptop Repair", "Shoe Laundry", "Workshops", "Garment & Print"]
      },
      previewImage: "assets/videos/poster-garasi-raka.webp?v=20261213z",
      projectSlugs: ["garasi-raka-tracking", "tapak-lab"],
      customHint: {
        id: "Tahap pengerjaan bisa disesuaikan 100% untuk laundry sepatu, servis gadget, bengkel motor/mobil, konveksi, hingga percetakan.",
        en: "Tracking stages can be tailored 100% for shoe care, gadget repair, auto workshops, garment production, or print houses."
      }
    },
    {
      id: "ecommerce",
      num: "05",
      title: { id: "E-Commerce", en: "E-Commerce" },
      desc: {
        id: "Toko online atas nama brand sendiri untuk jalur jualan langsung tanpa potongan biaya admin marketplace, lengkap dengan varian, voucher, dan checkout.",
        en: "Direct-to-consumer branded storefront with zero marketplace commissions, complete with variants, promo codes, and flexible checkout."
      },
      startPrice: { id: "Mulai Rp 1.890.000", en: "From IDR 1,890,000" },
      priceNote: { id: "sekali bayar", en: "one-time" },
      niches: {
        id: ["Brand Fashion Lokal", "Skincare & Kosmetik", "Hampers & Gift", "Kuliner Kemasan"],
        en: ["Local Fashion Labels", "Skincare & Beauty", "Gift Hampers", "Packaged F&B"]
      },
      previewImage: "assets/videos/poster-karsa-goods.webp?v=20261213z",
      projectSlugs: ["karsa-goods"],
      customHint: {
        id: "Dirancang khusus untuk brand lokal yang sudah punya pelanggan tetap di IG/TikTok dan ingin menjaga margin penuh di website sendiri.",
        en: "Built for local brands with loyal IG/TikTok buyers who want full profit margins on their own storefront."
      }
    },
    {
      id: "pos-kasir",
      num: "06",
      title: { id: "Sistem Kasir (POS)", en: "POS Cashier System" },
      desc: {
        id: "Aplikasi kasir web custom yang mengikuti alur operasional unik toko: transaksi tunai/QRIS, struk digital, pemotongan stok, dan laporan omzet.",
        en: "Custom web POS built around unique shop operations: cash/QRIS checkout, digital receipts, stock deduction, and daily revenue dashboards."
      },
      startPrice: { id: "Mulai Rp 2.150.000", en: "From IDR 2,150,000" },
      priceNote: { id: "sekali bayar", en: "one-time" },
      niches: {
        id: ["Kedai Kopi & Kafe", "Bakery & Resto", "Toko Ritel", "Operasional Khusus"],
        en: ["Cafes & Coffee Shops", "Bakery & Dining", "Retail Stores", "Tailored Ops"]
      },
      previewImage: "assets/videos/poster-kopi-sanna-pos.webp?v=20261213z",
      projectSlugs: ["kopi-sanna-pos"],
      customHint: {
        id: "Tepat jika kasir usaha Anda butuh alur khusus yang tidak bisa dilayani aplikasi kasir pasaran, atau perlu terhubung langsung ke stok bahan baku dan website.",
        en: "Best when your counter needs custom workflows off-the-shelf POS apps cannot handle, or tight sync with raw-material stock and your website."
      }
    }
  ],

  statusTypes: {
    demo: {
      className: "status-demo",
      label: { id: "Demo Interaktif", en: "Live Demo" },
      desc: {
        id: "Contoh sistem buatan tim kami yang bisa langsung Anda coba untuk melihat alur kerjanya.",
        en: "Working system example built by our team so you can test the workflow directly."
      }
    },
    client: {
      className: "status-client",
      label: { id: "Proyek Klien", en: "Client Project" },
      desc: {
        id: "Sistem yang sudah dibangun dan dipakai langsung oleh usaha klien.",
        en: "Commercial system built for and used directly by a client business."
      }
    },
    custom: {
      className: "status-client",
      label: { id: "Custom Sesuai Kebutuhan", en: "Custom Build" },
      desc: {
        id: "Website dibangun dari awal mengikuti alur kerja, fitur, dan budget usaha Anda.",
        en: "Web system built from scratch around your workflow, features, and budget."
      }
    }
  },

  services: [
    {
      id: "company-profile",
      num: "01",
      stage: { id: "Tahap 1: Kredibilitas", en: "Stage 1: Credibility" },
      title: { id: "Company Profile & Booking", en: "Company Profile & Booking" },
      tag: { id: "Profil Usaha, Katalog & Peta Lokasi", en: "Business Profile, Catalog & Maps" },
      estimate: { id: "1-2 minggu", en: "1-2 weeks" },
      desc: {
        id: "Website resmi yang rapi agar usaha Anda mudah ditemukan di Google, meyakinkan calon pembeli, dan tidak lagi repot kirim foto katalog satu-satu di chat.",
        en: "A clean official website so buyers find you on Google, trust your brand instantly, and browse offerings without waiting for manual chat replies."
      },
      benefit: {
        id: "Calon klien lebih mudah percaya saat Anda mengirim link penawaran lewat WA, IG, atau ikut tender lokal.",
        en: "Helps prospective clients trust your business when you send your link over WhatsApp, Instagram, or proposals."
      },
      target: {
        id: "UMKM jasa lokal (klinik, interior, bengkel, catering, kontraktor) dan brand yang belum punya website resmi.",
        en: "Local service SMEs (clinics, interior studios, workshops, catering) and brands launching their first official site."
      },
      highlights: {
        id: [
          "Tampilan rapi di HP dengan katalog layanan/produk terstruktur",
          "Integrasi Google Maps, jam buka, dan tombol booking ke WhatsApp",
          "Domain resmi atas nama usaha, koneksi aman, dan mudah dicari di Google."
        ],
        en: [
          "Mobile-first layout with clear service or product catalog",
          "Google Maps, opening hours, and pre-filled WhatsApp booking flow",
          "Official domain setup, safe browsing, and easy Google discovery"
        ]
      },
      deliverables: {
        id: [
          "Desain khusus yang mengikuti identitas usaha Anda",
          "Halaman profil, galeri hasil kerja, daftar layanan, dan FAQ",
          "Form permintaan penawaran / booking jadwal terhubung ke WhatsApp",
          "Panduan singkat cara update konten + garansi perbaikan pasca-tayang"
        ],
        en: [
          "Custom visual design matched to your business identity",
          "Profile, work gallery, service breakdown, and customer FAQ",
          "Inquiry or booking form routed directly to WhatsApp",
          "Simple content update guide plus post-launch bug warranty"
        ]
      }
    },
    {
      id: "pos-kasir",
      num: "02",
      stage: { id: "Tahap 2: Kontrol Operasional", en: "Stage 2: Ops Control" },
      title: { id: "Sistem Kasir & Stok Toko", en: "Web POS Cashier & Inventory" },
      tag: { id: "Transaksi Harian, Struk & Laporan Omzet", en: "Daily Sales, Receipts & Stock" },
      estimate: { id: "2-4 minggu", en: "2-4 weeks" },
      desc: {
        id: "Aplikasi kasir berbasis web yang ringan untuk toko fisik, kafe, atau bengkel agar pencatatan transaksi, stok barang, dan laporan omzet harian tercatat otomatis tanpa bocor.",
        en: "Lightweight web-based cashier software for retail shops and cafes to automate checkout, track stock levels, and eliminate manual bookkeeping errors."
      },
      benefit: {
        id: "Pemilik toko bisa memantau omzet harian, produk terlaris, dan stok menipis kapan saja langsung dari HP.",
        en: "Shop owners monitor daily revenue, top sellers, and low-stock alerts anytime straight from their phone."
      },
      target: {
        id: "Toko fisik, kedai kopi, bakery, toko baju, pet shop, dan usaha ritel yang masih mencatat manual di buku atau Excel.",
        en: "Physical shops, cafes, bakeries, boutiques, and local retail stores still tracking sales on paper or spreadsheets."
      },
      highlights: {
        id: [
          "Layar kasir cepat dengan hitung kembalian tunai, QRIS, & transfer",
          "Struk digital siap cetak printer thermal atau kirim ke WhatsApp pembeli",
          "Dashboard omzet harian, laporan laba ringkas, & peringatan stok menipis"
        ],
        en: [
          "Fast checkout supporting cash change calculation, QRIS, and bank transfer",
          "Digital receipts ready for thermal printing or WhatsApp sharing",
          "Owner dashboard with daily revenue, top items, and low-stock alerts"
        ]
      },
      deliverables: {
        id: [
          "Antarmuka kasir sederhana yang mudah dipahami karyawan baru",
          "Manajemen produk, varian harga, stok masuk/keluar, dan hak akses kasir",
          "Laporan transaksi harian/bulanan yang bisa diekspor ke Excel/PDF",
          "Sesi pelatihan langsung untuk pemilik & kasir + pendampingan awal"
        ],
        en: [
          "Intuitive cashier screen easy for new staff to learn quickly",
          "Product & variant catalog, stock movement tracking, and staff roles",
          "Daily and monthly sales reports exportable to Excel/PDF",
          "Live onboarding training for owners & cashiers plus launch support"
        ]
      }
    },
    {
      id: "ecommerce",
      num: "03",
      stage: { id: "Tahap 3: Penjualan 24 Jam", en: "Stage 3: 24/7 Sales" },
      title: { id: "Toko Online / E-Commerce", en: "Custom Online Store / E-Commerce" },
      tag: { id: "Katalog, Keranjang & Checkout Mandiri", en: "Catalog, Cart & Direct Checkout" },
      estimate: { id: "3-5 minggu", en: "3-5 weeks" },
      desc: {
        id: "Toko online atas nama brand Anda sendiri agar pelanggan dari Instagram, TikTok, maupun Google bisa memilih varian, melihat stok, dan checkout kapan saja tanpa potongan marketplace.",
        en: "Your own branded online storefront so visitors from Instagram, TikTok, or search can browse variants, check stock, and place orders 24/7 without marketplace commissions."
      },
      benefit: {
        id: "Mengurangi beban admin balas chat berulang dan menjaga margin keuntungan tetap utuh di saluran jualan sendiri.",
        en: "Cuts repetitive manual order chats while keeping margins healthy on your own direct sales channel."
      },
      target: {
        id: "Brand fashion lokal, kuliner kemasan, hampers, skincare, dan UMKM produk yang ingin jalur jualan mandiri.",
        en: "Local fashion brands, packaged F&B, gift hampers, skincare, and retail SMEs building a direct-to-consumer channel."
      },
      highlights: {
        id: [
          "Pencarian produk, filter kategori, pilihan ukuran/rasa, dan info stok",
          "Keranjang belanja otomatis, kode voucher promo, & estimasi ongkir",
          "Bisa pakai checkout lengkap (payment gateway) atau checkout cepat via WA"
        ],
        en: [
          "Product search, category filters, size/flavor variants, and stock status",
          "Live cart totals, promo voucher codes, and shipping calculation",
          "Flexible checkout: online payment gateway or instant WhatsApp order"
        ]
      },
      deliverables: {
        id: [
          "Etalase toko online mobile-first yang cepat dibuka dari link bio IG/TikTok",
          "Panel admin mudah untuk tambah produk, atur promo, dan pantau pesanan",
          "Opsi integrasi pembayaran otomatis (QRIS/VA) atau konfirmasi WA",
          "Pelatihan pengelolaan produk & pesanan + dukungan teknis pasca-tayang"
        ],
        en: [
          "Fast mobile-first storefront optimized for Instagram & TikTok bio traffic",
          "Clean admin panel to manage products, promos, and incoming orders",
          "Optional payment gateway (QRIS/VA) or structured WhatsApp order flow",
          "Store management training plus post-launch technical support"
        ]
      }
    },
    {
      id: "custom-system",
      num: "04",
      stage: { id: "Tahap 4: Sistem Khusus", en: "Stage 4: Tailored Ops" },
      title: { id: "Sistem Khusus Sesuai Alur Usaha", en: "Tailored Systems (Booking, Queue & Ops)" },
      tag: { id: "Reservasi Jadwal, Antrean Live, Portal Member & Stok", en: "Scheduling, Live Queues, Portals & Sync" },
      estimate: { id: "Menyesuaikan ruang lingkup", en: "Scoped to needs" },
      desc: {
        id: "Untuk usaha yang membutuhkan alur khusus di luar website biasa: seperti sistem booking jadwal & antrean klinik/salon/bengkel, tracking status servis/laundry, portal reseller, hingga sinkronisasi stok offline-online.",
        en: "For businesses needing specialized workflows beyond standard sites: online booking & live queues for clinics/salons/workshops, repair/laundry status tracking, reseller portals, or offline-online inventory sync."
      },
      benefit: {
        id: "Menghilangkan antrean semrawut, jadwal bentrok, dan pencatatan manual sehingga tim melayani lebih banyak pelanggan dengan rapi.",
        en: "Eliminates double-bookings, chaotic queues, and manual tracking so your staff serves more customers smoothly."
      },
      target: {
        id: "Klinik, salon, barbershop, bengkel, laundry, kursus, dan UMKM dengan alur kerja operasional khusus.",
        en: "Clinics, salons, barbershops, workshops, laundries, studios, and SMEs with specialized daily operations."
      },
      highlights: {
        id: [
          "Booking jadwal online anti-bentrok dengan pilihan layanan & praktisi",
          "Panel resepsionis / admin dengan status antrean & tracking pengerjaan live",
          "Pengingat otomatis via WhatsApp serta integrasi stok, member, atau cabang"
        ],
        en: [
          "Conflict-free online scheduling with service & staff selection",
          "Receptionist / admin panel with live queue and job-status tracking",
          "WhatsApp reminders plus optional inventory, membership, or branch sync"
        ]
      },
      deliverables: {
        id: [
          "Pemetaan alur operasional bisnis bersama tim sebelum coding",
          "Sistem aman dipakai dan bisa ditambah fitur kapan saja saat usaha berkembang",
          "Uji coba menyeluruh pada skenario harian toko",
          "Dokumentasi penggunaan, pelatihan tim, dan opsi perawatan berkala"
        ],
        en: [
          "Joint operational workflow mapping before development begins",
          "Safe system built so new features can be added anytime",
          "End-to-end testing against real daily shop scenarios",
          "Usage documentation, team training, and optional ongoing maintenance"
        ]
      }
    }
  ],

  pricing: {
    promoActive: true,
    pdfUrl: "assets/docs/RootUp-Pricelist-2026.pdf",
    tierStandards: {
      ridge: {
        index: "01",
        tag: { id: "Untuk Mulai", en: "Starter" },
        specs: {
          id: [
            "1× sesi analisis kebutuhan",
            "3× revisi gratis (tahap pengerjaan)",
            "Domain sesuai kebutuhan klien (.com / .id / .my.id)",
            "Garansi perbaikan awal (durasi menyesuaikan kebutuhan)"
          ],
          en: [
            "1× discovery & scope session",
            "3× free revisions during build",
            "Domain tailored to client needs (.com / .id / .my.id)",
            "Initial bug warranty (scaled to project needs)"
          ]
        }
      },
      summit: {
        index: "02",
        tag: { id: "Paling Populer", en: "Most Popular" },
        specs: {
          id: [
            "2× sesi analisis & review alur operasional",
            "5× revisi gratis (tahap pengerjaan)",
            "Domain sesuai kebutuhan klien + setup server awal",
            "Pelatihan tim & garansi perawatan awal"
          ],
          en: [
            "2× workflow analysis & review sessions",
            "5× free revisions during build",
            "Domain tailored to client needs + initial hosting setup",
            "Team onboarding & initial maintenance warranty"
          ]
        }
      },
      zenith: {
        index: "03",
        tag: { id: "Skala Penuh", en: "Full Scale" },
        specs: {
          id: [
            "Analisis penuh & dibuat sesuai cara kerja usaha Anda",
            "Revisi sampai klien setuju (sesuai lingkup disepakati)",
            "Domain sesuai kebutuhan klien + setup server penuh",
            "Serah terima akses penuh & pendampingan prioritas"
          ],
          en: [
            "Full discovery & built around your exact workflow",
            "Revisions until client sign-off (within agreed scope)",
            "Domain tailored to client needs + full server setup",
            "Full access handover & priority support"
          ]
        }
      }
    },
    policies: {
      id: {
        title: "Ketentuan Revisi Tambahan, Maintenance & Pembayaran",
        lead: "Semua biaya di luar paket awal disampaikan di muka agar tidak ada tagihan mendadak setelah website tayang.",
        extraRevTitle: "Revisi di Luar Kuota Gratis",
        extraRevNote: "Berlaku jika klien meminta perubahan tambahan di luar kuota gratis (3× di Ridge / 5× di Summit) atau modifikasi fitur baru setelah proyek resmi tayang.",
        extraRevRates: [
          { tier: "Ridge", price: "Mulai Rp 75.000", desc: "Per revisi teks, gambar, atau penyesuaian tata letak minor." },
          { tier: "Summit", price: "Mulai Rp 150.000", desc: "Per revisi penyesuaian tampilan, alur modul, atau tambah seksi baru." },
          { tier: "Zenith", price: "Mulai Rp 250.000", desc: "Gratis sampai setuju saat pengerjaan; modifikasi fitur baru pasca-rilis menyesuaikan kompleksitas." }
        ],
        maintTitle: "Maintenance & Perawatan Berkala (Opsional)",
        maintNote: "Tidak wajib langganan bulanan. Website dibayar sekali di awal; paket perawatan berkala di bawah ini opsional jika Anda ingin tim kami rutin menangani backup data, monitoring server, update keamanan, dan perbaikan kendala.",
        maintRates: [
          { tier: "Ridge", price: "Mulai Rp 150.000 / bln", desc: "Untuk website profil/katalog ringan (backup & cek performa berkala)." },
          { tier: "Summit", price: "Mulai Rp 300.000 / bln", desc: "Untuk sistem dengan database, dashboard admin, & transaksi aktif." },
          { tier: "Zenith", price: "Mulai Rp 550.000 / bln", desc: "Untuk sistem kompleks, integrasi pembayaran otomatis, multi-cabang, & bantuan prioritas." }
        ],
        paymentTitle: "Skema Pembayaran & Domain",
        paymentPoints: [
          "Bayar sekali jadi di awal tanpa biaya sewa aplikasi bulanan (perpanjangan tahunan hanya domain & hosting atas nama usaha Anda).",
          "Pembayaran bertahap: DP 50% setelah rancangan disetujui, pelunasan 50% setelah sistem diuji coba dan siap tayang.",
          "Domain dipilih sesuai kebutuhan klien (.com, .id, .co.id, atau .my.id) dan didaftarkan atas nama usaha Anda.",
          "Tersedia opsi Surat Penawaran Resmi (PDF) untuk kebutuhan persetujuan manajemen atau atasan."
        ]
      },
      en: {
        title: "Extra Revisions, Maintenance & Payment Terms",
        lead: "Every post-scope cost is stated upfront so there are zero surprise invoices after launch.",
        extraRevTitle: "Additional Revisions Beyond Included Quota",
        extraRevNote: "Applies when requesting extra edits beyond the free quota (3× Ridge / 5× Summit) or new feature changes after live launch.",
        extraRevRates: [
          { tier: "Ridge", price: "From IDR 75,000", desc: "Per minor copy, image, or layout revision." },
          { tier: "Summit", price: "From IDR 150,000", desc: "Per UI/module workflow update or added section." },
          { tier: "Zenith", price: "From IDR 250,000", desc: "Free until sign-off during build; post-launch new features scoped by complexity." }
        ],
        maintTitle: "Ongoing Maintenance & Care (Optional)",
        maintNote: "No mandatory monthly subscription. Website builds are a one-time fee; the optional care plans below are only if you want us handling backups, uptime monitoring, security updates, and routine fixes.",
        maintRates: [
          { tier: "Ridge", price: "From IDR 150,000 / mo", desc: "For lightweight company profiles & static catalogs." },
          { tier: "Summit", price: "From IDR 300,000 / mo", desc: "For database-backed systems, admin dashboards & active orders." },
          { tier: "Zenith", price: "From IDR 550,000 / mo", desc: "For complex integrations, payment gateways, multi-branch & priority support." }
        ],
        paymentTitle: "Payment Milestones & Domain",
        paymentPoints: [
          "One-time build fee with zero mandatory monthly software subscription (annual renewal only covers your domain & hosting under your business name).",
          "Staged payment: 50% deposit upon scope approval, 50% balance after testing and launch sign-off.",
          "Domains are chosen per client needs (.com, .id, .co.id, or .my.id) and registered under your business name.",
          "Official PDF proposal letters are available for management approval."
        ]
      }
    },
    copy: {
      id: {
        title: "Paket & Daftar Harga",
        lead: "Pilih sistem dan paket yang sesuai tahap usaha Anda: mulai dari Ridge (Untuk Mulai), Summit (Paling Populer), hingga Zenith (Skala Penuh). Fitur bisa ditambah atau dikurangi sesuai alur toko, dan harga langsung menyesuaikan.",
        promoBadge: "Promo Early Partner · Khusus 5 Klien Pertama",
        promoNote: "Biaya pembuatan dibayar sekali (DP 50% setelah rancangan disetujui, pelunasan 50% saat siap tayang). Tidak ada sewa aplikasi bulanan; biaya tahunan hanya perpanjangan domain dan hosting atas nama usaha Anda.",
        pdfBtn: "Unduh Pricelist (PDF)",
        featuredBadge: "Paling Populer",
        standardsLabel: "Sudah Termasuk di Paket Ini",
        featuresLabel: "Fitur Utama",
        benefitsLabel: "Manfaat untuk Usaha",
        limitationsLabel: "Catatan & Keterbatasan",
        detailsToggleLabel: "Lihat manfaat & keterbatasan",
        policiesToggleHint: "Lihat rincian tarif",
        estimateLabel: "Estimasi pengerjaan",
        ctaLabel: "Pilih Paket Ini",
        ctaFeaturedLabel: "Pilih Paket Summit",
        flexTitle: "Ingin ubah susunan fitur agar pas dengan budget?",
        flexBody: "Anda bisa mulai dari Ridge lalu naik ke Summit kapan saja, atau mengubah daftar fitur sebelum pengerjaan dimulai.",
        flexBtn: "Diskusi Fitur via WA",
        aiTitle: "AI Boost untuk Website & Sistem Anda",
        aiLead: "Tambahan asisten AI untuk membantu balas chat dan rekap data otomatis.",
        aiBadge: "Opsional · Bisa Dipasang di Semua Paket",
        aiCtaLabel: "Tambah AI Boost",
        aiApiNoteTitle: "Catatan Biaya Pemakaian AI:",
        aiApiNoteBody: "Biaya di atas adalah biaya pasang satu kali. Untuk trafik chat ringan tersedia kuota gratis terbatas; jika chat ramai, biaya pemakaian API AI bulanan mulai sekitar Rp 75rb-250rb/bulan sesuai pemakaian (atau memakai akun bisnis Anda sendiri)."
      },
      en: {
        title: "Packages & Pricelist",
        lead: "Pick the system and tier that match your stage: clean launch (Ridge), daily operations (Summit), or full scale (Zenith). Features can be added or trimmed to fit your workflow, and pricing adjusts accordingly.",
        promoBadge: "Early Partner Promo · First 5 Clients",
        promoNote: "One-time build fee (50% deposit after scope approval, 50% at launch). No monthly software subscription; yearly renewals only cover your own domain and hosting.",
        pdfBtn: "Download Pricelist (PDF)",
        featuredBadge: "Most Popular",
        standardsLabel: "Included in This Tier",
        featuresLabel: "Core Features",
        benefitsLabel: "Business Benefits",
        limitationsLabel: "Limitations",
        detailsToggleLabel: "View benefits & limitations",
        policiesToggleHint: "View full rates",
        estimateLabel: "Estimated timeline",
        ctaLabel: "Select This Tier",
        ctaFeaturedLabel: "Select Summit Tier",
        flexTitle: "Want to adjust features to match your budget?",
        flexBody: "Start on Ridge and upgrade anytime, or add and remove features before the build begins.",
        flexBtn: "Discuss Scope via WA",
        aiTitle: "AI Boost for Your Website & System",
        aiLead: "Optional AI assistant to help answer chats and summarize business data automatically.",
        aiBadge: "Optional · Works With All Packages",
        aiCtaLabel: "Add AI Boost",
        aiApiNoteTitle: "AI API Cost Note:",
        aiApiNoteBody: "Prices above cover one-time setup and integration. Light traffic can run on free quotas; heavier chat volume uses pay-as-you-go API billing (~IDR 75k-250k/mo) or connects to your own API key."
      }
    },
    systems: [
      {
        id: "company-profile",
        tabLabel: { id: "Company Profile", en: "Company Profile" },
        demoName: "Teras Vora Interior",
        demoUrl: "demos/ruang-karya-interior/index.html",
        summary: {
          id: "Untuk usaha jasa, kontraktor, interior, agensi, atau brand lokal yang butuh profil resmi di Google dan link rapi untuk WhatsApp.",
          en: "For service businesses, interior studios, contractors, and local brands that need an official site for Google Search and WhatsApp."
        },
        tiers: [
          {
            id: "ridge",
            name: "Ridge",
            featured: false,
            level: { id: "Pijakan Awal", en: "Clean Launch" },
            normalPrice: "Rp 1.350.000",
            promoPrice: "Rp 899.000",
            savings: { id: "Hemat 33%", en: "Save 33%" },
            estimate: { id: "5-7 hari kerja", en: "5-7 business days" },
            features: {
              id: [
                "Halaman profil ringkas 1-3 bagian utama (Profil, Layanan, Kontak)",
                "Tampilan ringan & cepat dibuka di HP maupun komputer",
                "Tombol konsultasi WhatsApp otomatis",
                "Mudah dicari di Google & tampilan rapi saat link dikirim ke WA"
              ],
              en: [
                "Clean 1-3 section business profile (About, Services, Contact)",
                "Fast mobile-first & desktop responsive layout",
                "Direct WhatsApp inquiry button",
                "Easy to find on Google & clean WhatsApp link preview"
              ]
            },
            benefits: {
              id: [
                "Link resmi rapi untuk bio IG, Google Maps, dan proposal WA",
                "Langsung tayang cepat tanpa proses panjang"
              ],
              en: [
                "Credible official link for IG bio, Google Maps & WA quotes",
                "Fast launch without lengthy production cycles"
              ]
            },
            limitations: {
              id: [
                "Belum termasuk panel admin edit konten mandiri & galeri multi-halaman",
                "Perubahan foto/teks di luar 3× revisi dikenakan tarif revisi tambahan"
              ],
              en: [
                "Excludes self-service CMS panel & multi-page portfolio filters",
                "Edits beyond 3× free revisions follow additional revision rates"
              ]
            }
          },
          {
            id: "summit",
            name: "Summit",
            featured: true,
            level: { id: "Operasional Utuh", en: "Complete Presence" },
            normalPrice: "Rp 2.750.000",
            promoPrice: "Rp 1.890.000",
            savings: { id: "Hemat 31%", en: "Save 31%" },
            estimate: { id: "1-2 minggu", en: "1-2 weeks" },
            features: {
              id: [
                "Website multi-halaman (Beranda, Layanan, Portofolio, Tentang, Kontak)",
                "Galeri karya/katalog dengan filter kategori rapi",
                "Formulir leads terstruktur langsung ke WhatsApp & email",
                "Optimasi pencarian Google lokal & tampilan rapi saat link dikirim ke WA",
                "Integrasi Google Maps & statistik pengunjung"
              ],
              en: [
                "Multi-page site (Home, Services, Portfolio, About, Contact)",
                "Filterable project gallery & service list",
                "Structured inquiry form routed to WhatsApp & email",
                "Local Google Search setup & clean link preview on WhatsApp",
                "Google Maps & visitor analytics setup"
              ]
            },
            benefits: {
              id: [
                "Menyaring calon klien serius sebelum masuk ke chat WhatsApp",
                "Lebih mudah ditemukan di pencarian Google area lokal"
              ],
              en: [
                "Pre-qualifies serious clients before they message WhatsApp",
                "Stronger local Google Search visibility from day one"
              ]
            },
            limitations: {
              id: [
                "Belum termasuk fitur 2 bahasa (ID/EN) dan kalkulator estimasi interaktif",
                "Perpanjangan domain & hosting tahun ke-2 mengikuti tarif resmi penyedia"
              ],
              en: [
                "Excludes bilingual ID/EN toggle and interactive price calculator",
                "Year 2+ domain & hosting renewals follow official registrar rates"
              ]
            }
          },
          {
            id: "zenith",
            name: "Zenith",
            featured: false,
            level: { id: "Lengkap + Edit Konten Sendiri", en: "Full Site + Self-Edit Panel" },
            normalPrice: "Rp 5.200.000",
            promoPrice: "Rp 3.650.000",
            savings: { id: "Hemat 30%", en: "Save 30%" },
            estimate: { id: "2-3 minggu", en: "2-3 weeks" },
            features: {
              id: [
                "Semua fitur Summit + Panel Admin untuk ganti foto, teks & portofolio sendiri",
                "Dukungan 2 bahasa (Indonesia & Inggris) penuh",
                "Kalkulator estimasi biaya / form survei interaktif custom",
                "Animasi transisi halus & website cepat dibuka di HP (skor kecepatan 95+)",
                "Revisi sampai klien setuju & pendampingan prioritas"
              ],
              en: [
                "Everything in Summit + Admin Panel to edit photos, text & projects",
                "Full bilingual support (Indonesian & English)",
                "Custom interactive quote estimator / booking form",
                "Smooth page transitions & fast mobile load (95+ speed score)",
                "Revisions until sign-off & priority care"
              ]
            },
            benefits: {
              id: [
                "Tim internal bisa update portofolio & promo kapan saja tanpa coding",
                "Siap dipakai untuk presentasi tender dan penawaran ke klien korporat"
              ],
              en: [
                "Your team updates projects and promos anytime without touching code",
                "Ready for corporate proposals and tender submissions"
              ]
            },
            limitations: {
              id: [
                "Butuh waktu pemetaan konten & aset foto lebih detail di awal",
                "Kurang efisien jika usaha hanya butuh 1 halaman profil singkat"
              ],
              en: [
                "Requires deeper upfront content & photo prep",
                "Overkill if your business only needs a quick one-page profile"
              ]
            }
          }
        ]
      },
      {
        id: "booking",
        tabLabel: { id: "Sistem Booking", en: "Booking System" },
        demoName: "Soraia Villa & Suites",
        demoUrl: "demos/selaras-booking/index.html",
        summary: {
          id: "Sistem reservasi kamar, villa, hotel, penginapan, klinik, maupun jasa booking lengkap dengan foto & fasilitas tiap unit.",
          en: "Online reservation system for villas, boutique hotels, clinics, and service bookings with photos and included amenities."
        },
        tiers: [
          {
            id: "ridge",
            name: "Ridge",
            featured: false,
            level: { id: "Reservasi Cepat", en: "Quick Booking" },
            normalPrice: "Rp 2.650.000",
            promoPrice: "Rp 1.850.000",
            savings: { id: "Hemat 30%", en: "Save 30%" },
            estimate: { id: "1-2 minggu", en: "1-2 weeks" },
            features: {
              id: [
                "Daftar layanan lengkap dengan durasi & estimasi harga",
                "Form pilih tanggal, jam, & catatan pelanggan",
                "Data reservasi langsung tersusun rapi ke WhatsApp resepsionis",
                "Halaman profil usaha, jam buka, & peta lokasi"
              ],
              en: [
                "Service menu with durations & transparent pricing",
                "Date, time & customer notes picker",
                "Formatted booking request routed directly to receptionist WA",
                "Business profile, hours & map location"
              ]
            },
            benefits: {
              id: [
                "Pelanggan langsung kirim format booking lengkap tanpa bolak-balik tanya",
                "Mengurangi waktu admin membalas chat reservasi dasar"
              ],
              en: [
                "Clients submit complete booking details in one tap",
                "Cuts front-desk back-and-forth chat time"
              ]
            },
            limitations: {
              id: [
                "Slot jam belum terkunci otomatis (admin tetap cek jadwal manual)",
                "Belum ada pembayaran DP QRIS masuk ke dashboard"
              ],
              en: [
                "Time slots do not auto-lock yet (manual schedule check required)",
                "No built-in QRIS deposit tracking inside an admin panel"
              ]
            }
          },
          {
            id: "summit",
            name: "Summit",
            featured: true,
            level: { id: "Anti-Bentrok + Antrean", en: "Conflict-Free Queue" },
            normalPrice: "Rp 4.700.000",
            promoPrice: "Rp 3.290.000",
            savings: { id: "Hemat 30%", en: "Save 30%" },
            estimate: { id: "2-3 minggu", en: "2-3 weeks" },
            features: {
              id: [
                "Semua fitur Ridge + Kalender slot anti-bentrok realtime",
                "Pilihan terapis / dokter / kapster / ruangan spesifik",
                "Pembayaran DP via QRIS langsung masuk Dashboard Admin (Tunai ke WA)",
                "Panel antrean live (Menunggu, Dilayani, Selesai) & blokir jam libur",
                "Rekap kunjungan & pendapatan harian otomatis"
              ],
              en: [
                "Everything in Ridge + Real-time conflict-free slot locking",
                "Choose specific staff, therapist, stylist, or room",
                "QRIS deposit flows straight to Admin Dashboard (Cash to WA)",
                "Live queue board (Waiting, In-Service, Done) + holiday blocking",
                "Automated daily visit & revenue summary"
              ]
            },
            benefits: {
              id: [
                "Menghilangkan jadwal ganda dan mengurangi pelanggan batal mendadak",
                "Tampilan kalender harian membuat kerja tim resepsionis jauh lebih tenang"
              ],
              en: [
                "Eliminates double-bookings and reduces last-minute no-shows via deposits",
                "Clean daily schedule board keeps front-desk staff stress-free"
              ]
            },
            limitations: {
              id: [
                "Belum termasuk pengingat otomatis WA (blast/reminder) H-1",
                "Dirancang untuk 1 lokasi/cabang utama"
              ],
              en: [
                "Excludes automated H-1 WhatsApp reminder blasts",
                "Scoped for 1 primary clinic/salon location"
              ]
            }
          },
          {
            id: "zenith",
            name: "Zenith",
            featured: false,
            level: { id: "Klinik & Multi-Cabang", en: "Clinic & Multi-Branch" },
            normalPrice: "Rp 8.700.000",
            promoPrice: "Rp 6.150.000",
            savings: { id: "Hemat 29%", en: "Save 29%" },
            estimate: { id: "4-5 minggu", en: "4-5 weeks" },
            features: {
              id: [
                "Semua fitur Summit + Pengingat jadwal otomatis via WhatsApp/Email",
                "Portal riwayat kunjungan pelanggan & paket membership/sesi",
                "Fitur reschedule mandiri sesuai aturan batas waktu",
                "Laporan performa tiap staf, jam tersibuk & multi-cabang",
                "Revisi sampai klien setuju & pendampingan prioritas"
              ],
              en: [
                "Everything in Summit + Automated WhatsApp/Email reminders",
                "Client visit history portal & multi-session packages",
                "Self-service rescheduling with configurable cutoff rules",
                "Staff utilization analytics, peak-hour reports & multi-branch",
                "Revisions until sign-off & priority care"
              ]
            },
            benefits: {
              id: [
                "Pelanggan lama lebih sering datang kembali berkat pengingat & riwayat rapi",
                "Pemilik mudah menilai jam ramai dan performa masing-masing staf"
              ],
              en: [
                "Higher repeat visits through automated reminders & history",
                "Clear analytics on peak demand and individual staff output"
              ]
            },
            limitations: {
              id: [
                "Layanan kirim WA otomatis pihak ketiga memerlukan biaya langganan gateway terpisah",
                "Membutuhkan pemetaan aturan jadwal staf yang rinci di awal"
              ],
              en: [
                "Automated WhatsApp gateway requires a separate provider plan",
                "Needs detailed upfront mapping of staff shifts & cutoff policies"
              ]
            }
          }
        ]
      },
      {
        id: "katering-proposal",
        tabLabel: { id: "Katering / Pre-Order (PO)", en: "Catering & Pre-Order" },
        demoName: "Dapur Nusa Catering",
        demoUrl: "demos/dapur-nusa-catering/index.html",
        summary: {
          id: "Sistem katalog paket & Pre-Order (PO) untuk katering, bakery, hampers, florist, dan katering diet, lengkap dengan hitung harga otomatis dan proposal PDF.",
          en: "Interactive package builder with live guest-count pricing and instant downloadable PDF proposals."
        },
        tiers: [
          {
            id: "ridge",
            name: "Ridge",
            featured: false,
            level: { id: "Kalkulator Paket", en: "Quote Builder" },
            normalPrice: "Rp 2.650.000",
            promoPrice: "Rp 1.850.000",
            savings: { id: "Hemat 30%", en: "Save 30%" },
            estimate: { id: "1-2 minggu", en: "1-2 weeks" },
            features: {
              id: [
                "Katalog paket katering / event lengkap dengan foto menu",
                "Kalkulator estimasi harga otomatis berdasarkan jumlah porsi",
                "Pilihan tanggal acara & ringkasan order langsung ke WhatsApp",
                "Desain rapi mudah dibuka oleh panitia acara/kantor di HP"
              ],
              en: [
                "Visual catering/event menu packages with real food photos",
                "Automatic total estimator based on portion/guest count",
                "Event date picker & formatted quote sent to WhatsApp",
                "Mobile-ready layout for corporate & event committees"
              ]
            },
            benefits: {
              id: [
                "Calon klien bisa simulasi budget sendiri sebelum menghubungi admin",
                "Menghemat waktu admin menghitung ulang penawaran berulang kali"
              ],
              en: [
                "Clients self-calculate event budgets before messaging",
                "Saves hours of repetitive manual quote math"
              ]
            },
            limitations: {
              id: [
                "Belum ada fitur unduh Proposal Penawaran PDF bermerek otomatis",
                "Belum ada Dashboard Admin untuk pantau DP & jadwal masak"
              ],
              en: [
                "No branded auto-generated PDF proposal download yet",
                "No Admin Dashboard for deposit & kitchen-date tracking"
              ]
            }
          },
          {
            id: "summit",
            name: "Summit",
            featured: true,
            level: { id: "Proposal PDF + Diskon Grosir", en: "PDF Quote + Volume Tiers" },
            normalPrice: "Rp 4.700.000",
            promoPrice: "Rp 3.290.000",
            savings: { id: "Hemat 30%", en: "Save 30%" },
            estimate: { id: "2-3 minggu", en: "2-3 weeks" },
            features: {
              id: [
                "Semua fitur Ridge + Generator Proposal Penawaran PDF bermerek 1 klik",
                "Diskon grosir otomatis (misal 100+ porsi hemat 5%, 250+ hemat 10%)",
                "Pembayaran DP via QRIS masuk Dashboard Admin realtime (Tunai ke WA)",
                "Panel Admin kelola menu, harga porsi, & kalender jadwal acara",
                "Cocok untuk pengajuan ke HRD kantor, kampus, maupun wedding"
              ],
              en: [
                "Everything in Ridge + 1-click branded PDF Proposal generator",
                "Automatic volume tier discounts (100+ / 250+ portions)",
                "QRIS deposit flows to live Admin Dashboard (Cash to WA)",
                "Admin panel for menus, per-portion pricing & event dates",
                "Tailored for corporate HR, campus & wedding approvals"
              ]
            },
            benefits: {
              id: [
                "Panitia kantor/acara langsung punya file PDF rapi untuk diajukan ke atasan",
                "Menutup deal katering besar jauh lebih cepat dibanding kirim teks WA biasa"
              ],
              en: [
                "Event organizers get an instant formal PDF for boss approval",
                "Closes larger catering deals far faster than plain text chats"
              ]
            },
            limitations: {
              id: [
                "Belum mencakup pembagian tugas dapur (kitchen sheet) & surat jalan kurir",
                "Pembayaran pelunasan akhir tetap dicatat manual oleh admin"
              ],
              en: [
                "Excludes automated kitchen prep sheets & delivery manifests",
                "Final balance settlements are updated manually by admin"
              ]
            }
          },
          {
            id: "zenith",
            name: "Zenith",
            featured: false,
            level: { id: "Katering & EO Skala Besar", en: "Full Catering Ops" },
            normalPrice: "Rp 8.600.000",
            promoPrice: "Rp 6.050.000",
            savings: { id: "Hemat 30%", en: "Save 30%" },
            estimate: { id: "4-5 minggu", en: "4-5 weeks" },
            features: {
              id: [
                "Semua fitur Summit + Kustomisasi susun menu bebas (custom prasmanan/box)",
                "Invoice resmi + kwitansi DP/pelunasan otomatis & payment gateway",
                "Kalender kapasitas harian dapur (auto-tutup tanggal jika kuota penuh)",
                "Rekap belanja bahan, jadwal pengiriman & laporan margin per acara",
                "Revisi sampai klien setuju & pendampingan operasional penuh"
              ],
              en: [
                "Everything in Summit + Build-your-own custom buffet/box menus",
                "Automated invoices, deposit/balance receipts & payment gateway",
                "Daily kitchen capacity calendar (auto-closes full dates)",
                "Prep sheets, delivery schedules & per-event margin analytics",
                "Revisions until sign-off & full operational care"
              ]
            },
            benefits: {
              id: [
                "Mencegah overbooking di musim ramai & menjaga profit setiap event",
                "Seluruh dokumen penawaran, invoice, hingga jadwal dapur satu pintu"
              ],
              en: [
                "Prevents peak-season overbooking and protects event margins",
                "Unifies quotes, invoices, and kitchen schedules in one hub"
              ]
            },
            limitations: {
              id: [
                "Butuh penyusunan daftar komponen menu & kapasitas dapur detail di awal",
                "Estimasi pengerjaan 4-5 minggu agar kalkulasi & PDF teruji penuh"
              ],
              en: [
                "Requires detailed upfront menu components & kitchen limits",
                "4-5 week build timeline to test all pricing & PDF edge cases"
              ]
            }
          }
        ]
      },
      {
        id: "live-tracking",
        tabLabel: { id: "Sistem Live Tracker", en: "Live Tracker System" },
        demoName: "Kora Fix Lab",
        demoUrl: "demos/garasi-raka-tracking/index.html",
        summary: {
          id: "Sistem order mandiri, persetujuan biaya tambahan, pembayaran QRIS/Tunai, dan cek status nota untuk servis HP/laptop, cuci sepatu, maupun laundry.",
          en: "Self-order, extra-cost approval, QRIS/Cash payment, and live status tracking for phone/laptop repair, shoe care, and laundry shops."
        },
        tiers: [
          {
            id: "ridge",
            name: "Ridge",
            featured: false,
            level: { id: "Cek Nota Mandiri", en: "Ticket Lookup" },
            normalPrice: "Rp 2.500.000",
            promoPrice: "Rp 1.750.000",
            savings: { id: "Hemat 30%", en: "Save 30%" },
            estimate: { id: "1-2 minggu", en: "1-2 weeks" },
            features: {
              id: [
                "Halaman cek status menggunakan kode nota atau nomor WA",
                "Progress bar tahapan pengerjaan (Diterima → Dikerjakan → Siap Ambil)",
                "Panel admin sederhana untuk input & update status nota",
                "Tombol hubungi teknisi/admin via WhatsApp"
              ],
              en: [
                "Public status lookup via ticket code or plate number",
                "Visual stage tracker (Received → In Progress → Ready)",
                "Simple admin screen to create & update ticket stages",
                "Direct WhatsApp contact button per ticket"
              ]
            },
            benefits: {
              id: [
                "Mengurangi puluhan chat 'udah jadi belum?' dari pelanggan setiap hari",
                "Pelanggan bisa memantau progres pengerjaan secara terbuka"
              ],
              en: [
                "Cuts repetitive 'is it ready yet?' messages every single day",
                "Customers see open repair or production progress anytime"
              ]
            },
            limitations: {
              id: [
                "Belum ada upload foto bukti pengerjaan & rincian biaya tambahan (sparepart)",
                "Pelanggan perlu mengecek link sendiri (belum auto-notif)"
              ],
              en: [
                "No progress photo uploads or itemized extra-part billing yet",
                "Customers check status manually via link (no auto alerts)"
              ]
            }
          },
          {
            id: "summit",
            name: "Summit",
            featured: true,
            level: { id: "Nota QR + Foto Progres", en: "QR Ticket + Photos" },
            normalPrice: "Rp 4.400.000",
            promoPrice: "Rp 3.090.000",
            savings: { id: "Hemat 30%", en: "Save 30%" },
            estimate: { id: "2-3 minggu", en: "2-3 weeks" },
            features: {
              id: [
                "Semua fitur Ridge + Upload foto kondisi awal & progres pengerjaan",
                "Rincian estimasi biaya jasa/sparepart + persetujuan pelanggan",
                "Cetak nota QR Code (pelanggan tinggal scan untuk cek progres)",
                "Pembayaran QRIS tercatat di Dashboard Admin + rekap pendapatan",
                "Tombol kirim link update ke WhatsApp pelanggan dalam 1 klik"
              ],
              en: [
                "Everything in Ridge + Before/during progress photo uploads",
                "Itemized parts/labor estimate + customer approval step",
                "Printable QR ticket so customers scan to track progress",
                "QRIS payment logging inside Admin Dashboard + revenue log",
                "One-click WhatsApp status-link sender for staff"
              ]
            },
            benefits: {
              id: [
                "Menghindari salah paham soal biaya tambahan & kondisi barang saat masuk",
                "Mempercepat pengambilan barang jadi sehingga gudang tidak menumpuk"
              ],
              en: [
                "Prevents disputes over extra parts or pre-existing damage",
                "Speeds up customer pickups so finished items don't pile up"
              ]
            },
            limitations: {
              id: [
                "Kirim update WA dilakukan 1 klik oleh admin (belum otomatis penuh oleh bot)",
                "Belum mencakup manajemen stok gudang sparepart otomatis"
              ],
              en: [
                "WA updates are 1-click staff-triggered (not fully automated bot)",
                "Does not include automated spare-part warehouse stock"
              ]
            }
          },
          {
            id: "zenith",
            name: "Zenith",
            featured: false,
            level: { id: "Workshop & Produksi Penuh", en: "Full Workshop Ops" },
            normalPrice: "Rp 8.200.000",
            promoPrice: "Rp 5.750.000",
            savings: { id: "Hemat 30%", en: "Save 30%" },
            estimate: { id: "4-5 minggu", en: "4-5 weeks" },
            features: {
              id: [
                "Semua fitur Summit + Multi-teknisi & penugasan kerja (job assignment)",
                "Sinkronisasi stok sparepart/bahan baku otomatis saat dipakai",
                "Notifikasi otomatis ke WA pelanggan tiap status berubah",
                "Riwayat servis per pelanggan/perangkat + klaim garansi digital",
                "Laporan kinerja teknisi, waktu pengerjaan & unduh laporan Excel/PDF"
              ],
              en: [
                "Everything in Summit + Multi-technician job assignments",
                "Auto spare-part/material stock deduction per ticket",
                "Automated WhatsApp alerts on every stage change",
                "Customer/device service history + digital warranty log",
                "Technician turnaround reports & Excel/PDF exports"
              ]
            },
            benefits: {
              id: [
                "Operasional tempat servis & konveksi skala besar terpantau end-to-end tanpa kertas",
                "Meningkatkan retensi lewat riwayat garansi & servis berkala"
              ],
              en: [
                "End-to-end paperless control for high-volume workshops",
                "Boosts retention with digital warranty & service records"
              ]
            },
            limitations: {
              id: [
                "Membutuhkan langganan gateway WA pihak ketiga untuk notifikasi otomatis",
                "Estimasi pengerjaan 4-5 minggu termasuk pelatihan teknisi & admin"
              ],
              en: [
                "Automated WhatsApp alerts require a third-party WA gateway",
                "4-5 week build window including technician & admin training"
              ]
            }
          }
        ]
      },
      {
        id: "toko-online",
        tabLabel: { id: "E-Commerce", en: "E-Commerce" },
        demoName: "Nuvra Goods",
        demoUrl: "demos/karsa-goods/index.html",
        summary: {
          id: "Etalase e-commerce atas nama brand sendiri agar pembeli dari IG/TikTok checkout langsung tanpa potongan marketplace.",
          en: "Your own branded online storefront turning IG/TikTok followers into direct buyers without marketplace fees."
        },
        tiers: [
          {
            id: "ridge",
            name: "Ridge",
            featured: false,
            level: { id: "Katalog ke WA", en: "Catalog to WA" },
            normalPrice: "Rp 2.750.000",
            promoPrice: "Rp 1.890.000",
            savings: { id: "Hemat 31%", en: "Save 31%" },
            estimate: { id: "1-2 minggu", en: "1-2 weeks" },
            features: {
              id: [
                "Etalase produk bersih dengan foto & filter kategori",
                "Pilihan varian (ukuran, warna, paket) & keranjang belanja",
                "Checkout otomatis merangkum pesanan ke chat WhatsApp admin",
                "Tampilan ringan cepat dibuka dari link bio IG/TikTok"
              ],
              en: [
                "Clean product catalog with category filtering",
                "Variant picker (size, color, bundles) & shopping cart",
                "Checkout compiles clean order summary straight to WhatsApp",
                "Ultra-lightweight inside IG/TikTok in-app browsers"
              ]
            },
            benefits: {
              id: [
                "Pelanggan tidak perlu tanya harga & varian berulang kali di chat",
                "Bebas biaya admin marketplace untuk setiap transaksi"
              ],
              en: [
                "Stops repetitive price & variant DMs from buyers",
                "Keep 100% margin without marketplace commissions"
              ]
            },
            limitations: {
              id: [
                "Belum ada Dashboard Admin untuk pantau pesanan QRIS & stok otomatis",
                "Perhitungan ongkir masih dikonfirmasi manual lewat WA"
              ],
              en: [
                "No real-time Admin Dashboard or automated stock updates yet",
                "Shipping fees are confirmed manually over WhatsApp"
              ]
            }
          },
          {
            id: "summit",
            name: "Summit",
            featured: true,
            level: { id: "Toko + Dashboard Admin", en: "Store + Admin Hub" },
            normalPrice: "Rp 5.200.000",
            promoPrice: "Rp 3.590.000",
            savings: { id: "Hemat 31%", en: "Save 31%" },
            estimate: { id: "2-4 minggu", en: "2-4 weeks" },
            features: {
              id: [
                "Semua fitur Ridge + Panel Admin tambah/edit produk, harga & stok mandiri",
                "Pembayaran QRIS langsung masuk Dashboard Admin realtime (Tunai tetap ke WA)",
                "Stok berkurang otomatis & kode voucher/diskon promo",
                "Status pesanan (Diproses, Dikirim, Selesai) + riwayat omzet",
                "Halaman produk mudah dicari di Google & siap sambung iklan IG/TikTok"
              ],
              en: [
                "Everything in Ridge + Admin panel to manage products, pricing & stock",
                "QRIS orders flow straight to live Admin Dashboard (Cash routes to WA)",
                "Auto stock updates & promo voucher codes",
                "Order status tracking (Processing, Shipped, Done) + sales log",
                "Google-friendly product pages & ready for IG/TikTok ads"
              ]
            },
            benefits: {
              id: [
                "Orderan masuk 24 jam tercatat rapi tanpa tenggelam di chat WA",
                "Mudah dijalankan bersama iklan IG/TikTok karena data produk lengkap"
              ],
              en: [
                "Captures 24/7 orders cleanly without losing track in DMs",
                "Ad-ready landing experience for IG/TikTok campaigns"
              ]
            },
            limitations: {
              id: [
                "Bukti bayar QRIS dicek di dashboard (belum cek mutasi bank otomatis)",
                "Belum termasuk akun login member & hitung ongkir otomatis ekspedisi"
              ],
              en: [
                "QRIS payments verified inside dashboard (no automatic bank verification yet)",
                "Excludes customer accounts & automated courier shipping rates"
              ]
            }
          },
          {
            id: "zenith",
            name: "Zenith",
            featured: false,
            level: { id: "Full E-Commerce Otomatis", en: "Full Automated Store" },
            normalPrice: "Rp 9.600.000",
            promoPrice: "Rp 6.750.000",
            savings: { id: "Hemat 30%", en: "Save 30%" },
            estimate: { id: "4-6 minggu", en: "4-6 weeks" },
            features: {
              id: [
                "Semua fitur Summit + Pembayaran otomatis VA, QRIS & E-Wallet (Midtrans/Xendit)",
                "Hitung ongkir otomatis multi-ekspedisi (JNE, J&T, SiCepat, dll)",
                "Akun pelanggan (riwayat belanja, alamat tersimpan, poin/member)",
                "Notifikasi status pesanan otomatis & laporan penjualan export Excel",
                "Revisi sampai klien setuju & optimasi performa penuh"
              ],
              en: [
                "Everything in Summit + Payment Gateway (Midtrans/Xendit auto-verify)",
                "Automated shipping rates (JNE, J&T, SiCepat & more)",
                "Customer accounts (order history, saved addresses, loyalty)",
                "Automated order status alerts & Excel sales reports",
                "Revisions until sign-off & full performance tuning"
              ]
            },
            benefits: {
              id: [
                "Transaksi berjalan otomatis dari bayar sampai konfirmasi tanpa cek manual admin",
                "Akun member dan riwayat belanja memudahkan pelanggan order ulang"
              ],
              en: [
                "Automated checkout from payment confirmation to order status",
                "Customer accounts and order history make repeat buying easier"
              ]
            },
            limitations: {
              id: [
                "Biaya transaksi payment gateway (~0,7% sampai Rp 4rb) mengikuti tarif penyedia resmi",
                "Butuh legalitas/verifikasi rekening usaha untuk aktivasi payment gateway"
              ],
              en: [
                "Third-party gateway transaction fees apply per payment provider",
                "Requires business bank/ID verification to activate live gateway"
              ]
            }
          }
        ]
      },
      {
        id: "pos-kasir",
        tabLabel: { id: "Sistem Kasir (POS)", en: "POS Cashier" },
        demoName: "Kedai Morva POS",
        demoUrl: "demos/kopi-sanna-pos/index.html",
        summary: {
          id: "Aplikasi kasir berbasis web untuk kedai kopi, restoran, bakery, dan toko ritel agar transaksi & stok tercatat otomatis.",
          en: "Lightweight web POS for coffee shops, bakeries, and retail stores to automate checkout, stock tracking, and daily sales."
        },
        tiers: [
          {
            id: "ridge",
            name: "Ridge",
            featured: false,
            level: { id: "Kasir Cepat", en: "Fast Cashier" },
            normalPrice: "Rp 3.100.000",
            promoPrice: "Rp 2.150.000",
            savings: { id: "Hemat 31%", en: "Save 31%" },
            estimate: { id: "1-2 minggu", en: "1-2 weeks" },
            features: {
              id: [
                "Layar kasir ringan di HP, tablet, & laptop",
                "Kategori menu/produk & pencarian cepat",
                "Hitung total + kembalian otomatis (Tunai & QRIS)",
                "Rekap riwayat transaksi & total omzet harian"
              ],
              en: [
                "Fast cashier screen on phones, tablets & laptops",
                "Product categories & instant search",
                "Automatic change calculation (Cash & QRIS)",
                "Daily sales summary & transaction log"
              ]
            },
            benefits: {
              id: [
                "Antrean kasir jauh lebih cepat tanpa salah hitung manual",
                "Omzet harian langsung ketahuan rapi di akhir shift"
              ],
              en: [
                "Faster checkout lines with zero manual math errors",
                "Instant daily revenue totals at closing time"
              ]
            },
            limitations: {
              id: [
                "Belum termasuk pengurangan stok otomatis & alert stok menipis",
                "Hanya 1 akun kasir/outlet dan belum ada laporan laba-rugi"
              ],
              en: [
                "No automatic stock deduction or low-stock alerts yet",
                "Single cashier account/outlet without profit-loss breakdown"
              ]
            }
          },
          {
            id: "summit",
            name: "Summit",
            featured: true,
            level: { id: "Kasir + Stok Realtime", en: "POS + Live Stock" },
            normalPrice: "Rp 5.300.000",
            promoPrice: "Rp 3.650.000",
            savings: { id: "Hemat 31%", en: "Save 31%" },
            estimate: { id: "2-3 minggu", en: "2-3 weeks" },
            features: {
              id: [
                "Semua fitur Ridge + Manajemen stok berkurang otomatis tiap transaksi",
                "Notifikasi visual stok menipis & menu habis",
                "Alur QRIS masuk Dashboard Admin realtime + Tunai siap konfirmasi",
                "Struk digital siap kirim WhatsApp / cetak thermal 58mm",
                "Dashboard pemilik (omzet, menu terlaris, diskon & pajak)"
              ],
              en: [
                "Everything in Ridge + Auto inventory deduction per sale",
                "Low-stock & sold-out alerts on cashier screen",
                "QRIS orders sync live to Owner Dashboard + Cash confirmation",
                "Digital WhatsApp receipt / 58mm thermal print support",
                "Owner analytics dashboard (top items, discounts, tax)"
              ]
            },
            benefits: {
              id: [
                "Mengurangi kebocoran stok & selisih kas harian",
                "Pemilik bisa pantau omzet dan sisa stok kapan saja langsung dari HP"
              ],
              en: [
                "Cuts stock leakage and daily register discrepancies",
                "Monitor live revenue and remaining stock anytime from your phone"
              ]
            },
            limitations: {
              id: [
                "Dirancang untuk 1 cabang aktif (belum sinkronisasi multi-cabang)",
                "Belum mencakup hitung modal bahan baku otomatis per porsi"
              ],
              en: [
                "Built for a single active outlet (no multi-branch sync yet)",
                "Does not include automated ingredient cost calculation per menu"
              ]
            }
          },
          {
            id: "zenith",
            name: "Zenith",
            featured: false,
            level: { id: "Multi-Shift & Skala Bisnis", en: "Multi-Shift & Scale" },
            normalPrice: "Rp 9.600.000",
            promoPrice: "Rp 6.750.000",
            savings: { id: "Hemat 30%", en: "Save 30%" },
            estimate: { id: "4-6 minggu", en: "4-6 weeks" },
            features: {
              id: [
                "Semua fitur Summit + Multi-kasir, manajemen shift & hak akses peran",
                "Tracking bahan baku / HPP & laporan laba-rugi bersih",
                "Export laporan otomatis ke Excel & PDF siap pembukuan",
                "Dukungan multi-cabang atau integrasi langsung ke Toko Online",
                "Revisi sampai klien setuju & pendampingan operasional penuh"
              ],
              en: [
                "Everything in Summit + Multi-cashier shifts & role permissions",
                "Raw material / COGS tracking & net profit-loss reporting",
                "One-click Excel & PDF financial exports",
                "Multi-branch support or live Online Store stock sync",
                "Revisions until sign-off & full operational care"
              ]
            },
            benefits: {
              id: [
                "Kontrol penuh keuangan, margin bersih, dan performa tiap shift/cabang",
                "Siap dipakai ekspansi cabang tanpa ganti aplikasi lagi"
              ],
              en: [
                "Full visibility into net margins and staff/branch performance",
                "Scale to new branches without migrating software later"
              ]
            },
            limitations: {
              id: [
                "Estimasi pengerjaan lebih panjang (4-6 minggu) karena fitur yang lengkap dan menyeluruh",
                "Membutuhkan koneksi internet stabil & sesi onboarding karyawan"
              ],
              en: [
                "Longer 4-6 week delivery due to multi-role architecture",
                "Requires stable shop internet & structured staff onboarding"
              ]
            }
          }
        ]
      }
    ],
    aiAddons: [
      {
        id: "horizon",
        name: "Horizon",
        featured: false,
        level: { id: "CS Otomatis 24 Jam", en: "24/7 Automated Q&A" },
        normalPrice: "+ Rp 600.000",
        promoPrice: "+ Rp 450.000",
        savings: { id: "Hemat 25%", en: "Save 25%" },
        features: {
          id: [
            "Widget chat AI 24 jam tertanam langsung di website Anda",
            "Dilatih dari info usaha, daftar harga, jam buka & FAQ Anda",
            "Otomatis mengarahkan ke WhatsApp admin jika butuh bantuan manusia"
          ],
          en: [
            "24/7 AI chat widget embedded inside your website",
            "Trained on your services, pricing, hours & FAQ",
            "Hands off directly to WhatsApp when human help is needed"
          ]
        },
        benefits: {
          id: [
            "Pengunjung tengah malam tetap langsung dilayani tanpa menunggu pagi",
            "Mengurangi pertanyaan berulang yang menghabiskan waktu admin"
          ],
          en: [
            "Late-night visitors get instant answers instead of bouncing",
            "Eliminates repetitive basic questions for your admin"
          ]
        },
        limitations: {
          id: [
            "Hanya menjawab informasi statis (belum bisa cek stok atau slot jadwal realtime)"
          ],
          en: [
            "Answers static business info only (cannot check live stock or slots)"
          ]
        }
      },
      {
        id: "orbit",
        name: "Orbit",
        featured: true,
        level: { id: "Asisten Penjualan AI", en: "AI Sales Assistant" },
        normalPrice: "+ Rp 1.500.000",
        promoPrice: "+ Rp 1.150.000",
        savings: { id: "Hemat 23%", en: "Save 23%" },
        features: {
          id: [
            "Semua fitur Horizon + Asisten Penjualan AI interaktif",
            "Bantu rekomendasikan produk/paket sesuai budget & kebutuhan pembeli",
            "Mengumpulkan detail pesanan lalu otomatis mengisi keranjang/form WA"
          ],
          en: [
            "Everything in Horizon + Interactive AI Sales Assistant",
            "Recommends matching products or packages based on buyer budget",
            "Captures order details and pre-fills the cart or WhatsApp summary"
          ]
        },
        benefits: {
          id: [
            "Mempercepat pelanggan yang bingung memilih varian/paket agar segera checkout",
            "Menaikkan nilai rata-rata order lewat rekomendasi paket yang tepat"
          ],
          en: [
            "Guides undecided shoppers straight to checkout faster",
            "Lifts average order size through tailored bundle suggestions"
          ]
        },
        limitations: {
          id: [
            "Data katalog/menu perlu diperbarui jika ada perubahan harga besar",
            "Memakai biaya pemakaian AI bulanan sesuai jumlah percakapan"
          ],
          en: [
            "Catalog context needs syncing after major price/menu changes",
            "Uses monthly AI usage billing based on chat volume"
          ]
        }
      },
      {
        id: "cosmos",
        name: "Cosmos",
        featured: false,
        level: { id: "AI Agent & Analitik Bisnis", en: "AI Agent & Insights" },
        normalPrice: "+ Rp 3.200.000",
        promoPrice: "+ Rp 2.400.000",
        savings: { id: "Hemat 25%", en: "Save 25%" },
        features: {
          id: [
            "Semua fitur Orbit + Terhubung langsung ke database stok/jadwal realtime",
            "Asisten pemilik di Dashboard Admin (tanya omzet, stok kritis, menu terlaris)",
            "Opsi integrasi auto-reply cerdas ke WhatsApp bisnis"
          ],
          en: [
            "Everything in Orbit + Live database connection for stock & slots",
            "Owner AI Copilot inside Admin Dashboard (ask sales, stock & trends)",
            "Optional smart WhatsApp Business auto-reply integration"
          ]
        },
        benefits: {
          id: [
            "Pemilik bisnis langsung dapat ringkasan performa tanpa bongkar tabel Excel",
            "Pelanggan bisa cek ketersediaan barang/slot langsung dari percakapan AI"
          ],
          en: [
            "Instant business insights without digging through spreadsheets",
            "Buyers verify live availability right inside the AI chat"
          ]
        },
        limitations: {
          id: [
            "Membutuhkan biaya server & API bulanan sesuai trafik dan waktu integrasi +1-2 minggu"
          ],
          en: [
            "Requires monthly server/API costs based on traffic plus 1-2 extra weeks"
          ]
        }
      }
    ]
  },

  teamMembers: [
    {
      name: "Vin Emerald Khalif",
      role: { id: "Tim Inti RootUp", en: "RootUp Core Team" },
      school: "SMK Telkom Purwokerto",
      photo: "assets/images/team/vin-emerald.webp?v=20261211",
      width: 480,
      height: 640
    },
    {
      name: "Rafif Arga Pratama",
      role: { id: "Tim Inti RootUp", en: "RootUp Core Team" },
      school: "SMK Telkom Purwokerto",
      photo: "assets/images/team/rafif-arga.webp?v=20261211",
      width: 480,
      height: 640
    },
    {
      name: "Muhammad Rafa Alraiza",
      role: { id: "Tim Inti RootUp", en: "RootUp Core Team" },
      school: "SMK Telkom Purwokerto",
      photo: "assets/images/team/muhammad-rafa.webp?v=20261211",
      width: 480,
      height: 640
    },
    {
      name: "Ikraam Alwahid Setyowibowo",
      role: { id: "Tim Inti RootUp", en: "RootUp Core Team" },
      school: "SMK Telkom Purwokerto",
      photo: "assets/images/team/ikraam-alwahid.webp?v=20261211",
      width: 480,
      height: 640
    },
    {
      name: "Alfien Satria Arya Putra",
      role: { id: "Tim Inti RootUp", en: "RootUp Core Team" },
      school: "SMK Telkom Purwokerto",
      photo: "assets/images/team/alfien-satria.webp?v=20261211",
      width: 480,
      height: 640
    }
  ],

  teamPhoto: {
    src: "assets/images/team-creathon.webp?v=2",
    width: 576,
    height: 720,
    badge: {
      id: "Tim Inti 5 Orang · CREATHON 2026 (Bank Indonesia)",
      en: "5-Person Core Team · CREATHON 2026 (Bank Indonesia)"
    },
    alt: {
      id: "Foto bersama 5 anggota tim RootUp di Festival Karya CREATHON CBP Rupiah 2026 Bank Indonesia saat meraih Juara Harapan 3",
      en: "Group photo of the 5-person RootUp team winning 3rd Runner-Up at Festival Karya CREATHON CBP Rupiah 2026 by Bank Indonesia"
    },
    captionTitle: {
      id: "Juara Harapan 3 · Festival Karya CREATHON CBP Rupiah 2026 (Bank Indonesia)",
      en: "3rd Runner-Up · Festival Karya CREATHON CBP Rupiah 2026 (Bank Indonesia)"
    },
    captionBody: {
      id: "Tim 5 orang yang aktif membangun aplikasi dan website praktis untuk membantu UMKM merapikan keuangan, operasional toko, hingga penjualan online.",
      en: "A hands-on 5-person team actively building practical web applications and business systems to help SMEs streamline finances, shop operations, and online sales."
    }
  },

  team: [
    {
      num: "01",
      name: { id: "Product Strategy & UI/UX", en: "Product Strategy & UI/UX" },
      role: { id: "Perancangan Alur & Tampilan", en: "Workflow & Interface Design" },
      bio: {
        id: "Memetakan kebutuhan bisnis pemilik UMKM dan merancang tampilan website serta kasir agar mudah dipakai di HP maupun komputer.",
        en: "Maps business owner workflows and designs clean web and cashier interfaces that feel intuitive on phones and desktops."
      },
      skills: ["Riset Alur Bisnis", "UI/UX Design", "Copywriting UMKM"]
    },
    {
      num: "02",
      name: { id: "Front-End & E-Commerce", en: "Front-End & E-Commerce" },
      role: { id: "Website & Toko Online", en: "Websites & Online Stores" },
      bio: {
        id: "Membangun tampilan company profile dan toko online yang cepat muat, responsif di ponsel, dan siap ditemukan di Google.",
        en: "Builds fast, mobile-first company profiles and online storefronts engineered for crisp responsiveness and search visibility."
      },
      skills: ["Web Development", "E-Commerce UI", "Mobile Performance"]
    },
    {
      num: "03",
      name: { id: "Sistem Kasir, Booking & Pengolahan Data", en: "Cashier, Booking & Data Systems" },
      role: { id: "Logika Sistem & Database", en: "System Logic & Data Security" },
      bio: {
        id: "Menangani logika sistem kasir (POS), pencatatan stok otomatis, booking anti-bentrok, laporan omzet harian, serta keamanan data.",
        en: "Engineers POS checkout logic, automated inventory tracking, conflict-free booking, daily sales reporting, and reliable data storage."
      },
      skills: ["POS & Stok", "Sistem Booking", "Database & API"]
    },
    {
      num: "04",
      name: { id: "Implementasi & Pendampingan", en: "Onboarding & Client Care" },
      role: { id: "Pelatihan & Support WA", en: "Training & WhatsApp Support" },
      bio: {
        id: "Mendampingi komunikasi proyek dari diskusi awal, uji coba di perangkat toko, pelatihan karyawan, hingga bantuan pasca-rilis.",
        en: "Guides client communication from initial discovery through device QA, staff onboarding training, and post-launch care."
      },
      skills: ["Konsultasi UMKM", "QA Testing", "Pelatihan & Support"]
    }
  ],

  projects: [
    {
      slug: "ruang-karya-interior",
      featured: false,
      previewType: "company-profile",
      name: "Teras Vora Interior",
      category: "company-profile",
      filterKeys: ["company-profile"],
      status: "demo",
      year: "2026",
      clientType: { id: "Jasa Interior, Furnitur & Usaha Jasa Lokal", en: "Interior Studio, Furniture & Local Services" },
      teamRole: { id: "Company Profile, Galeri Proyek & Booking WA", en: "Company Profile, Work Gallery & WhatsApp Booking" },
      techStack: ["Company Profile", "Galeri Proyek", "Google Maps", "Form Booking WA"],
      liveUrl: "demos/ruang-karya-interior/index.html",
      metrics: {
        performance: 99,
        accessibility: 96,
        bestPractices: 100,
        seo: 100,
        loadTime: "1.5s",
        cls: "0.04"
      },
      video: "assets/videos/demo-ruang-karya-interior.mp4",
      videoWebm: "assets/videos/demo-ruang-karya-interior.webm",
      poster: "assets/videos/poster-ruang-karya-interior.webp?v=20261213z",
      summary: {
        id: "Rancangan website company profile untuk bisnis jasa lokal agar portofolio pengerjaan, daftar layanan, dan jadwal survei/booking tampil meyakinkan dan langsung masuk ke WhatsApp.",
        en: "A company profile website example for local service businesses pairing a project gallery and clear steps with WhatsApp consultation booking."
      },
      contributionNote: {
        id: "Status: Demo Interaktif. Buka demo untuk mencoba filter galeri proyek, detail ruang, kalkulator estimasi biaya, dan jadwal survei ke WhatsApp.",
        en: "Status: Live Demo. Open the demo to test project filtering, spec modals, the cost estimator, and WhatsApp survey booking."
      },
      caseStudy: {
        overview: {
          id: "Teras Vora Interior adalah contoh website company profile bagi usaha jasa lokal (seperti interior, klinik, katering, atau kontraktor) untuk mengumpulkan foto hasil kerja di satu situs resmi yang rapi.",
          en: "Teras Vora Interior is a company profile example for local service businesses (interiors, clinics, catering, contractors) to organize finished projects in one official website."
        },
        background: {
          id: "Calon klien jasa sering ragu karena hanya melihat profil media sosial tanpa alamat jelas, tanpa rincian tahapan kerja, dan harus menunggu lama untuk sekadar tahu layanan apa saja yang tersedia.",
          en: "Prospective service buyers often hesitate when a business only has a social page without clear scope details, transparent steps, or an organized way to book a consultation."
        },
        challenges: {
          id: [
            "Admin menghabiskan banyak waktu menjawab pertanyaan dasar yang berulang di DM dan WA.",
            "Foto hasil pengerjaan bagus tidak dilengkapi informasi jenis ruang, estimasi durasi, dan cakupan jasa.",
            "Tidak ada alur booking jadwal survei atau konsultasi yang rapi."
          ],
          en: [
            "Admins lose hours repeating basic service explanations over DM and WhatsApp.",
            "Strong project photos lack scope context such as room size, timeline, and deliverables.",
            "No structured intake exists for booking site visits or initial consultations."
          ]
        },
        solutions: {
          id: "Website disusun fokus pada empat hal yang dicari calon klien: bukti hasil kerja lengkap dengan detail pengerjaan, daftar paket layanan, alur kerja transparan dari survei hingga serah terima, dan form booking yang langsung merangkum kebutuhan klien ke WhatsApp.",
          en: "The site centers on four buyer priorities: proof of completed work with real scope notes, clear service tiers, a transparent delivery sequence, and a booking form that formats inquiries directly into WhatsApp."
        },
        features: {
          id: [
            "Galeri hasil kerja terkurasi lengkap dengan kategori layanan dan detail ruang",
            "Penjelasan tahapan kerja yang menenangkan calon klien sebelum DP",
            "Blok lokasi Google Maps, jam operasional, dan kontak resmi usaha",
            "Form booking jadwal survei/konsultasi otomatis terhubung ke WhatsApp admin"
          ],
          en: [
            "Work gallery with service categories and project scope notes",
            "Clear step-by-step process section that builds pre-deposit confidence",
            "Google Maps location block, opening hours, and verified business channels",
            "Structured site-visit booking form routed directly to admin WhatsApp"
          ]
        },
        result: {
          id: "Membantu bisnis jasa tampil jauh lebih profesional saat dicari di Google sekaligus membuat pesan masuk dari calon klien jauh lebih jelas dan siap ditindaklanjuti.",
          en: "Positions local service firms credibly on Google while ensuring incoming client inquiries arrive structured and ready to quote."
        }
      }
    },
    {
      slug: "naya-clinic",
      featured: false,
      previewType: "company-profile",
      name: "Naya Aesthetic Clinic",
      category: "company-profile",
      categoryLabel: { id: "Company Profile · Klinik Kecantikan", en: "Company Profile · Beauty Clinic" },
      filterKeys: ["company-profile"],
      status: "demo",
      year: "2026",
      clientType: { id: "Klinik Kecantikan, Dermatologi & Aesthetic Studio", en: "Beauty Clinic, Dermatology & Aesthetic Studio" },
      teamRole: { id: "Company Profile Klinik, Menu Perawatan & Reservasi Dokter", en: "Clinic Company Profile, Treatment Menu & Doctor Reservation" },
      techStack: ["Pemilih Masalah Kulit", "Menu Harga Medis", "Reservasi QRIS / WA", "Panel Admin Klinik"],
      liveUrl: "demos/naya-clinic/index.html",
      metrics: {
        performance: 99,
        accessibility: 100,
        bestPractices: 100,
        seo: 100,
        loadTime: "1.4s",
        cls: "0.00"
      },
      poster: "assets/videos/poster-naya-clinic.webp?v=20261217a",
      summary: {
        id: "Contoh website company profile klinik kecantikan dengan pemilih masalah kulit interaktif, daftar harga perawatan medis transparan, profil tim dokter, drawer reservasi konsultasi QRIS/WA, dan Panel Klinik.",
        en: "A beauty and aesthetic clinic company profile demo with an interactive skin-concern matcher, transparent treatment menu, doctor credentials, QRIS/WhatsApp consultation drawer, and live Clinic CMS."
      },
      contributionNote: {
        id: "Status: Demo Interaktif. Filter keluhan kulit untuk melihat rekomendasi perawatan, coba reservasi konsultasi (QRIS masuk Panel Klinik, Tunai ke WA), lalu ubah harga perawatan langsung di tab Panel Klinik.",
        en: "Status: Live Demo. Filter by skin concern to explore treatments, test consultation booking (QRIS to Clinic Panel, Cash to WA), and edit treatment prices live inside Panel Klinik."
      },
      caseStudy: {
        overview: {
          id: "Naya Aesthetic Clinic adalah contoh company profile khusus klinik kecantikan dan dermatologi yang mengutamakan kesan bersih, tepercaya, dan memudahkan pasien mengecek perawatan sebelum datang.",
          en: "Naya Aesthetic Clinic is a tailored company profile for beauty and dermatology clinics combining calm clinical credibility with self-serve treatment discovery."
        },
        background: {
          id: "Calon pasien klinik kecantikan sering ragu datang atau bertanya berulang lewat DM karena daftar perawatan, kisaran harga, waktu pemulihan (downtime), dan jadwal dokter tidak tersedia terbuka.",
          en: "Prospective aesthetic clinic patients hesitate or send repetitive DMs when treatment prices, expected downtime, and doctor profiles are hard to find."
        },
        challenges: {
          id: [
            "Pasien bingung membedakan perawatan yang cocok untuk keluhan jerawat, flek, atau anti-aging.",
            "Admin klinik kewalahan membalas pertanyaan harga perawatan satu per satu di WhatsApp.",
            "Klinik kesulitan memperbarui tarif promo musiman tanpa menghubungi pembuat website."
          ],
          en: [
            "Patients struggle to match acne, pigmentation, or anti-aging concerns to the right treatment.",
            "Clinic admins spend hours answering repetitive treatment pricing questions on WhatsApp.",
            "Staff cannot update seasonal treatment rates without contacting a developer."
          ]
        },
        solutions: {
          id: "Kami merancang tampilan klinis bergaya editorial dengan filter keluhan kulit interaktif, daftar perawatan lengkap dengan durasi dan downtime, drawer reservasi konsultasi QRIS/WA, serta Panel Klinik untuk antrean dan edit harga mandiri.",
          en: "We built a calm clinical editorial layout with an interactive skin-concern matcher, transparent duration and downtime specs, a slide-over QRIS/WA reservation drawer, and a self-serve Clinic Panel."
        },
        features: {
          id: [
            "Filter keluhan kulit (Jerawat, Flek, Skin Booster, Anti-Aging) yang langsung menyaring daftar perawatan",
            "Profil dokter bersertifikasi lengkap dengan spesialisasi penanganan",
            "Drawer reservasi konsultasi 2 jalur: DP QRIS langsung masuk Panel Klinik atau bayar di klinik via WA",
            "Panel Klinik untuk ubah status antrean pasien, edit harga perawatan secara langsung, dan export CSV"
          ],
          en: [
            "Skin-concern filter (Acne, Pigmentation, Skin Booster, Anti-Aging) dynamically sorting treatments",
            "Certified doctor profiles highlighting clinical specialties",
            "Dual-path reservation drawer: instant QRIS deposit to Clinic Panel or pay-at-clinic via WhatsApp",
            "Clinic Panel to update patient queue status, edit treatment prices live, and export CSV schedules"
          ]
        },
        result: {
          id: "Meningkatkan kepercayaan calon pasien baru sejak klik pertama dari iklan Instagram/Google dan memangkas chat tanya harga berulang di admin.",
          en: "Builds instant clinical trust from Instagram or Google Ads clicks while cutting repetitive pricing chats."
        }
      }
    },
    {
      slug: "loka-wedding",
      featured: false,
      previewType: "company-profile",
      name: "Loka Wedding Organizer",
      category: "company-profile",
      categoryLabel: { id: "Company Profile · Wedding Organizer", en: "Company Profile · Wedding Organizer" },
      filterKeys: ["company-profile"],
      status: "demo",
      year: "2026",
      clientType: { id: "Wedding Organizer, Event Planner & Dekorasi Acara", en: "Wedding Organizer, Event Planner & Styling Studio" },
      teamRole: { id: "Company Profile WO, Lookbook Pernikahan & Planner Estimasi", en: "WO Company Profile, Editorial Lookbook & Investment Planner" },
      techStack: ["Lookbook Editorial", "Planner Tamu & Vendor", "Kunci Tanggal QRIS / WA", "Kanban Portal WO"],
      liveUrl: "demos/loka-wedding/index.html",
      metrics: {
        performance: 99,
        accessibility: 100,
        bestPractices: 100,
        seo: 100,
        loadTime: "1.4s",
        cls: "0.00"
      },
      poster: "assets/videos/poster-loka-wedding.webp?v=20261217a",
      summary: {
        id: "Contoh website company profile wedding organizer bergaya majalah editorial lengkap dengan galeri konsep pernikahan, kalkulator estimasi tamu & vendor, kunci tanggal via QRIS/WA, serta Kanban Portal WO.",
        en: "An editorial magazine-style wedding organizer company profile featuring a filterable wedding lookbook, interactive guest & vendor investment planner, QRIS/WA date locking, and a Kanban client pipeline."
      },
      contributionNote: {
        id: "Status: Demo Interaktif. Geser jumlah tamu dan pilih paket WO/vendor pada Planner untuk melihat estimasi otomatis, coba kunci tanggal via QRIS atau WA, lalu kelola progres pasangan di Kanban Portal WO.",
        en: "Status: Live Demo. Adjust guest counts and vendor add-ons in the interactive planner, lock a date via QRIS or WhatsApp, and advance couples across the Kanban Portal WO."
      },
      caseStudy: {
        overview: {
          id: "Loka Wedding Organizer dirancang sebagai etalase resmi wedding organizer yang memadukan galeri visual berkelas dengan kalkulator estimasi agar calon pengantin bisa menyusun gambaran acara sebelum rapat pertama.",
          en: "Loka Wedding Organizer pairs refined editorial wedding storytelling with an interactive scope planner so couples arrive informed before their first consultation."
        },
        background: {
          id: "Calon pengantin sering menghubungi banyak WO sekaligus hanya untuk menanyakan kisaran harga paket 300 atau 500 tamu, sementara tim WO kewalahan melacak status prospek di chat yang bertumpuk.",
          en: "Engaged couples message multiple planners just to gauge 300- or 500-guest pricing, while WO teams struggle to track prospect stages inside crowded chat threads."
        },
        challenges: {
          id: [
            "Portofolio foto pernikahan hanya tercecer di Instagram tanpa keterangan skala tamu dan konsep acara.",
            "Admin WO harus menghitung ulang kisaran paket WO Hari-H vs Full Planning berulang kali untuk setiap chat.",
            "Tidak ada papan progres sederhana untuk memantau pasangan mana yang baru survey venue atau sudah DP."
          ],
          en: [
            "Wedding portfolios sit scattered on Instagram without guest-count or concept context.",
            "Admins repeatedly calculate D-Day vs Full Planning estimates manually per inquiry.",
            "Teams lack a clean pipeline view to track couples from initial inquiry to venue survey and deposit."
          ]
        },
        solutions: {
          id: "Kami menyusun company profile bergaya masthead majalah: lookbook konsep (Intimate Garden, Akad Jawa, Ballroom), Wedding Planner interaktif dengan slider jumlah tamu dan pilihan vendor, tombol kunci tanggal QRIS/WA, serta Portal WO berbentuk Kanban 4 tahap.",
          en: "We crafted an editorial masthead site featuring a filterable lookbook, a guest-slider and vendor investment planner, QRIS/WA date reservation, and a 4-stage Kanban couple pipeline."
        },
        features: {
          id: [
            "Galeri lookbook pernikahan dengan filter konsep (Intimate Garden, Akad Jawa, Grand Ballroom, Styling)",
            "Kalkulator interaktif pilihan WO Hari-H / Full Planning, slider 50-1.000 tamu, dan add-on vendor",
            "Kirim draft rencana pernikahan otomatis ke WhatsApp atau kunci tanggal lewat DP QRIS",
            "Kanban Portal WO 4 tahap (Prospek Baru, Survey Venue, Deal & DP, Persiapan H-30) + export CSV"
          ],
          en: [
            "Filterable wedding lookbook across Intimate Garden, Javanese Akad, Grand Ballroom, and Styling",
            "Interactive D-Day / Full Planning calculator with 50-1,000 guest slider and vendor add-ons",
            "One-tap structured wedding draft to WhatsApp or instant QRIS booking fee lock",
            "4-column Kanban WO Portal (New Lead, Venue Survey, Deposit Paid, H-30 Prep) with CSV export"
          ]
        },
        result: {
          id: "Calon pengantin yang masuk ke WhatsApp sudah membawa tanggal, skala tamu, dan gambaran anggaran sehingga proses closing lebih cepat.",
          en: "Couples reach WhatsApp with clear dates, guest counts, and budget alignment, speeding up closing."
        }
      }
    },
    {
      slug: "selaras-booking",
      featured: false,
      previewType: "custom-system",
      name: "Soraia Villa & Suites",
      category: "custom-system",
      categoryLabel: { id: "Sistem Booking", en: "Booking System" },
      filterKeys: ["custom-system"],
      status: "demo",
      year: "2026",
      clientType: { id: "Villa, Hotel, Penginapan & Jasa Reservasi", en: "Villas, Boutique Hotels & Reservation Services" },
      teamRole: { id: "Sistem Reservasi Kamar & Villa dengan Foto, Fasilitas & Resepsionis Live", en: "Custom Villa & Hotel Booking System with Room Photos, Facilities & Front-Desk Panel" },
      techStack: ["Foto & Fasilitas Unit", "QRIS & Tunai WA", "Reschedule Mandiri", "Dashboard Resepsionis"],
      liveUrl: "demos/selaras-booking/index.html",
      metrics: {
        performance: 100,
        accessibility: 100,
        bestPractices: 100,
        seo: 100,
        loadTime: "1.5s",
        cls: "0.00"
      },
      poster: "assets/videos/poster-selaras-booking.webp?v=20261213z",
      summary: {
        id: "Contoh sistem reservasi villa, hotel, dan penginapan (Edisi Zenith) yang menampilkan foto asli serta fasilitas tiap unit, pilihan add-on, reschedule mandiri, pembayaran QRIS/Tunai WA, dan dashboard resepsionis.",
        en: "A Zenith-edition villa and boutique hotel reservation demo showcasing unit photos and included amenities, optional add-ons, self-service rescheduling, QRIS/Cash WhatsApp flows, and a front-desk dashboard."
      },
      contributionNote: {
        id: "Status: Demo Interaktif (Edisi Zenith). Pilih tipe villa atau kamar beserta fasilitasnya, coba pembayaran QRIS (langsung masuk Dashboard Admin) atau Tunai via WhatsApp, serta uji Reschedule Mandiri.",
        en: "Status: Live Demo (Zenith Edition). Pick a villa or suite with its amenities, test QRIS checkout straight to the Front-Desk Dashboard or Cash via WhatsApp, and try self-service rescheduling."
      },
      caseStudy: {
        overview: {
          id: "Soraia Villa & Suites menyatukan katalog kamar & villa berfoto lengkap, fasilitas per unit, portal reschedule tamu, dan dashboard resepsionis dalam satu sistem ringan.",
          en: "Soraia Villa & Suites unifies visual room and villa catalogs, included amenities, a guest rescheduling portal, and a live front-desk dashboard in one lightweight web app."
        },
        background: {
          id: "Banyak pengelola villa, homestay, dan hotel butik lokal masih menerima pesanan lewat chat WhatsApp manual sehingga harus berulang kali mengirim foto kamar, daftar fasilitas, dan mengecek ketersediaan tanggal satu per satu.",
          en: "Many local villas, guesthouses, and boutique hotels still take bookings manually over WhatsApp, repeatedly sending room photos, amenity lists, and checking room availability by hand."
        },
        challenges: {
          id: [
            "Calon tamu sering bolak-balik chat hanya untuk melihat foto kamar, kapasitas tamu, dan fasilitas yang didapat.",
            "Jadwal check-in dan sisa unit rawan bentrok saat akhir pekan karena dicatat manual.",
            "Resepsionis kesulitan memantau okupansi per tipe kamar dan status check-in tamu secara langsung."
          ],
          en: [
            "Prospective guests repeatedly message just to see room photos, capacity, and included facilities.",
            "Weekend check-in schedules and remaining units risk double-booking when tracked manually.",
            "Front-desk teams lack live visibility into occupancy by unit type and guest check-in states."
          ]
        },
        solutions: {
          id: "Kami merancang sistem reservasi lengkap Edisi Zenith: setiap pilihan villa/kamar menampilkan foto, luas ruangan, kapasitas tamu, dan daftar fasilitas jelas, terhubung ke pembayaran QRIS otomatis atau Tunai via WA, portal reschedule mandiri, dan dashboard resepsionis multi-cabang.",
          en: "We built a complete Zenith-edition booking system: each villa and suite displays clear photos, room specs, guest capacity, and included facilities, wired into instant QRIS or Cash WhatsApp checkout, a self-service reschedule portal, and a multi-branch front-desk dashboard."
        },
        features: {
          id: [
            "Kartu pilihan villa & kamar lengkap dengan foto, sisa unit realtime, kapasitas tamu, dan daftar fasilitas",
            "Kalkulator durasi inap, jam check-in, dan tambahan fasilitas (Floating Breakfast, Extra Bed, BBQ)",
            "Pembayaran QRIS (langsung kunci unit & masuk Dashboard Admin) atau Tunai (langsung buka WA Resepsionis)",
            "Portal Tamu untuk reschedule mandiri + Dashboard Resepsionis dengan status check-in, okupansi & export CSV"
          ],
          en: [
            "Service picker with clear duration, estimated fee, and staff selection",
            "Conflict-free time slot grid that locks automatically upon confirmation",
            "Instant queue ticket generation with WhatsApp confirmation handoff",
            "Receptionist dashboard with live status controls (Waiting / Serving / Done) and WhatsApp reminders"
          ]
        },
        result: {
          id: "Jadwal dan antrean harian jadi lebih tertib, mudah dipelajari staf baru, dan bisa disesuaikan dengan jenis layanan usaha Anda.",
          en: "Keeps daily schedules and queues organized in an interface new staff learn quickly."
        }
      }
    },
    {
      slug: "kovara-pilates",
      featured: false,
      previewType: "custom-system",
      name: "Kovara Pilates Studio",
      category: "booking",
      categoryLabel: { id: "Sistem Booking · Studio Pilates", en: "Booking System · Pilates Studio" },
      filterKeys: ["booking"],
      status: "demo",
      year: "2026",
      clientType: { id: "Studio Pilates, Yoga, Barre & Wellness Class", en: "Pilates Studios, Yoga, Barre & Wellness Classes" },
      teamRole: { id: "Booking Kelas 4 Langkah, Slot Alat Real-Time, Potong Paket 5x/10x & Dashboard Admin", en: "4-Step Class Booking, Real-Time Equipment Slots, 5x/10x Package Deduction & Studio Admin" },
      techStack: ["Slot Alat Real-Time", "Potong Paket 5x / 10x", "E-Ticket + Aturan H-12", "Absensi & Catatan Cedera"],
      liveUrl: "demos/kovara-pilates/index.html",
      metrics: {
        performance: 99,
        accessibility: 100,
        bestPractices: 100,
        seo: 100,
        loadTime: "1.3s",
        cls: "0.00"
      },
      poster: "assets/videos/poster-kovara-pilates.webp?v=20261219b",
      summary: {
        id: "Sistem booking studio pilates mobile-first untuk trafik IG: pilih Group Reformer/Semi-Private/Private, cek sisa alat real-time, bayar single visit (QRIS/Transfer) atau potong kuota paket 5x/10x, terbit e-ticket WA + aturan H-12 jam, dan Dashboard Admin.",
        en: "A mobile-first pilates booking demo built for IG traffic: pick Group Reformer/Semi-Private/Private, check real-time equipment availability, pay single visit or deduct 5x/10x packages, get WhatsApp e-ticket with H-12h rules, and manage schedules/attendance/quotas in Admin."
      },
      contributionNote: {
        id: "Status: Demo Interaktif. Uji alur 4 langkah pelanggan (pilih kelas → cek sisa alat mingguan → isi catatan cedera, pilih QRIS/potong paket 5x/10x & centang aturan H-12 jam → E-Ticket & simulasi WA), lalu cek sinkronisasinya di Dashboard Admin.",
        en: "Status: Live Demo. Test the 4-step member booking flow (class → live weekly equipment slots → injury notes, QRIS or 5x/10x package deduction & H-12h policy checkbox → E-Ticket & WA simulation), then verify live sync in Studio Admin."
      },
      caseStudy: {
        overview: {
          id: "Kovara Pilates Studio adalah rancangan sistem booking mobile-first untuk studio pilates, yoga, dan wellness berbasis alat terbatas (Reformer/Cadillac) agar calon peserta dari Instagram bisa langsung booking mandiri tanpa bolak-balik chat admin.",
          en: "Kovara Pilates Studio models a mobile-first class booking system for equipment-limited reformer pilates and wellness studios receiving bookings directly from Instagram."
        },
        background: {
          id: "Studio pilates sering kewalahan memantau sisa alat Reformer per jam, mencatat sisa kuota paket member (5x/10x sesi) secara manual di spreadsheet, dan menghadapi pembatalan mendadak (no-show) tanpa persetujuan aturan reschedule yang tegas.",
          en: "Pilates studios struggle tracking limited reformer equipment slots per hour, manually updating 5x/10x member session packs in spreadsheets, and handling last-minute no-shows."
        },
        challenges: {
          id: [
            "Calon peserta dari link bio Instagram butuh alur booking sangat cepat dan rapi di layar HP.",
            "Sisa alat Reformer sering bentrok jika admin masih mengecek jadwal manual lewat chat WhatsApp.",
            "Kuota paket 5x/10x member rawan salah hitung, dan instruktur perlu tahu catatan cedera peserta sebelum kelas dimulai."
          ],
          en: [
            "Instagram visitors need a fast, thumb-friendly mobile booking flow.",
            "Limited reformer machines get overbooked when slots are tracked manually via chat.",
            "5x/10x member session credits are error-prone in manual logs, and instructors need injury notes ahead of class."
          ]
        },
        solutions: {
          id: "Kami merancang alur 4 langkah mobile-first dengan palet netral-hangat: Pilih Kelas (Group Reformer, Semi-Private, Private), Kalender Mingguan & Sisa Alat real-time, Checkout dengan catatan cedera + pilihan Single Visit/Potong Paket 5x/10x + checkbox wajib aturan H-12 jam, serta E-Ticket + simulasi notifikasi WA yang tersinkron langsung ke 3 tab Dashboard Admin.",
          en: "We built a warm-neutral, mobile-first 4-step flow (Class → Weekly Live Equipment Slots → Checkout with injury notes, Single Visit or 5x/10x package deduction & mandatory H-12h cancellation checkbox → E-Ticket + WA simulation) synced live to a 3-tab Studio Admin Dashboard."
        },
        features: {
          id: [
            "Alur 4 langkah pelanggan: Pilih Kelas (Group Reformer, Semi-Private, Private), Kalender Mingguan & sisa slot alat real-time, Checkout (QRIS/Transfer atau potong kuota paket 5x/10x), dan E-Ticket + simulasi notifikasi WA",
            "Checkbox wajib aturan pembatalan & reschedule maks. H-12 jam sebelum bayar untuk mencegah no-show",
            "Dashboard Admin 3 fitur kunci: Jadwal & Kuota (atur jam, instruktur, batas maksimal alat), Absensi Harian (status bayar & sorotan catatan cedera), dan Sisa Paket Member yang otomatis berkurang saat member booking"
          ],
          en: [
            "4-step member booking: Class picker, live weekly equipment availability, checkout (QRIS/Transfer or auto-deduct 5x/10x package), and E-Ticket with WhatsApp notification preview",
            "Mandatory H-12h cancellation & reschedule policy checkbox prior to checkout to reduce no-shows",
            "3-tab Studio Admin: Schedule & Equipment Capacity editor, Daily Attendance with highlighted injury/physical notes, and automatic Member Session Package tracker"
          ]
        },
        result: {
          id: "Mempercepat konversi pengunjung dari Instagram ke booking terkonfirmasi, menghilangkan salah hitung kuota paket 5x/10x, serta membuat instruktur lebih siap menghadapi peserta dengan kondisi fisik khusus.",
          en: "Speeds up Instagram-to-booking conversion, eliminates 5x/10x package quota errors, and prepares instructors with clear physical/injury alerts before every class."
        }
      }
    },
    {
      slug: "ruang-lensa",
      featured: false,
      previewType: "custom-system",
      name: "Ruang Lensa Studio",
      category: "booking",
      categoryLabel: { id: "Sistem Booking · Foto Studio", en: "Booking System · Photo Studio" },
      filterKeys: ["booking"],
      status: "demo",
      year: "2026",
      clientType: { id: "Foto Studio, Self-Photo Studio & Creative Space", en: "Photo Studios, Self-Photo Rooms & Creative Spaces" },
      teamRole: { id: "Wizard Booking 4 Tahap: Ruangan, Fotografer, Slot Jam & Konfirmasi DP", en: "4-Step Studio Wizard: Room, Photographer, Time Slot & DP Confirmation" },
      techStack: ["Pilih Ruangan Studio", "Pilih Fotografer / Self-Photo", "Slot Jam Anti-Bentrok", "Konfirmasi DP + Panel Studio"],
      liveUrl: "demos/ruang-lensa/index.html",
      metrics: {
        performance: 99,
        accessibility: 100,
        bestPractices: 100,
        seo: 100,
        loadTime: "1.4s",
        cls: "0.00"
      },
      poster: "assets/videos/poster-ruang-lensa.webp?v=20261217b",
      summary: {
        id: "Contoh sistem booking foto studio & self-photo berbentuk wizard 4 tahap: pilih jenis ruangan berfoto, pilih fotografer/pengarah gaya, pilih slot jam kosong anti-bentrok, konfirmasi DP QRIS/WA, dan Panel Studio.",
        en: "A 4-step photo studio & self-photo booking wizard: pick a studio room with photos, choose a photographer or self-photo mode, select open time slots, confirm 50% DP via QRIS/WA, and track editing in Panel Studio."
      },
      contributionNote: {
        id: "Status: Demo Interaktif. Ikuti 4 langkah di sidebar (Ruangan → Fotografer → Slot Jam → Konfirmasi DP), coba kunci sesi via QRIS atau WhatsApp, lalu pantau status sesi dan editing di Panel Studio.",
        en: "Status: Live Demo. Step through Room → Photographer → Time Slot → DP Confirmation, test QRIS or WhatsApp checkout, and manage session & editing status in Panel Studio."
      },
      caseStudy: {
        overview: {
          id: "Ruang Lensa Studio memperlihatkan alur reservasi rapi untuk foto studio, self-photo studio, maupun ruang sewa kreatif dengan pilihan ruangan dan fotografer dalam satu antarmuka bersih.",
          en: "Ruang Lensa Studio demonstrates a focused booking experience for photo studios and self-photo spaces with clear room visuals, photographer selection, and conflict-free slots."
        },
        background: {
          id: "Calon klien studio foto sering bingung melihat perbedaan ruangan, tarif per jam, serta ketersediaan fotografer, sehingga admin harus mengirim banyak foto dan mengecek jadwal manual.",
          en: "Studio clients often ask repeatedly for room photos, hourly rates, and photographer availability, forcing admins to reply manually across chat threads."
        },
        challenges: {
          id: [
            "Jadwal pemakaian ruangan rawan bentrok saat akhir pekan atau musim wisuda.",
            "Klien butuh fleksibilitas memilih sewa ruangan saja (self-photo) atau tambah fotografer & retouch.",
            "Tim studio perlu melacak status pengerjaan mulai dari DP, sesi foto, tahap editing, hingga file terkirim."
          ],
          en: [
            "Room bookings risk overlapping during busy weekends and graduation seasons.",
            "Clients need flexibility between self-photo room rentals and in-house photographers.",
            "Studios need clear status tracking from deposit and shoot day through photo editing delivery."
          ]
        },
        solutions: {
          id: "Kami membangun wizard 4 tahap dengan rail ringkasan biaya live: pilih ruangan studio berfoto, pilih fotografer/self-photo, pilih slot jam kosong & durasi, lalu konfirmasi DP 50% via QRIS (masuk Panel Studio) atau WhatsApp.",
          en: "We designed a 4-step booking wizard with a live sidebar receipt: room picker, photographer selector, open slot & duration chooser, and 50% DP checkout via QRIS or WhatsApp synced to Panel Studio."
        },
        features: {
          id: [
            "Katalog 3 jenis ruangan studio berfoto (Cyclorama Putih, Daylight Editorial, Self-Photo & Couple)",
            "Pilihan Self-Photo (gratis fotografer) atau fotografer in-house sesuai gaya foto",
            "Grid slot jam kosong anti-bentrok per ruangan & tanggal + diskon otomatis durasi 2-4 jam",
            "Panel Studio untuk ubah status (DP Terkonfirmasi → Sesi Foto → Tahap Editing → File Terkirim) + export CSV"
          ],
          en: [
            "Visual catalog of 3 studio rooms (White Cyclorama, Daylight Editorial, Self-Photo & Couple)",
            "Self-Photo option or in-house photographer selection matched by specialty",
            "Conflict-free room/date slot picker with automatic 2-4 hour bundle discounts",
            "Studio Panel with live shoot & editing status controls plus CSV export"
          ]
        },
        result: {
          id: "Jadwal studio tetap teratur di musim ramai, DP terkumpul rapi di awal, dan klien bisa booking mandiri kapan saja lewat link bio Instagram.",
          en: "Keeps studio rooms conflict-free during peak seasons, collects deposits upfront, and lets clients self-book 24/7 from Instagram bio."
        }
      }
    },
    {
      slug: "dapur-nusa-catering",
      featured: false,
      previewType: "ecommerce",
      name: "Dapur Nusa Catering",
      category: "custom-system",
      categoryLabel: { id: "Sistem Katering & Proposal", en: "Catering & Quote Builder" },
      filterKeys: ["custom-system", "company-profile"],
      status: "demo",
      year: "2026",
      clientType: { id: "Katering Harian, Nasi Kotak, Tumpeng & Kuliner Acara", en: "Catering, Meal Boxes, Event Buffets & Food Brands" },
      teamRole: { id: "Custom Menu Box Builder & Proposal Penawaran PDF", en: "Custom Meal Box Builder & Printable PDF Quote System" },
      techStack: ["Susun Menu Box Sendiri", "Kalkulator Grosir 5-10%", "Cetak Proposal PDF", "Order Rinci ke WA"],
      liveUrl: "demos/dapur-nusa-catering/index.html",
      metrics: {
        performance: 100,
        accessibility: 100,
        bestPractices: 100,
        seo: 100,
        loadTime: "1.5s",
        cls: "0.00"
      },
      poster: "assets/videos/poster-dapur-nusa.webp?v=20261213z",
      summary: {
        id: "Sistem perencana menu katering acara (berbeda dari toko online ritel): panitia bisa memilih paket siap saji atau menyusun sendiri lauk per box, menghitung diskon grosir otomatis, lalu mencetak Proposal Penawaran Resmi (PDF).",
        en: "An interactive event catering planner distinct from retail e-commerce: organizers either pick ready-made packages or build custom meal boxes step-by-step, compute bulk discounts, and print a formal PDF quotation."
      },
      contributionNote: {
        id: "Status: Demo Interaktif. Coba pindah ke mode 'Susun Menu Box Sendiri' untuk meracik isi kotak acara, atur jumlah porsi (diskon 5%-10% otomatis), lalu klik 'Lihat & Cetak Proposal Penawaran (PDF)'.",
        en: "Status: Live Demo. Switch to 'Susun Menu Box Sendiri' to build a custom meal box, adjust portion tiers (automatic 5%-10% bulk discount), and preview or print the PDF quotation."
      },
      caseStudy: {
        overview: {
          id: "Dapur Nusa Catering mengganti brosur gambar WhatsApp yang sulit dibaca dengan katalog interaktif, sehingga panitia acara bisa langsung menghitung budget dan mencetak proposal PDF sendiri.",
          en: "Dapur Nusa Catering replaces scattered menu images with an interactive catalog where event organizers calculate budgets and print PDF quotes right away."
        },
        background: {
          id: "Calon pemesan katering kantor atau syukuran sering membandingkan beberapa vendor sekaligus. Jika harus menunggu admin menghitung manual estimasi 120 porsi plus buah dan air mineral, pelanggan sering berpindah ke vendor lain yang lebih cepat.",
          en: "Corporate and family event buyers often compare multiple caterers at once. Waiting hours for a manual quote on 120 portions plus add-ons often costs the booking."
        },
        challenges: {
          id: [
            "Menu brosur gambar sulit dibaca di HP dan harganya sering tidak diperbarui.",
            "Admin menghabiskan banyak waktu menghitung ulang estimasi saat klien mengganti jumlah porsi atau menu tambahan.",
            "Format pesanan di chat sering kurang lengkap (lupa tanggal acara, area kirim, atau jumlah porsi)."
          ],
          en: [
            "Static brochure images are hard to read on mobile and go out of date quickly.",
            "Admins spend hours recalculating quotes whenever buyers tweak portion counts or add-ons.",
            "Chat inquiries frequently miss essential details like event date, delivery area, or headcount."
          ]
        },
        solutions: {
          id: "Kami menggabungkan katalog paket menu dengan Kalkulator Paket Acara interaktif: pembeli pilih paket, atur jumlah porsi (diskon 5% dan 10% aktif otomatis), centang tambahan opsional, lalu kirim ringkasan pesanan ke WhatsApp.",
          en: "We paired clear menu cards with an interactive Event Package Calculator: buyers pick a package, adjust portions with automatic 5% and 10% bulk tiers, select add-ons, and send a complete order summary to WhatsApp."
        },
        features: {
          id: [
            "Katalog paket katering dengan filter kategori (Nasi Kotak, Prasmanan, Tumpeng, Coffee Break)",
            "Kalkulator porsi live dengan batas minimum order per paket dan diskon grosir otomatis (100+ & 250+ porsi)",
            "Pilihan tambahan per porsi maupun biaya flat (air mineral, buah, pudding, peralatan prasmanan)",
            "Ringkasan penawaran siap salin dan format pesan WhatsApp otomatis lengkap dengan tanggal & lokasi"
          ],
          en: [
            "Catering catalog with category filters (Meal Boxes, Buffets, Tumpeng, Coffee Breaks)",
            "Live portion calculator respecting per-package minimums with automatic bulk discounts (100+ & 250+)",
            "Per-portion and flat-fee add-on checkboxes (bottled water, fresh fruit, pudding, buffet setup)",
            "Copyable quote summary and structured WhatsApp booking handoff with event date and area"
          ]
        },
        result: {
          id: "Mempercepat pembuatan penawaran dari hitungan jam menjadi hitungan detik agar panitia acara bisa langsung memutuskan.",
          en: "Cuts quoting time from hours to seconds so event buyers can decide faster."
        }
      }
    },
    {
      slug: "garasi-raka-tracking",
      featured: false,
      previewType: "custom-system",
      name: "Kora Fix Lab: Reparasi HP & Laptop",
      category: "custom-system",
      categoryLabel: { id: "Order & Tracking Servis", en: "Order & Live Tracking" },
      filterKeys: ["custom-system"],
      status: "demo",
      year: "2026",
      clientType: { id: "Servis HP/Laptop, Cuci Sepatu, Laundry & Percetakan", en: "Phone/Laptop Repair, Shoe Care, Laundry & Print Shops" },
      teamRole: { id: "Order Mandiri, Approval Sparepart, Tracking & Dashboard Admin", en: "Self-Order, Extra-Cost Approval, Live Tracking & Admin Panel" },
      techStack: ["Order QRIS / Tunai", "Cek Nota via WA", "Persetujuan Biaya Tambahan", "Dashboard Teknisi"],
      liveUrl: "demos/garasi-raka-tracking/index.html",
      metrics: {
        performance: 100,
        accessibility: 96,
        bestPractices: 100,
        seo: 100,
        loadTime: "1.5s",
        cls: "0.01"
      },
      poster: "assets/videos/poster-garasi-raka.webp?v=20261213z",
      summary: {
        id: "Sistem order dan tracking servis untuk reparasi HP/laptop (juga cocok untuk cuci sepatu dan laundry): pelanggan pilih layanan, bayar QRIS atau Tunai, setujui tambahan sparepart di HP, dan pantau 4 tahap pengerjaan live.",
        en: "An order and live tracking system for phone and laptop repair (also suited for shoe care and laundries): customers pick a service, pay via QRIS or Cash, approve extra parts on mobile, and track 4 repair stages live."
      },
      contributionNote: {
        id: "Status: Demo Interaktif. Coba pesan servis baru (QRIS masuk Dashboard Admin, Tunai ke WA), lalu buka tab Lacak Nota (#KF-201 sampai #KF-203) untuk mencoba tombol Setujui Tambahan Sparepart.",
        en: "Status: Live Demo. Place a new repair order (QRIS routes to Admin Dashboard, Cash to WA), then open Track Ticket (#KF-201 to #KF-203) to test extra-part approval."
      },
      caseStudy: {
        overview: {
          id: "Kora Fix Lab adalah contoh sistem order dan tracking nota untuk usaha servis HP, laptop, cuci sepatu, atau laundry. Pelanggan bisa memesan layanan, menyetujui biaya tambahan, dan mengecek progres unit sendiri.",
          en: "Kora Fix Lab is an order and ticket tracking example for phone/laptop repair, shoe care, and laundry shops. Customers book services, approve extra repair costs, and check unit progress on their own."
        },
        background: {
          id: "Admin tempat servis HP/laptop dan cuci sepatu sering kewalahan membalas chat 'sudah selesai belum?', sementara temuan kerusakan atau sparepart tambahan sering memicu salah paham saat pengambilan unit.",
          en: "Repair shop and shoe-care admins spend hours answering repetitive status chats, while unexpected extra parts often cause misunderstandings at pickup."
        },
        challenges: {
          id: [
            "Pelanggan sering bertanya berulang lewat WhatsApp karena tidak tahu unitnya sudah sampai tahap apa.",
            "Tambahan biaya sparepart atau treatment baru diketahui saat pengambilan sehingga memicu komplain.",
            "Pencatatan nota kertas dan konfirmasi transfer manual mudah terselip saat antrean ramai."
          ],
          en: [
            "Customers repeatedly message WhatsApp because they have no visibility into repair progress.",
            "Extra parts or treatment costs are only revealed at pickup, causing disputes.",
            "Paper tickets and manual payment tracking easily get misplaced during busy hours."
          ]
        },
        solutions: {
          id: "Kami menyusun tiga tab terpadu: Pesan Servis (pilih layanan, Drop-Off/Kurir, bayar QRIS langsung ke Dashboard atau Tunai ke WA), Lacak Nota (cek lewat kode atau nomor WA, timeline 4 tahap, dan tombol persetujuan sparepart tambahan), serta Dashboard Teknisi untuk menggeser progres dalam 1 klik.",
          en: "We built three connected tabs: Book Repair (pick service, Drop-Off/Courier, pay QRIS to Admin Dashboard or Cash to WA), Track Ticket (lookup by code or phone, 4-stage timeline, and extra-part approval), and Technician Dashboard to advance stages in one tap."
        },
        features: {
          id: [
            "Order mandiri dengan pilihan layanan HP/laptop, serah terima Drop-Off/Kurir, dan pembayaran QRIS atau Tunai",
            "Pelacakan nota pakai kode nota atau nomor WA lengkap dengan 4 tahap pengerjaan",
            "Kartu persetujuan biaya sparepart tambahan langsung di layar pelanggan sebelum teknisi memasang",
            "Dashboard Teknisi dengan KPI omzet QRIS, tombol geser status 1 klik, dan kirim update ke WA pelanggan"
          ],
          en: [
            "Self-service ordering with device repair services, Drop-Off/Courier pickup, and QRIS or Cash payment",
            "Ticket lookup by code or WhatsApp number with a clear 4-stage repair timeline",
            "In-page extra-part approval prompt for customers before technicians proceed",
            "Technician Dashboard with QRIS revenue KPIs, one-click stage updates, and WhatsApp progress alerts"
          ]
        },
        result: {
          id: "Mengurangi chat berulang ke admin, menghilangkan salah paham soal biaya tambahan, dan merapikan antrean servis harian.",
          en: "Cuts repetitive admin chats, prevents billing surprises on extra parts, and keeps daily repair queues organized."
        }
      }
    },
    {
      slug: "tapak-lab",
      featured: false,
      previewType: "custom-system",
      name: "Tapak Lab: Cuci Sepatu",
      category: "live-tracking",
      categoryLabel: { id: "Sistem Live Tracker · Cuci Sepatu", en: "Live Tracker · Shoe Care" },
      filterKeys: ["live-tracking"],
      status: "demo",
      year: "2026",
      clientType: { id: "Laundry Sepatu, Sneaker Care & Tas", en: "Shoe Laundry, Sneaker Care & Bag Spa" },
      teamRole: { id: "Cek Status Nota 4 Tahap (Nota / HP), Drop-Off & Panel Workshop", en: "4-Stage Ticket Tracker (Code / Phone), Drop-Off & Workshop Board" },
      techStack: ["Cek Nota / Nomor HP", "4 Tahap Progres Live", "Drop-Off QRIS / Tunai", "Panel Workshop 1-Klik"],
      liveUrl: "demos/tapak-lab/index.html",
      metrics: {
        performance: 99,
        accessibility: 100,
        bestPractices: 100,
        seo: 100,
        loadTime: "1.3s",
        cls: "0.00"
      },
      poster: "assets/videos/poster-tapak-lab.webp?v=20261217c",
      summary: {
        id: "Contoh sistem live tracker untuk usaha cuci sepatu: pelanggan cukup masukkan nomor nota atau nomor HP untuk memantau status bertahap (Diterima → Diproses → Quality Check → Siap Ambil), dilengkapi order drop-off dan Panel Workshop 4 kolom.",
        en: "A sneaker care live tracker demo where customers enter a ticket number or phone number to check 4 progress stages (Received → Cleaning → Quality Check → Ready for Pickup), complete with drop-off ordering and a 4-column Workshop Board."
      },
      contributionNote: {
        id: "Status: Demo Interaktif. Ketik nomor nota (#TL-101 sampai #TL-104) atau nomor HP untuk melihat 4 tahap progres, lalu buka tab Panel Workshop untuk menggeser tahap pengerjaan secara realtime.",
        en: "Status: Live Demo. Look up ticket codes (#TL-101 to #TL-104) or phone numbers to view the 4-stage tracker, then open Panel Workshop to advance orders live."
      },
      caseStudy: {
        overview: {
          id: "Tapak Lab menghadirkan halaman cek status nota cuci sepatu yang instan dibuka dari link bio Instagram, menggantikan kebiasaan pelanggan menanyakan progres sepatu lewat chat berulang.",
          en: "Tapak Lab delivers an instant shoe-care ticket tracker accessible straight from Instagram bio links, replacing repetitive WhatsApp status checks."
        },
        background: {
          id: "Usaha cuci sepatu dan bag spa sering menangani puluhan pasang sepatu sekaligus. Admin habis waktu mencari nota kertas setiap kali pelanggan bertanya apakah sepatunya sudah kering atau siap diambil.",
          en: "Shoe-care workshops juggle dozens of pairs at once, and staff waste hours flipping through paper tickets every time customers ask if their shoes are ready."
        },
        challenges: {
          id: [
            "Pelanggan sering lupa nomor nota dan hanya ingat nomor HP miliknya.",
            "Status pengerjaan tidak transparan sehingga pelanggan terus menanyakan jadwal ambil.",
            "Tim workshop butuh cara cepat menggeser tahap cucian ke Quality Check dan mengabari pelanggan saat selesai."
          ],
          en: [
            "Customers frequently misplace ticket codes and only remember their phone number.",
            "Lack of progress visibility triggers repetitive status messages.",
            "Workshop staff need a fast board to move pairs through QC and notify buyers upon pickup readiness."
          ]
        },
        solutions: {
          id: "Kami menempatkan kolom cek nomor nota/HP langsung di bagian paling atas halaman, menampilkan kartu klaim 4 tahap (Diterima → Diproses → Quality Check → Siap Ambil), ditambah tab Order Drop-Off dan Panel Workshop 4 kolom dengan tombol WA Siap Ambil.",
          en: "We put ticket/phone lookup front and center above a 4-stage claim card (Received → Processing → Quality Check → Ready), paired with Drop-Off Ordering and a 4-column Workshop Board with one-tap WhatsApp pickup alerts."
        },
        features: {
          id: [
            "Pencarian nota ganda: ketik nomor nota (#TL-102) maupun nomor HP pelanggan",
            "Stepper 4 tahap jelas: Diterima → Diproses → Quality Check → Siap Ambil beserta catatan QC",
            "Form Order Drop-Off baru dengan QRIS (langsung terbit nota live) atau Tunai di Workshop via WA",
            "Panel Workshop 4 kolom untuk geser tahap 1-klik, kirim notifikasi WA Siap Ambil, dan export CSV"
          ],
          en: [
            "Dual lookup supporting either ticket number (#TL-102) or customer phone number",
            "Clear 4-stage stepper: Received → Processing → Quality Check → Ready with QC notes",
            "New Drop-Off ordering with instant QRIS ticket creation or Pay-at-Workshop via WhatsApp",
            "4-column Workshop Board with 1-click stage advancement, WA pickup alerts, and CSV export"
          ]
        },
        result: {
          id: "Pelanggan merasa tenang melihat transparansi perawatan sepatunya, sementara admin workshop menghemat banyak waktu balasan chat harian.",
          en: "Reassures sneaker owners with full transparency while freeing workshop staff from repetitive status chats."
        }
      }
    },
    {
      slug: "karsa-goods",
      featured: false,
      previewType: "ecommerce",
      name: "Nuvra Goods",
      category: "ecommerce",
      filterKeys: ["ecommerce"],
      status: "demo",
      year: "2026",
      clientType: { id: "Brand Fashion, Hampers & Produk Lokal", en: "Local Fashion, Gift Hampers & Retail Brand" },
      teamRole: { id: "Toko Online Custom, Varian & Checkout Fleksibel", en: "Custom Online Store, Variants & Flexible Checkout" },
      techStack: ["Katalog Produk", "Filter & Varian", "Keranjang & Voucher", "Checkout WA / Online"],
      liveUrl: "demos/karsa-goods/index.html",
      metrics: {
        performance: 99,
        accessibility: 94,
        bestPractices: 100,
        seo: 100,
        loadTime: "1.6s",
        cls: "0.01"
      },
      video: "assets/videos/demo-karsa-goods.mp4",
      videoWebm: "assets/videos/demo-karsa-goods.webm",
      poster: "assets/videos/poster-karsa-goods.webp?v=20261213z",
      summary: {
        id: "Rancangan toko online e-commerce untuk brand produk lokal lengkap dengan filter kategori, pilihan varian ukuran/warna, keranjang otomatis, voucher promo, dan checkout cepat via WhatsApp.",
        en: "An e-commerce storefront blueprint for local product brands featuring category filtering, size/color variants, live cart totals, promo codes, and flexible online or WhatsApp checkout."
      },
      contributionNote: {
        id: "Status: Demo Interaktif. Buka demo untuk mencoba pilih varian, keranjang belanja, kode voucher HEMAT10 / ONGKIRFREE, serta checkout QRIS dan WhatsApp.",
        en: "Status: Live Demo. Open the demo to test variant selection, shopping cart, promo codes HEMAT10 / ONGKIRFREE, and QRIS or WhatsApp checkout."
      },
      caseStudy: {
        overview: {
          id: "Nuvra Goods adalah contoh toko online untuk UMKM fashion, kuliner kemasan, atau hampers agar pembeli dari Instagram dan TikTok bisa memesan langsung tanpa potongan marketplace.",
          en: "Nuvra Goods is an online store example for local fashion, packaged food, and gift brands selling directly to Instagram and TikTok buyers without marketplace commissions."
        },
        background: {
          id: "Pembeli dari media sosial sering batal beli karena harus menanyakan ketersediaan ukuran, warna, dan total harga plus ongkir lewat chat yang baru dibalas beberapa jam kemudian.",
          en: "Social media shoppers frequently drop off when they have to message an admin just to verify available sizes, colors, and shipping totals."
        },
        challenges: {
          id: [
            "Pembeli tidak bisa langsung melihat ketersediaan varian dan total belanja secara mandiri.",
            "Potongan biaya admin marketplace terus menekan margin keuntungan UMKM.",
            "Saat promo ramai, admin kewalahan merekap format order manual dari ratusan chat."
          ],
          en: [
            "Shoppers cannot self-check variant stock and order totals instantly.",
            "Rising marketplace commissions squeeze local brand profit margins.",
            "During promos, admins struggle to manually copy order details from busy chat threads."
          ]
        },
        solutions: {
          id: "Kami merancang toko online ringan bergaya editorial yang cepat dibuka dari link bio HP: pembeli tinggal cari produk, pilih varian, masukkan keranjang, pakai kode promo, lalu pilih checkout standar atau kirim rincian keranjang otomatis ke WhatsApp.",
          en: "We designed a fast, mobile-first editorial storefront built for social bio links: shoppers filter products, pick variants, apply promo codes, and complete either standard checkout or one-tap WhatsApp order summary."
        },
        features: {
          id: [
            "Katalog produk dengan pencarian cepat, filter kategori, dan status stok varian",
            "Keranjang belanja otomatis lengkap dengan perhitungan subtotal dan kode voucher",
            "Dua jalur checkout fleksibel: formulir checkout lengkap & order cepat via WhatsApp",
            "Tampilan mobile-first ringan yang nyaman dibuka lewat browser Instagram/TikTok"
          ],
          en: [
            "Product catalog with instant search, category filters, and variant stock visibility",
            "Live shopping cart with automatic subtotal calculation and voucher support",
            "Dual checkout flexibility: full checkout form or one-tap WhatsApp order summary",
            "Lightweight mobile-first experience tuned for in-app social browsers"
          ]
        },
        result: {
          id: "Toko bisa menerima pesanan mandiri 24 jam dengan margin penuh karena transaksi berlangsung di website sendiri.",
          en: "Lets stores take self-serve orders 24/7 while keeping full margins on their own website."
        }
      }
    },
    {
      slug: "kopi-sanna-pos",
      featured: false,
      previewType: "pos",
      name: "Kedai Morva POS",
      category: "pos-kasir",
      filterKeys: ["pos-kasir"],
      status: "demo",
      year: "2026",
      clientType: { id: "Kedai Kopi, Bakery & Toko Ritel", en: "Coffee Shop, Bakery & Local Retail" },
      teamRole: { id: "Sistem Kasir Custom, Stok & Dashboard Omzet", en: "Custom POS Cashier, Stock & Revenue Dashboard" },
      techStack: ["Web POS", "Hitung Kembalian & QRIS", "Struk Digital", "Alert Stok Menipis"],
      liveUrl: "demos/kopi-sanna-pos/index.html",
      metrics: {
        performance: 94,
        accessibility: 100,
        bestPractices: 100,
        seo: 100,
        loadTime: "3.0s",
        cls: "0.00"
      },
      video: "assets/videos/demo-kopi-sanna-pos.mp4",
      videoWebm: "assets/videos/demo-kopi-sanna-pos.webm",
      poster: "assets/videos/poster-kopi-sanna-pos.webp?v=20261213z",
      summary: {
        id: "Rancangan sistem kasir (POS) berbasis web untuk kafe dan toko ritel agar pencatatan penjualan, pembayaran tunai/QRIS, struk digital, dan pemantauan stok harian berjalan cepat tanpa selisih.",
        en: "A web-based POS cashier system blueprint for cafes and retail shops designed to speed up checkout, cash/QRIS payments, digital receipts, and daily inventory control."
      },
      contributionNote: {
        id: "Status: Demo Interaktif. Buka demo untuk mencoba transaksi kasir, hitung kembalian, cetak struk digital, hingga restok di dashboard pemilik.",
        en: "Status: Live Demo. Open the demo directly to test cashier checkout, change calculation, digital receipts, and owner stock updates."
      },
      caseStudy: {
        overview: {
          id: "Kedai Morva POS adalah contoh sistem kasir berbasis web yang ringan dibuka di tablet maupun HP untuk menggantikan nota kertas atau aplikasi kasir yang kaku.",
          en: "Kedai Morva POS is a web-based cashier system built for tablets and phones, replacing paper receipts or bloated subscription apps."
        },
        background: {
          id: "Banyak pemilik kafe dan toko ritel kesulitan mencocokkan uang di laci dengan catatan buku di akhir hari. Di sisi lain, aplikasi kasir pasaran sering terlalu rumit bagi karyawan baru atau membebankan biaya langganan tinggi untuk fitur yang jarang dipakai.",
          en: "Many cafe and shop owners struggle to reconcile cash drawers against paper notes at closing time, while off-the-shelf POS apps often overwhelm staff or lock basic reports behind expensive monthly tiers."
        },
        challenges: {
          id: [
            "Antrean melambat saat jam ramai karena kasir harus menghitung manual dan menulis nota satu per satu.",
            "Pemilik toko baru sadar bahan atau produk best-seller habis ketika pelanggan sudah memesan.",
            "Rekap omzet harian dan perbandingan pembayaran Tunai vs QRIS memakan waktu berjam-jam tiap minggu."
          ],
          en: [
            "Peak-hour queues slow down when cashiers calculate totals and write receipts manually.",
            "Owners only discover best-selling items are out of stock after customers ask for them.",
            "Reconciling daily cash versus QRIS totals takes hours of manual work every week."
          ]
        },
        solutions: {
          id: "Kami merancang antarmuka dua fokus: layar kasir super ringkas (pilih menu/varian dalam 2 ketukan, hitung kembalian tunai atau QRIS otomatis, cetak/kirim struk digital) serta dashboard pemilik untuk memantau omzet harian dan peringatan stok menipis secara real-time.",
          en: "We structured two focused views: a clutter-free cashier screen (select item/variant in two taps, automated cash change or QRIS checkout, digital receipt) and an owner dashboard surfacing live daily revenue and low-stock alerts."
        },
        features: {
          id: [
            "Layar kasir cepat dengan kategori menu, varian ukuran/topping, dan keranjang live",
            "Metode bayar Tunai (kalkulator kembalian otomatis), QRIS, dan Transfer Bank",
            "Pratinjau struk digital siap cetak printer thermal atau kirim ke WhatsApp pelanggan",
            "Dashboard pemilik: omzet hari ini, jumlah transaksi, menu terlaris, dan alert stok menipis"
          ],
          en: [
            "Fast cashier grid with categories, size/add-on variants, and live order cart",
            "Cash (automated change calculator), QRIS, and Bank Transfer payment recording",
            "Digital receipt preview ready for thermal printing or WhatsApp sharing",
            "Owner dashboard showing today's revenue, transaction count, top sellers, and low-stock alerts"
          ]
        },
        result: {
          id: "Memberikan kendali penuh atas arus kas dan stok toko harian dalam tampilan sederhana yang bisa dipelajari kasir baru dalam hitungan menit.",
          en: "Gives shop owners immediate visibility over daily cash flow and inventory in a clean interface new cashiers can learn in minutes."
        }
      }
    },
    {
      slug: "custom-website-kebutuhan",
      featured: true,
      isCustomOffer: true,
      previewType: "custom-offer",
      name: {
        id: "Custom Website Sesuai Kebutuhan Customer",
        en: "Custom Website Built Around Customer Needs"
      },
      category: "custom-system",
      filterKeys: ["custom-system", "company-profile", "pos-kasir", "ecommerce"],
      status: "custom",
      year: "2026",
      clientType: {
        id: "Semua Jenis Usaha dengan Alur Kerja Khusus",
        en: "Any Business with Unique Operational Workflows"
      },
      teamRole: {
        id: "Diskusi Kendala → Rancang Konsep → Bangun Website Custom",
        en: "Discovery → Architecture → Tailored Web System"
      },
      techStack: ["Tracking Nota Realtime", "Portal Member & Stok", "Kalkulator Estimasi", "Integrasi WA & Admin"],
      liveUrl: "",
      poster: "",
      summary: {
        id: "Punya kebutuhan khusus di luar Company Profile, Kasir, atau Toko Online? Mulai dari halaman cek status servis/produksi realtime, portal reseller, hingga sistem internal, kita diskusikan dulu kendalanya lalu bangun jadi website yang sesuai alur kerja tim Anda.",
        en: "Need something beyond a standard Company Profile, POS, or Online Store? From real-time repair or order tracking and reseller portals to internal dashboards, we map your workflow first and build the exact website you need."
      },
      contributionNote: {
        id: "Status: Layanan Custom On-Demand. Ceritakan alur kerja dan budget usaha Anda lewat WhatsApp, lalu kami pecah pengerjaan per tahap agar sesuai anggaran.",
        en: "Status: On-Demand Custom Build. Share your workflow and budget on WhatsApp, and we will scope the work in practical phases."
      },
      caseStudy: {
        overview: {
          id: "Setiap usaha punya alur operasional yang berbeda. Untuk layanan custom ini, kami mulai dengan mendengarkan kendala harian Anda lalu menyusun fitur yang sesuai kebutuhan toko.",
          en: "Every business runs differently. For custom builds, we start by mapping your daily operational bottlenecks and design the features around them."
        },
        background: {
          id: "Banyak usaha lokal seperti bengkel, servis HP/laptop, konveksi, percetakan, salon mobil, dan distributor membutuhkan fitur khusus, seperti cek progres pesanan realtime atau panel admin khusus, yang belum tersedia di template biasa.",
          en: "Local businesses like repair shops, detailing studios, garment workshops, print houses, and distributors often need specific tools, such as real-time order tracking or custom admin dashboards, that standard templates do not cover."
        },
        challenges: {
          id: [
            "Admin habis waktu membalas chat berulang dari pelanggan yang menanyakan progres pengerjaan atau ketersediaan slot.",
            "Rekap data tersebar di banyak chat WA, catatan kertas, dan file Excel yang rawan salah hitung.",
            "Software langganan siap pakai sering terlalu mahal dan penuh fitur rumit yang tidak sesuai cara kerja tim."
          ],
          en: [
            "Staff lose hours answering repetitive messages asking for job status or availability.",
            "Operational records are scattered across chats, notebooks, and spreadsheets prone to errors.",
            "Subscription SaaS apps are often expensive and bloated with features teams never touch."
          ]
        },
        solutions: {
          id: "Kami memetakan kebutuhan inti Anda lewat diskusi singkat 15 menit, menyusun pratinjau alur layar terlebih dahulu, lalu membangun website & panel admin custom yang ringan diakses dari HP maupun komputer.",
          en: "We map your core workflow in a 15-minute discovery chat, align on a clear screen blueprint first, and build a lightweight custom web app and admin panel accessible from phones and desktops."
        },
        features: {
          id: [
            "Halaman Cek Status / Tracking Nota Realtime (masukkan kode nota langsung lihat progres)",
            "Panel Khusus Admin untuk pantau orderan, ubah status, dan rekap harian otomatis",
            "Kalkulator estimasi proyek, form pemesanan custom, atau portal member/reseller",
            "Bisa dibangun bertahap (Fase 1 fitur wajib jalan dulu) menyesuaikan budget usaha"
          ],
          en: [
            "Real-time order / repair status tracking page (enter ticket code to view live progress)",
            "Dedicated Admin Panel to monitor incoming orders, update statuses, and export summaries",
            "Custom quote calculators, tailored intake forms, or member/reseller portals",
            "Phased delivery starting with essential features first to match your budget"
          ]
        },
        result: {
          id: "Usaha Anda punya sistem website sendiri yang mengikuti cara kerja tim, menghemat waktu admin, dan siap ditambah fitur kapan saja.",
          en: "Your business gets a custom web system built around how your team works, saving admin time and staying easy to expand."
        }
      }
    }
  ]
};
