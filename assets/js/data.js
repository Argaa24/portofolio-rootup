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
    whatsappNumber: "62895416598090",
    whatsappDisplay: "0895-4165-98090",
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
        homeTitle: "RootUp — Jasa Website, Kasir POS & Sistem Custom UMKM",
        homeDesc: "Tim RootUp Purwokerto membangun website company profile, sistem kasir POS, booking, dan toko online custom yang rapi untuk UMKM serta toko lokal Indonesia.",
        aboutTitle: "Tentang Tim RootUp Purwokerto — Partner Digital UMKM",
        aboutDesc: "Kenali tim 5 siswa SMK Telkom Purwokerto di balik RootUp yang merancang website company profile, kasir POS, dan sistem bisnis custom praktis untuk UMKM.",
        servicesTitle: "Solusi Website, Kasir POS & Toko Online Custom | RootUp",
        servicesDesc: "Layanan pembuatan company profile, sistem kasir POS & stok, toko online e-commerce, serta sistem booking custom yang menyesuaikan alur nyata usaha UMKM Anda.",
        projectsTitle: "Demo & Showcase Sistem Website UMKM Custom | RootUp",
        projectsDesc: "Jelajahi live demo interaktif sistem kasir POS, company profile, toko online lokal, booking antrean, dan layanan website custom sesuai kebutuhan usaha Anda.",
        detailTitle: "Detail Studi Kasus & Fitur Sistem Custom UMKM | RootUp",
        detailDesc: "Pelajari rincian fitur, alur operasional, tantangan bisnis, dan pratinjau antarmuka sistem website custom rancangan RootUp untuk mendukung pertumbuhan UMKM.",
        contactTitle: "Konsultasi Gratis Website & Sistem Bisnis UMKM | RootUp",
        contactDesc: "Diskusikan kebutuhan website company profile, kasir POS, booking, atau toko online usaha Anda gratis via WhatsApp atau formulir singkat bersama tim RootUp."
      },
      nav: {
        skip: "Lewati ke konten utama",
        home: "Beranda",
        services: "Solusi",
        projects: "Karya",
        about: "Tim",
        contact: "Kontak",
        cta: "Konsultasi WA",
        menuOpen: "Buka menu navigasi",
        menuClose: "Tutup menu navigasi"
      },
      hero: {
        kicker: "Partner Digital Khusus UMKM & Toko",
        title: "Website & sistem custom untuk usaha lokal.",
        desc: "Tim 5 siswa SMK Telkom Purwokerto — bangun company profile, kasir, toko online & sistem booking.",
        ctaPrimary: "Lihat Demo Sistem",
        ctaSecondary: "Konsultasi via WA",
        fact1Label: "Fokus Utama",
        fact1Value: "UMKM & Toko Fisik",
        fact2Label: "Pendekatan",
        fact2Value: "100% Custom Sesuai Alur",
        fact3Label: "Dukungan",
        fact3Value: "Pelatihan + Pendampingan",
        previewLabel: "Pratinjau Sistem Custom:",
        previewHint: "Buka Demo Live",
        tabs: [
          {
            id: "custom-system",
            num: "01",
            label: "Sistem Booking",
            caption: "Sistem Booking & Antrean Live",
            image: "assets/images/hero/hero-selaras-booking.webp",
            pos: "center center",
            liveUrl: "demos/selaras-booking/index.html"
          },
          {
            id: "pos",
            num: "02",
            label: "Sistem Kasir",
            caption: "Sistem Kasir (POS) & Stok",
            image: "assets/images/hero/hero-kopi-sanna.webp?v=2",
            pos: "center center",
            liveUrl: "demos/kopi-sanna-pos/index.html"
          },
          {
            id: "ecommerce",
            num: "03",
            label: "E-Commerce",
            caption: "Toko Online / E-Commerce",
            image: "assets/images/hero/hero-karsa-goods.webp",
            pos: "center center",
            liveUrl: "demos/karsa-goods/index.html"
          }
        ]
      },
      marquee: {
        pauseLabel: "Jeda",
        playLabel: "Putar",
        items: [
          "Company Profile UMKM",
          "Sistem Kasir (POS) Custom",
          "Toko Online E-Commerce",
          "Pencatatan Stok & Omzet",
          "Integrasi Order WhatsApp",
          "Pelatihan & Pendampingan Tim"
        ]
      },
      solutionsSection: {
        kicker: "01 / Solusi Sesuai Tahap Usaha",
        title: "Pilih sistem yang paling mendesak untuk usaha Anda saat ini.",
        lead: "Tidak perlu langsung membeli semua fitur sekaligus. Setiap solusi dirancang untuk menyelesaikan masalah nyata pemilik toko dan UMKM.",
        cta: "Lihat solusi & pricelist",
        calloutTitle: "Harga menyesuaikan kebutuhan, bukan paket kaku.",
        calloutDesc: "Anda bisa mulai dari satu sistem inti dulu (misalnya Company Profile atau Kasir), lalu tambah fitur kapan saja saat usaha makin berkembang.",
        calloutBtn: "Tanya Estimasi via WA",
        estimateLabel: "Estimasi:",
        benefitLabel: "Dampak untuk Usaha"
      },
      projectsSection: {
        kicker: "02 / Showcase & Demo Sistem",
        title: "Lihat gambaran nyata sebelum Anda memutuskan bekerja sama.",
        lead: "Empat contoh demo hidup dengan karakter desain berbeda sesuai industrinya, ditambah layanan custom website yang dirancang khusus mengikuti kebutuhan usaha Anda.",
        cta: "Lihat semua showcase",
        readCase: "Lihat Detail Fitur",
        openDemo: "Buka Demo Live",
        discussCustom: "Diskusikan via WA",
        photoDisclaimer: "*Disclaimer: Seluruh nama brand demo, foto menu, ruangan, dan produk pada showcase bersifat fiktif/ilustrasi untuk pratinjau sistem."
      },
      whySection: {
        kicker: "03 / Kenapa Sistem Custom?",
        title: "Aplikasi yang menyesuaikan cara kerja toko Anda, bukan sebaliknya.",
        statement: "Banyak pemilik toko kecewa dengan template atau aplikasi langganan karena fiturnya kaku, membingungkan kasir, atau banyak menu yang tidak terpakai.",
        body: "Sebagai tim startup yang fokus di jasa custom untuk UMKM, kami duduk bersama Anda dulu untuk memetakan alur harian toko, baru merancang tampilan dan fitur yang benar-benar membantu.",
        compareLabel: "Bedanya dengan Jasa Lepas Tangan",
        compareText: "Setelah website atau sistem kasir selesai, kami tidak langsung menghilang. Tim kami mendampingi pelatihan cara pakai untuk Anda maupun karyawan serta memberi garansi perbaikan jika ada kendala teknis.",
        cta: "Kenali cara kerja tim kami",
        items: [
          {
            num: "01",
            title: "Ikut Alur Usaha Anda",
            desc: "Struktur katalog, alur pembayaran, hingga laporan omzet dibuat sesuai kebutuhan toko Anda tanpa fitur yang bikin bingung."
          },
          {
            num: "02",
            title: "Nyaman Dibuka dari HP",
            desc: "Mayoritas pembeli UMKM dan pemilik toko memantau usaha lewat ponsel. Setiap halaman kami rancang ringan dan mudah dibaca di layar kecil."
          },
          {
            num: "03",
            title: "Bisa Berkembang Bertahap",
            desc: "Hari ini mulai dari Company Profile atau Kasir dulu; bulan depan ingin tambah toko online atau laporan cabang tinggal disambungkan."
          },
          {
            num: "04",
            title: "Pelatihan & Garansi Pasca-Rilis",
            desc: "Anda mendapat panduan sederhana yang ramah pemula, sesi pelatihan pemakaian, dan akses langsung ke WhatsApp tim saat butuh bantuan."
          }
        ]
      },
      workflowSection: {
        kicker: "04 / Alur Kerja yang Aman",
        title: "Lima tahap transparan agar Anda selalu tahu progres proyek.",
        lead: "Tidak ada istilah teknis yang membingungkan. Setiap tahap disetujui bersama sebelum lanjut ke langkah berikutnya.",
        steps: [
          {
            num: "01",
            title: "Diskusi Gratis",
            desc: "Ceritakan kondisi toko dan kendala utama Anda via WA atau meeting singkat 15 menit."
          },
          {
            num: "02",
            title: "Rancangan & Estimasi",
            desc: "Kami kirimkan daftar fitur, sketsa tampilan awal, durasi kerja, dan estimasi biaya yang jelas."
          },
          {
            num: "03",
            title: "Pengerjaan Bertahap",
            desc: "Tim membangun desain dan sistem dengan laporan progres berkala agar Anda bisa memberi masukan."
          },
          {
            num: "04",
            title: "Uji Coba & Pelatihan",
            desc: "Kita tes bareng di HP dan komputer, lalu kami ajarkan cara pakai ke Anda dan tim toko."
          },
          {
            num: "05",
            title: "Rilis & Pendampingan",
            desc: "Website atau sistem tayang resmi, disertai garansi perbaikan bug dan bantuan pasca-rilis."
          }
        ]
      },
      teamSection: {
        kicker: "05 / Tim Asli di Balik Layar",
        title: "Dikerjakan langsung oleh tim solid yang fokus & responsif.",
        lead: "Anda berdiskusi langsung dengan tim pengembangnya, tanpa perantara. Lima developer & desainer dari SMK Telkom Purwokerto menangani proyek mulai dari riset kebutuhan, perancangan, sampai pendampingan setelah tayang.",
        trustLocationLabel: "Domisili & Pertemuan:",
        trustCta: "Kenalan via WhatsApp",
        photoPlaceholder: "[Foto Asli Tim]"
      },
      faqSection: {
        kicker: "06 / Pertanyaan yang Sering Ditanyakan",
        title: "Masih ragu memulai? Ini jawaban jujur dari kami.",
        lead: "Beberapa pertanyaan yang paling sering disampaikan pemilik toko dan UMKM sebelum mulai membuat website atau sistem kasir.",
        ctaPrompt: "Punya pertanyaan lain tentang kondisi usaha Anda?",
        ctaBtn: "Tanya Langsung di WhatsApp",
        items: [
          {
            q: "Apakah harga di daftar paket bersifat mengikat atau bisa disesuaikan?",
            a: "Harga di halaman Pricelist adalah patokan transparan untuk tiap level fitur (Ridge, Summit, Zenith) plus add-on Topping AI. Jika usaha Anda ingin menambah atau mengurangi fitur tertentu, rincian biaya langsung kami sesuaikan secara terbuka sebelum pengerjaan dimulai."
          },
          {
            q: "Saya kurang paham teknologi (gaptek), apakah nanti susah dipakai atau di-update?",
            a: "Justru itu fokus utama kami. Tampilan admin dan kasir dirancang sesederhana mungkin untuk penggunaan harian di HP maupun komputer. Sebelum serah terima, kami juga berikan sesi pelatihan langsung serta panduan singkat agar Anda atau karyawan bisa ganti harga, tambah produk, dan cek laporan sendiri."
          },
          {
            q: "Bagaimana kalau saya belum punya foto produk bagus, logo, atau tulisan website?",
            a: "Tidak masalah. Kami bantu menyusun struktur teks promosi agar enak dibaca calon pembeli, serta memberi panduan sederhana cara memotret produk dengan HP agar tampil rapi. Anda tidak harus menunggu semuanya sempurna untuk mulai."
          },
          {
            q: "Apakah ada biaya rutin bulanan atau tahunan setelah website jadi?",
            a: "Untuk pembuatan sistem custom, biaya jasa pengembangan dibayar sesuai kesepakatan proyek. Biaya rutin yang biasanya ada hanyalah perpanjangan domain (.com / .id) dan server/hosting tahunan sesuai kebutuhan trafik usaha Anda, dan semua akun bisa didaftarkan atas nama usaha Anda sendiri."
          },
          {
            q: "Berapa lama proses pengerjaan dan bagaimana sistem pembayarannya?",
            a: "Rata-rata Company Profile selesai dalam 1-2 minggu, sedangkan Sistem Kasir atau Toko Online custom sekitar 2-5 minggu tergantung jumlah fitur. Pembayaran dilakukan bertahap (misalnya DP saat rancangan disetujui, lalu pelunasan setelah sistem diuji coba dan siap tayang)."
          },
          {
            q: "Bisakah saya mulai dari Company Profile dulu, lalu nanti tambah Kasir atau Toko Online?",
            a: "Bisa sekali. Justru kami menyarankan memulai dari fitur yang paling cepat berdampak ke omzet atau operasional Anda dulu. Arsitektur sistem kami susun modular supaya fitur baru bisa ditambahkan di kemudian hari tanpa harus bongkar dari nol."
          }
        ]
      },
      ctaBand: {
        kicker: "Mulai Tanpa Beban",
        title: "Bingung mulai dari Company Profile, Kasir, atau Toko Online?",
        desc: "Ceritakan kondisi toko atau usaha Anda 10 menit via WhatsApp. Kami bantu petakan fitur yang paling dibutuhkan secara gratis, tanpa wajib langsung order.",
        whatsappBtn: "Diskusi Gratis via WhatsApp",
        contactBtn: "Isi Formulir Singkat"
      },
      aboutPage: {
        kicker: "Tentang Tim Kami",
        title: "Tim developer & desainer yang membangun sistem digital siap pakai untuk pertumbuhan bisnis Anda.",
        lead: "RootUp digerakkan oleh 5 developer & desainer dari SMK Telkom Purwokerto dengan keahlian desain antarmuka, pengembangan web, dan arsitektur sistem bisnis untuk membantu usaha lokal tampil profesional dan beroperasi lebih rapi.",
        visionKicker: "Cara Pandang Kami",
        visionTitle: "Teknologi untuk UMKM harus mudah dipakai setiap hari, bukan sekadar keren di presentasi.",
        visionBody: "Banyak usaha lokal sebenarnya punya produk dan pelayanan yang bagus, tetapi kalah percaya diri saat bersaing online atau kewalahan mencatat transaksi harian. Fokus kami sederhana: menerjemahkan kebutuhan usaha Anda menjadi website dan sistem custom yang langsung terasa manfaatnya.",
        valuesTitle: "Prinsip Kerja Tim",
        values: [
          {
            num: "01",
            title: "Jujur Soal Kemampuan & Status Proyek",
            desc: "Kami membedakan secara terbuka antara showcase demo sistem dan proyek klien nyata, tanpa angka fiktif atau testimoni buatan."
          },
          {
            num: "02",
            title: "Bahasa Manusia, Bukan Jargon Teknis",
            desc: "Pemilik toko tidak perlu pusing dengan istilah pemrograman. Kami menjelaskan setiap pilihan fitur dari sisi manfaat bisnis dan efisiensi kerja."
          },
          {
            num: "03",
            title: "Tanggung Jawab Sampai Bisa Dipakai",
            desc: "Proyek kami anggap selesai bukan saat kode beres, melainkan saat Anda dan tim toko benar-benar nyaman menggunakannya setiap hari."
          }
        ]
      },
      servicesPage: {
        kicker: "Solusi & Layanan Custom",
        title: "Sistem dan website yang dibangun mengikuti kebutuhan nyata usaha Anda.",
        lead: "Pilih sistem dan level paket elevasi yang pas dengan tahap usaha Anda—lengkap dengan estimasi harga promo transparan, benefit nyata, keterbatasan jujur, dan opsi Topping AI.",
        detailHeading: "Rincian 4 Pilar Solusi Utama",
        deliverablesLabel: "Yang Termasuk dalam Pengerjaan",
        targetLabel: "Cocok Untuk",
        estimateLabel: "Estimasi Pengerjaan",
        consultCta: "Tanya Estimasi Layanan Ini",
        guideKicker: "Masih Membandingkan Pilihan?",
        guideTitle: "Ceritakan kendala harian toko Anda, kami bantu pilihkan prioritasnya.",
        guideBody: "Tidak semua usaha langsung butuh toko online lengkap atau sistem kasir rumit. Kadang cukup mulai dari website profil dengan order WhatsApp dulu. Hubungi kami untuk saran paling efisien sesuai tahap usaha Anda."
      },
      projectsPage: {
        kicker: "Demo & Showcase Karya",
        title: "Gambaran nyata kualitas desain dan alur sistem kami.",
        lead: "Setiap showcase dirancang berdasarkan skenario nyata UMKM di Indonesia: mulai dari transaksi kasir Rupiah, booking jasa via WhatsApp, hingga toko online produk lokal.",
        filterAll: "Semua Showcase",
        legendTitle: "Keterangan Status:",
        emptyTitle: "Belum ada showcase pada kategori ini.",
        emptyDesc: "Silakan pilih kategori lain atau hubungi kami via WhatsApp untuk berdiskusi mengenai sistem khusus bagi usaha Anda."
      },
      detailPage: {
        backToProjects: "Semua Showcase",
        metaCategory: "Jenis Sistem",
        metaStatus: "Status",
        metaTarget: "Sektor Usaha",
        metaYear: "Tahun",
        tocTitle: "Ringkasan Showcase",
        sections: {
          overview: "01. Gambaran Sistem",
          background: "02. Masalah Umum di Lapangan",
          challenges: "03. Kendala Pemilik Usaha",
          solutions: "04. Solusi yang Dirancang",
          features: "05. Fitur Utama untuk Operasional",
          result: "06. Dampak bagi Usaha",
          demo: "07. Teknologi & Akses Demo"
        },
        contributionLabel: "Transparansi Status Showcase",
        techLabel: "Fondasi Teknis",
        metricsTitle: "Performa & Kualitas Teknis (Google Lighthouse)",
        metricsSource: "Hasil uji Google Lighthouse Desktop",
        metricsPerf: "PageSpeed",
        metricsA11y: "Accessibility",
        metricsBp: "Best Practices",
        metricsSeo: "SEO",
        metricsVerify: "Verifikasi di PageSpeed Insights",
        liveBtn: "Buka Demo Interaktif",
        demoUnavailable: "Demo interaktif penuh sedang disiapkan pada Tahap B. Pratinjau antarmuka di atas menampilkan struktur tampilan nyata, dan kami siap melakukan walkthrough langsung via video call atau WhatsApp.",
        nextProject: "Lihat Showcase Berikutnya",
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
        builtNote: "Website & Sistem Bisnis Custom untuk UMKM",
        floatWa: "Konsultasi WA"
      },
      whatsappPrefill: "Halo tim RootUp, saya melihat website portfolio Anda dan ingin konsultasi gratis mengenai pembuatan website / sistem untuk usaha saya."
    },

    en: {
      meta: {
        homeTitle: "RootUp — Custom Websites, POS & Business Systems for SMEs",
        homeDesc: "RootUp in Purwokerto builds custom company profiles, web POS cashiers, booking systems, and local online stores tailored to daily Indonesian SME workflows.",
        aboutTitle: "About the RootUp Team Purwokerto — SME Digital Partner",
        aboutDesc: "Meet the 5-student team from SMK Telkom Purwokerto behind RootUp building practical custom company profiles, POS cashiers, and business software for SMEs.",
        servicesTitle: "Custom Website, POS Cashier & Online Store Solutions | RootUp",
        servicesDesc: "Custom company profiles, web POS cashier & inventory systems, local e-commerce stores, and tailored booking software built around your real shop workflow.",
        projectsTitle: "Interactive SME Website & System Demos Showcase | RootUp",
        projectsDesc: "Explore interactive live demos of web POS cashier systems, service company profiles, local online stores, queue booking, and custom business web builds.",
        detailTitle: "Custom SME System Case Study & Feature Breakdown | RootUp",
        detailDesc: "Inspect core features, real operational workflows, business challenges, and interface previews of custom SME websites and systems designed by RootUp.",
        contactTitle: "Free Website & Custom Business System Consultation | RootUp",
        contactDesc: "Discuss your business website, web POS cashier, booking workflow, or online store for free via WhatsApp or a short inquiry form with the RootUp team."
      },
      nav: {
        skip: "Skip to main content",
        home: "Home",
        services: "Solutions",
        projects: "Work",
        about: "Team",
        contact: "Contact",
        cta: "WhatsApp Us",
        menuOpen: "Open navigation menu",
        menuClose: "Close navigation menu"
      },
      hero: {
        kicker: "Custom Digital Partner for SMEs & Local Shops",
        title: "Custom websites & systems for local businesses.",
        desc: "A 5-student team from SMK Telkom Purwokerto — company profiles, POS cashiers, online stores & booking.",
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
            id: "custom-system",
            num: "01",
            label: "Booking System",
            caption: "Live Booking & Queue System",
            image: "assets/images/hero/hero-selaras-booking.webp",
            pos: "center center",
            liveUrl: "demos/selaras-booking/index.html"
          },
          {
            id: "pos",
            num: "02",
            label: "POS Cashier",
            caption: "POS Cashier & Inventory",
            image: "assets/images/hero/hero-kopi-sanna.webp?v=2",
            pos: "center center",
            liveUrl: "demos/kopi-sanna-pos/index.html"
          },
          {
            id: "ecommerce",
            num: "03",
            label: "E-Commerce",
            caption: "Online Store / E-Commerce",
            image: "assets/images/hero/hero-karsa-goods.webp",
            pos: "center center",
            liveUrl: "demos/karsa-goods/index.html"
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
        kicker: "01 / Solutions by Business Stage",
        title: "Start with the exact system your business needs most today.",
        lead: "You do not have to buy everything at once. Each pillar solves a concrete credibility, operational, or sales bottleneck.",
        cta: "View solutions & pricelist",
        calloutTitle: "Custom pricing matched to your scope, never rigid bloat.",
        calloutDesc: "Start with one core system (such as a Company Profile or POS Cashier) and expand seamlessly as your business grows.",
        calloutBtn: "Ask for an Estimate",
        estimateLabel: "Timeline:",
        benefitLabel: "Business Outcome"
      },
      projectsSection: {
        kicker: "02 / System Demos & Showcase",
        title: "See how our systems look and work before you commit.",
        lead: "Four interactive live demos with original fictional themes tailored to each industry, plus a fully custom website track built around your exact business needs.",
        cta: "View all showcases",
        readCase: "Inspect Features",
        openDemo: "Open Live Demo",
        discussCustom: "Discuss on WA",
        photoDisclaimer: "*Disclaimer: All demo brand names, menu items, interiors, and product photos shown across showcases are fictional illustrations."
      },
      whySection: {
        kicker: "03 / Why Custom Software?",
        title: "Software that fits your shop workflow, not the other way around.",
        statement: "Many shop owners outgrow rigid templates and subscription apps that force clunky workarounds or charge monthly for features nobody uses.",
        body: "As a dedicated custom-build team for SMEs, we map your daily shop operations first, then craft clean interfaces your owners and staff can actually enjoy using.",
        compareLabel: "No Hand-Off and Disappear",
        compareText: "After launch, we guide your owners and staff through hands-on training and remain reachable on WhatsApp with post-launch bug coverage.",
        cta: "Meet the team behind the work",
        items: [
          {
            num: "01",
            title: "Built Around Your Real Flow",
            desc: "Catalog structure, payment methods, and daily sales summaries match how your team already operates."
          },
          {
            num: "02",
            title: "Fast & Clear on Mobile Phones",
            desc: "Most SME buyers and owners check everything from smartphones, so every screen is engineered mobile-first."
          },
          {
            num: "03",
            title: "Modular Room to Grow",
            desc: "Begin with a Company Profile or POS today; add online ordering or branch reporting later without rebuilding from scratch."
          },
          {
            num: "04",
            title: "Staff Training & Post-Launch Care",
            desc: "Plain-language user guides, live onboarding walkthroughs, and dependable technical support after go-live."
          }
        ]
      },
      workflowSection: {
        kicker: "04 / Safe, Transparent Workflow",
        title: "Five clear checkpoints so you always know what comes next.",
        lead: "Zero confusing tech jargon. Each milestone is reviewed and approved together before moving forward.",
        steps: [
          {
            num: "01",
            title: "Free Discovery",
            desc: "Share your current shop operations and goals via WhatsApp or a brief 15-minute call."
          },
          {
            num: "02",
            title: "Scope & Estimate",
            desc: "We outline the exact features, initial layout direction, timeline, and transparent custom quote."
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
            desc: "Official deployment to your domain backed by bug-fix warranty and responsive WhatsApp support."
          }
        ]
      },
      teamSection: {
        kicker: "05 / The Real Team",
        title: "Built directly by a focused, dedicated team you can count on.",
        lead: "You work directly with the builders—no middlemen. Our 5 developers and designers from SMK Telkom Purwokerto handle everything from discovery and design to launch and ongoing support.",
        trustLocationLabel: "Base & Meetings:",
        trustCta: "Say Hello on WhatsApp",
        photoPlaceholder: "[Real Team Photo]"
      },
      faqSection: {
        kicker: "06 / Frequently Asked Questions",
        title: "Honest answers to the questions business owners ask most.",
        lead: "Clear expectations around custom pricing, ease of use, content readiness, and ongoing support.",
        ctaPrompt: "Have a specific question about your shop or workflow?",
        ctaBtn: "Ask Directly on WhatsApp",
        items: [
          {
            q: "Are the package prices fixed, or can features be adjusted to our budget?",
            a: "Our Pricelist provides transparent baseline pricing across Ridge, Summit, and Zenith tiers plus optional AI Toppings. If your shop wants to add or trim specific features, we adjust the final quote openly before any build starts."
          },
          {
            q: "I am not technical. Will it be hard to update products or operate the cashier?",
            a: "Ease of use is our top priority. Admin and cashier screens are intentionally clean and straightforward on both phones and computers. Before handover, we run live training and provide a simple guide so you and your staff can update prices, stock, and products independently."
          },
          {
            q: "What if I do not have professional product photos, a logo, or website copy yet?",
            a: "We help you structure clear customer-facing copy and give practical smartphone photography guidelines so your catalog looks clean and credible without waiting months to launch."
          },
          {
            q: "Are there mandatory monthly software fees after launch?",
            a: "Custom build fees are scoped per project. Typical recurring costs are only standard domain (.com / .id) and hosting/server renewals scaled to your traffic, registered transparently under your own business name."
          },
          {
            q: "How long does a project take and how does payment work?",
            a: "Company profiles typically take 1-2 weeks, while custom POS systems or e-commerce stores take 2-5 weeks depending on feature depth. Payments are milestone-based (deposit upon scope approval, final balance once tested and ready to launch)."
          },
          {
            q: "Can we start with a Company Profile now and add POS or E-Commerce later?",
            a: "Yes. We often recommend starting with the highest-impact bottleneck first. Our architecture is modular so POS or online ordering can be layered in smoothly as your business scales."
          }
        ]
      },
      ctaBand: {
        kicker: "Zero-Pressure Start",
        title: "Not sure whether to start with a Profile, POS, or Online Store?",
        desc: "Tell us about your shop in a quick 10-minute WhatsApp chat. We will map the most practical starting point for free with zero obligation.",
        whatsappBtn: "Free WhatsApp Consultation",
        contactBtn: "Fill Short Form"
      },
      aboutPage: {
        kicker: "About Our Team",
        title: "A focused team of developers & designers building reliable digital systems for growing businesses.",
        lead: "RootUp is driven by 5 developers and designers from SMK Telkom Purwokerto combining product design, web engineering, and business workflow architecture to help local brands operate sharper.",
        visionKicker: "Our Perspective",
        visionTitle: "SME technology should feel effortless every day, not just impressive in a pitch.",
        visionBody: "Many great local businesses lose customers online or struggle with manual daily bookkeeping simply because existing tools feel rigid or intimidating. Our job is turning your real shop workflow into clean software you can rely on.",
        valuesTitle: "How We Operate",
        values: [
          {
            num: "01",
            title: "Complete Portfolio Honesty",
            desc: "We clearly distinguish interactive system demos from commissioned client work, with zero fabricated metrics or fake reviews."
          },
          {
            num: "02",
            title: "Plain Business Language",
            desc: "Owners should never have to decode developer jargon. Every recommendation is tied directly to trust, time saved, or sales clarity."
          },
          {
            num: "03",
            title: "Accountable Until Daily Adoption",
            desc: "A project is only done when you and your shop staff feel confident operating it smoothly every day."
          }
        ]
      },
      servicesPage: {
        kicker: "Custom Solutions",
        title: "Websites and business systems shaped around how your business actually works.",
        lead: "Choose the system and elevation package that matches your stage—with transparent promo pricing, real benefits, honest trade-offs, and optional AI Toppings.",
        detailHeading: "4 Core Solution Pillars",
        deliverablesLabel: "What Is Included",
        targetLabel: "Ideal For",
        estimateLabel: "Estimated Timeline",
        consultCta: "Request Custom Estimate",
        guideKicker: "Comparing Options?",
        guideTitle: "Share your daily shop bottleneck and we will recommend the leanest first step.",
        guideBody: "Not every business needs a full e-commerce platform on day one. Sometimes a focused profile with structured WhatsApp ordering creates immediate momentum. Chat with us for honest guidance."
      },
      projectsPage: {
        kicker: "Demos & Work",
        title: "Concrete blueprints of how we design and build SME systems.",
        lead: "Each showcase is modeled on real Indonesian SME workflows: Rupiah POS checkout, structured WhatsApp booking, and frictionless local online stores.",
        filterAll: "All Showcases",
        legendTitle: "Status Legend:",
        emptyTitle: "No showcases match this category yet.",
        emptyDesc: "Select another category or message us on WhatsApp to discuss a custom build for your business."
      },
      detailPage: {
        backToProjects: "All Showcases",
        metaCategory: "System Type",
        metaStatus: "Status",
        metaTarget: "Business Sector",
        metaYear: "Year",
        tocTitle: "Showcase Outline",
        sections: {
          overview: "01. System Overview",
          background: "02. Common Business Reality",
          challenges: "03. Owner Pain Points",
          solutions: "04. Proposed Custom Solution",
          features: "05. Key Operational Features",
          result: "06. Business Impact",
          demo: "07. Technical Foundation & Demo"
        },
        contributionLabel: "Showcase Status Transparency",
        techLabel: "Technical Stack",
        metricsTitle: "Performance & Technical Quality (Google Lighthouse)",
        metricsSource: "Verified via Google Lighthouse Desktop",
        metricsPerf: "PageSpeed",
        metricsA11y: "Accessibility",
        metricsBp: "Best Practices",
        metricsSeo: "SEO",
        metricsVerify: "Verify on PageSpeed Insights",
        liveBtn: "Open Interactive Demo",
        demoUnavailable: "The standalone interactive live demo is scheduled next in Phase B. The interface preview above shows the planned structure, and we are happy to walk you through it live via WhatsApp or video call.",
        nextProject: "View Next Showcase",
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
    { id: "pos-kasir", label: { id: "Sistem Kasir (POS)", en: "POS Cashier" } },
    { id: "ecommerce", label: { id: "Toko Online / E-Commerce", en: "Online Store / E-Commerce" } },
    { id: "custom-system", label: { id: "Sistem Custom", en: "Custom System" } }
  ],

  statusTypes: {
    demo: {
      className: "status-demo",
      label: { id: "Live Demo Showcase", en: "Live Demo Showcase" },
      desc: {
        id: "Contoh sistem & antarmuka buatan tim kami untuk mendemonstrasikan alur kerja nyata UMKM.",
        en: "System blueprint & interface built by our team to demonstrate real SME workflows."
      }
    },
    client: {
      className: "status-client",
      label: { id: "Client Project", en: "Client Project" },
      desc: {
        id: "Proyek komersial yang sudah dibangun dan digunakan langsung oleh usaha klien.",
        en: "Commercial system built for and used directly by a client business."
      }
    },
    custom: {
      className: "status-client",
      label: { id: "Custom Sesuai Kebutuhan", en: "Tailored Custom Build" },
      desc: {
        id: "Sistem website dirancang dari nol mengikuti alur unik, fitur, dan budget usaha Anda.",
        en: "Web system engineered from scratch around your unique workflow, features, and budget."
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
        id: "Meningkatkan kepercayaan calon klien saat Anda mengirim penawaran lewat WA, IG, atau ikut tender lokal.",
        en: "Elevates instant trust when sharing your link over WhatsApp, Instagram, or local business proposals."
      },
      target: {
        id: "UMKM jasa lokal (klinik, interior, bengkel, catering, kontraktor) dan brand yang belum punya website resmi.",
        en: "Local service SMEs (clinics, interior studios, workshops, catering) and brands launching their first official site."
      },
      highlights: {
        id: [
          "Tampilan rapi di HP dengan katalog layanan/produk terstruktur",
          "Integrasi Google Maps, jam buka, dan tombol booking ke WhatsApp",
          "Setup domain resmi, SSL aman, dan optimasi pencarian lokal (SEO)"
        ],
        en: [
          "Mobile-first layout with clear service or product catalog",
          "Google Maps, opening hours, and pre-filled WhatsApp booking flow",
          "Domain setup, SSL security, and local search SEO foundations"
        ]
      },
      deliverables: {
        id: [
          "Desain custom sesuai karakter usaha (bukan template pasaran)",
          "Halaman profil, galeri hasil kerja, daftar layanan, dan FAQ",
          "Form permintaan penawaran / booking jadwal terhubung ke WhatsApp",
          "Panduan singkat cara update konten + garansi perbaikan pasca-tayang"
        ],
        en: [
          "Custom visual design tailored to your brand identity",
          "Profile, work gallery, service breakdown, and customer FAQ",
          "Structured inquiry or booking intake routed to WhatsApp",
          "Simple content update guide plus post-launch bug warranty"
        ]
      }
    },
    {
      id: "pos-kasir",
      num: "02",
      stage: { id: "Tahap 2: Kontrol Operasional", en: "Stage 2: Ops Control" },
      title: { id: "Sistem Kasir (POS) & Stok Custom", en: "Custom POS Cashier & Inventory" },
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
      title: { id: "Sistem Custom (Booking, Antrean & Integrasi)", en: "Custom Systems (Booking, Queue & Ops)" },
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
          "Arsitektur sistem modular yang aman dan siap dikembangkan",
          "Uji coba menyeluruh pada skenario harian toko",
          "Dokumentasi penggunaan, pelatihan tim, dan opsi perawatan berkala"
        ],
        en: [
          "Joint operational workflow mapping before development begins",
          "Secure modular architecture built for long-term reliability",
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
        tag: { id: "Standar", en: "Standard" },
        specs: {
          id: [
            "1× sesi analisis kebutuhan",
            "3× revisi gratis (tahap pengerjaan)",
            "Domain sesuai kebutuhan klien (.com / .id / .my.id)",
            "Garansi bug awal (durasi menyesuaikan kompleksitas)"
          ],
          en: [
            "1× discovery & scope session",
            "3× free revisions during build",
            "Domain tailored to client needs (.com / .id / .my.id)",
            "Initial bug warranty (scaled to project complexity)"
          ]
        }
      },
      summit: {
        index: "02",
        tag: { id: "Pilihan Utama", en: "Recommended" },
        specs: {
          id: [
            "2× sesi analisis & review alur operasional",
            "5× revisi gratis (tahap pengerjaan)",
            "Domain sesuai kebutuhan klien + setup hosting awal",
            "Pelatihan tim & garansi maintenance awal"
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
            "Analisis penuh & perancangan arsitektur custom",
            "Revisi sampai klien setuju (sesuai lingkup disepakati)",
            "Domain sesuai kebutuhan klien + setup server penuh",
            "Handover akses penuh & pendampingan prioritas"
          ],
          en: [
            "Full discovery & custom system architecture",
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
        maintTitle: "Maintenance & Perawatan Berkala",
        maintNote: "Durasi garansi awal & biaya perawatan lanjutan menyesuaikan tingkat kompleksitas proyek klien (mencakup backup data, monitoring server, update keamanan, dan perbaikan kendala).",
        maintRates: [
          { tier: "Ridge", price: "Mulai Rp 150.000 / bln", desc: "Untuk website profil/katalog ringan (backup & cek performa berkala)." },
          { tier: "Summit", price: "Mulai Rp 300.000 / bln", desc: "Untuk sistem dengan database, dashboard admin, & transaksi aktif." },
          { tier: "Zenith", price: "Mulai Rp 550.000 / bln", desc: "Untuk sistem kompleks, integrasi API/gateway, multi-cabang, & respon prioritas." }
        ],
        paymentTitle: "Skema Pembayaran & Domain",
        paymentPoints: [
          "Pembayaran bertahap: DP 50% setelah rancangan disetujui, pelunasan 50% setelah sistem diuji coba dan siap tayang.",
          "Domain dipilih sesuai kebutuhan klien (.com, .id, .co.id, atau .my.id) dan didaftarkan transparan atas nama usaha Anda.",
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
        maintTitle: "Ongoing Maintenance & Care",
        maintNote: "Warranty duration and optional ongoing maintenance scale with project complexity (backups, uptime monitoring, security updates, troubleshooting).",
        maintRates: [
          { tier: "Ridge", price: "From IDR 150,000 / mo", desc: "For lightweight company profiles & static catalogs." },
          { tier: "Summit", price: "From IDR 300,000 / mo", desc: "For database-backed systems, admin dashboards & active orders." },
          { tier: "Zenith", price: "From IDR 550,000 / mo", desc: "For complex integrations, payment gateways, multi-branch & priority SLA." }
        ],
        paymentTitle: "Payment Milestones & Domain",
        paymentPoints: [
          "Staged payment: 50% deposit upon scope approval, 50% balance after testing and launch sign-off.",
          "Domains are chosen per client needs (.com, .id, .co.id, or .my.id) and registered transparently under your business.",
          "Official PDF proposal letters are available for management approval."
        ]
      }
    },
    copy: {
      id: {
        title: "Paket & Pricelist Transparan",
        lead: "Pilih sistem dan level elevasi yang pas dengan tahap usaha Anda—dari pijakan awal (Ridge), operasional utuh (Summit), hingga skala penuh (Zenith). Fitur fleksibel: bisa ditambah atau dikurangi sesuai alur usaha, harga menyesuaikan.",
        promoBadge: "Promo Early Partner · Khusus 5 Klien Pertama",
        promoNote: "Harga normal tetap tercantum sebagai acuan nilai sistem. Kuota promo terbatas untuk 5 proyek pertama.",
        pdfBtn: "Unduh Pricelist (PDF)",
        featuredBadge: "Pilihan Utama",
        standardsLabel: "Sudah Termasuk di Paket Ini",
        featuresLabel: "Fitur Utama",
        benefitsLabel: "Benefit untuk Usaha",
        limitationsLabel: "Catatan & Keterbatasan",
        estimateLabel: "Estimasi pengerjaan",
        ctaLabel: "Pilih Paket Ini",
        ctaFeaturedLabel: "Pilih Paket Summit",
        flexTitle: "Ingin ubah susunan fitur agar pas dengan budget?",
        flexBody: "Semua tier bersifat modular. Anda dapat mulai dari Ridge lalu naik ke Summit kapan saja, atau menyesuaikan daftar fitur sebelum proyek dimulai.",
        flexBtn: "Diskusi Custom via WA",
        aiTitle: "Topping AI untuk Website & Sistem Anda",
        aiLead: "Tambahkan kecerdasan AI ke salah satu dari 6 sistem di atas—mulai dari CS otomatis 24 jam, asisten rekomendasi paket, hingga analitik omzet langsung dari database.",
        aiBadge: "Opsional · Bisa Dipasang di Semua Sistem",
        aiCtaLabel: "Tambah Topping AI",
        aiApiNoteTitle: "Transparansi Biaya API AI:",
        aiApiNoteBody: "Biaya di atas adalah setup & integrasi sekali bayar. Untuk trafik ringan tersedia kuota gratis terbatas; untuk trafik chat tinggi, biaya token API bulanan mulai ~Rp 75rb–250rb/bulan sesuai pemakaian (atau memakai akun API milik bisnis Anda)."
      },
      en: {
        title: "Transparent Packages & Pricelist",
        lead: "Choose the system and elevation that match your business stage—from clean launch (Ridge), complete daily ops (Summit), to full scale (Zenith). Features are modular and price adjusts openly.",
        promoBadge: "Early Partner Promo · First 5 Clients",
        promoNote: "Standard pricing stays visible as our scope benchmark. Promo pricing applies to our first 5 projects.",
        pdfBtn: "Download Pricelist (PDF)",
        featuredBadge: "Recommended",
        standardsLabel: "Included in This Tier",
        featuresLabel: "Core Features",
        benefitsLabel: "Business Benefits",
        limitationsLabel: "Honest Trade-Offs",
        estimateLabel: "Estimated timeline",
        ctaLabel: "Select This Tier",
        ctaFeaturedLabel: "Select Summit Tier",
        flexTitle: "Want to tailor features to your budget?",
        flexBody: "Every tier is modular. Start on Ridge and upgrade anytime, or add/remove features before kickoff.",
        flexBtn: "Discuss Custom Scope",
        aiTitle: "AI Toppings for Your Website & System",
        aiLead: "Layer AI capabilities onto any of the 6 systems above—from 24/7 Q&A and smart product recommendations to live revenue analytics.",
        aiBadge: "Optional · Compatible With All 6 Systems",
        aiCtaLabel: "Add AI Topping",
        aiApiNoteTitle: "AI API Cost Transparency:",
        aiApiNoteBody: "Prices above cover one-time setup & integration. Light traffic can run on free quotas; higher chat volume carries pay-as-you-go LLM API usage (~IDR 75k–250k/mo) or connects to your own API key."
      }
    },
    systems: [
      {
        id: "company-profile",
        tabLabel: { id: "Company Profile", en: "Company Profile" },
        demoName: "Teras Vora Interior",
        demoUrl: "demos/ruang-karya-interior/index.html",
        summary: {
          id: "Untuk usaha jasa, kontraktor, interior, agensi, atau brand lokal yang butuh tampil meyakinkan di Google & WhatsApp.",
          en: "For service businesses, interior studios, contractors, and local brands that need instant credibility on Google & WhatsApp."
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
            estimate: { id: "5–7 hari kerja", en: "5–7 business days" },
            features: {
              id: [
                "Landing page 1–3 bagian utama (Profil, Layanan, Kontak)",
                "Desain responsif ringan di HP & desktop",
                "Tombol konsultasi WhatsApp otomatis",
                "Struktur SEO dasar & preview link sosial media"
              ],
              en: [
                "Clean 1–3 section landing page (About, Services, Contact)",
                "Fast mobile-first & desktop responsive layout",
                "Direct WhatsApp inquiry button",
                "Foundational SEO & social link preview"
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
            estimate: { id: "1–2 minggu", en: "1–2 weeks" },
            features: {
              id: [
                "Website multi-halaman (Beranda, Layanan, Portofolio, Tentang, Kontak)",
                "Galeri karya/katalog dengan filter kategori rapi",
                "Formulir leads terstruktur langsung ke WhatsApp & email",
                "SEO penuh (Sitemap, JSON-LD LocalBusiness, Open Graph)",
                "Integrasi Google Maps & Google Analytics"
              ],
              en: [
                "Multi-page site (Home, Services, Portfolio, About, Contact)",
                "Filterable project gallery & service showcase",
                "Structured inquiry form routed to WhatsApp & email",
                "Full technical SEO (Sitemap, JSON-LD, Open Graph)",
                "Google Maps & Google Analytics setup"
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
            level: { id: "Full Editorial & CMS", en: "Full Editorial & CMS" },
            normalPrice: "Rp 5.200.000",
            promoPrice: "Rp 3.650.000",
            savings: { id: "Hemat 30%", en: "Save 30%" },
            estimate: { id: "2–3 minggu", en: "2–3 weeks" },
            features: {
              id: [
                "Semua fitur Summit + Panel Admin (CMS) edit artikel/portofolio sendiri",
                "Dukungan 2 bahasa (Indonesia & Inggris) penuh",
                "Kalkulator estimasi biaya / form survei interaktif custom",
                "Animasi editorial halus & optimasi PageSpeed 95+",
                "Revisi sampai klien setuju & pendampingan prioritas"
              ],
              en: [
                "Everything in Summit + Admin CMS to edit projects & articles",
                "Full bilingual support (Indonesian & English)",
                "Custom interactive quote estimator / booking form",
                "Editorial motion craft & 95+ PageSpeed tuning",
                "Revisions until sign-off & priority care"
              ]
            },
            benefits: {
              id: [
                "Tim internal bisa update portofolio & promo kapan saja tanpa coding",
                "Tampil setara agensi/perusahaan besar untuk tender & klien korporat"
              ],
              en: [
                "Your team updates case studies and promos anytime without code",
                "Agency-grade credibility ready for corporate & tender pitches"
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
        id: "pos-kasir",
        tabLabel: { id: "Kasir POS & Stok", en: "POS & Inventory" },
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
            estimate: { id: "1–2 minggu", en: "1–2 weeks" },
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
            estimate: { id: "2–3 minggu", en: "2–3 weeks" },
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
                "Meminimalkan kebocoran stok & selisih kas harian secara nyata",
                "Pemilik bisa pantau omzet dan sisa stok kapan saja langsung dari HP"
              ],
              en: [
                "Cuts stock leakage and daily register discrepancies drastically",
                "Monitor live revenue and remaining stock anytime from your phone"
              ]
            },
            limitations: {
              id: [
                "Dirancang untuk 1 cabang aktif (belum sinkronisasi multi-cabang)",
                "Belum mencakup perhitungan resep bahan baku/HPP otomatis"
              ],
              en: [
                "Built for a single active outlet (no multi-branch sync yet)",
                "Does not include automated raw-ingredient COGS recipes"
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
            estimate: { id: "4–6 minggu", en: "4–6 weeks" },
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
                "Estimasi pengerjaan lebih panjang (4–6 minggu) karena arsitektur kompleks",
                "Membutuhkan koneksi internet stabil & sesi onboarding karyawan"
              ],
              en: [
                "Longer 4–6 week delivery due to multi-role architecture",
                "Requires stable shop internet & structured staff onboarding"
              ]
            }
          }
        ]
      },
      {
        id: "toko-online",
        tabLabel: { id: "Toko Online", en: "Online Store" },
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
            estimate: { id: "1–2 minggu", en: "1–2 weeks" },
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
            estimate: { id: "2–4 minggu", en: "2–4 weeks" },
            features: {
              id: [
                "Semua fitur Ridge + Panel Admin tambah/edit produk, harga & stok mandiri",
                "Pembayaran QRIS langsung masuk Dashboard Admin realtime (Tunai tetap ke WA)",
                "Stok berkurang otomatis & kode voucher/diskon promo",
                "Status pesanan (Diproses, Dikirim, Selesai) + riwayat omzet",
                "SEO produk & integrasi Meta Pixel / Google Analytics"
              ],
              en: [
                "Everything in Ridge + Admin panel to manage products, pricing & stock",
                "QRIS orders flow straight to live Admin Dashboard (Cash routes to WA)",
                "Auto stock updates & promo voucher codes",
                "Order status tracking (Processing, Shipped, Done) + sales log",
                "Product SEO & Meta Pixel / Google Analytics ready"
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
                "Verifikasi bukti QRIS masih dicek di dashboard (belum auto-verifikasi bank)",
                "Belum termasuk akun login member & hitung ongkir otomatis API ekspedisi"
              ],
              en: [
                "QRIS payments verified inside dashboard (no automatic bank webhook)",
                "Excludes customer accounts & automated courier shipping API"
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
            estimate: { id: "4–6 minggu", en: "4–6 weeks" },
            features: {
              id: [
                "Semua fitur Summit + Integrasi Payment Gateway (Midtrans/Xendit: VA, QRIS, E-Wallet)",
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
                "Transaksi berjalan otomatis dari bayar sampai konfirmasi tanpa klik manual admin",
                "Mendorong pembelian berulang lewat pengalaman belanja setara brand nasional"
              ],
              en: [
                "Hands-free automated checkout from payment to confirmation",
                "Boosts repeat orders with a national-brand shopping flow"
              ]
            },
            limitations: {
              id: [
                "Biaya transaksi payment gateway (~0,7%–Rp 4rb) mengikuti tarif penyedia resmi",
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
        id: "booking",
        tabLabel: { id: "Booking & Antrean", en: "Booking & Queue" },
        demoName: "Veralis Booking",
        demoUrl: "demos/selaras-booking/index.html",
        summary: {
          id: "Sistem reservasi jadwal & antrean untuk klinik, salon, barbershop, studio foto, maupun jasa konsultasi.",
          en: "Online appointment scheduling & queue control for clinics, salons, barbershops, studios, and services."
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
            estimate: { id: "1–2 minggu", en: "1–2 weeks" },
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
            estimate: { id: "2–3 minggu", en: "2–3 weeks" },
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
                "Menghilangkan jadwal ganda dan menekan angka pelanggan batal mendadak (no-show)",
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
            estimate: { id: "4–5 minggu", en: "4–5 weeks" },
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
        id: "live-tracking",
        tabLabel: { id: "Live Tracking Servis", en: "Live Service Tracking" },
        demoName: "Garasi Raka",
        demoUrl: "demos/garasi-raka-tracking/index.html",
        summary: {
          id: "Halaman cek status nota realtime untuk bengkel, servis HP/laptop, laundry, percetakan, maupun konveksi.",
          en: "Real-time job & ticket status tracker for repair workshops, laundries, print shops, and garment makers."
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
            estimate: { id: "1–2 minggu", en: "1–2 weeks" },
            features: {
              id: [
                "Halaman cek status menggunakan kode nota / plat nomor",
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
                "Usaha servis/produksi langsung terlihat modern dan terpercaya"
              ],
              en: [
                "Cuts repetitive 'is it ready yet?' messages every single day",
                "Elevates workshop or print-shop trust immediately"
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
            estimate: { id: "2–3 minggu", en: "2–3 weeks" },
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
            estimate: { id: "4–5 minggu", en: "4–5 weeks" },
            features: {
              id: [
                "Semua fitur Summit + Multi-teknisi & penugasan kerja (job assignment)",
                "Sinkronisasi stok sparepart/bahan baku otomatis saat dipakai",
                "Notifikasi otomatis ke WA pelanggan tiap status berubah",
                "Riwayat servis per pelanggan/kendaraan + klaim garansi digital",
                "Laporan performa teknisi, SLA waktu kerja & export Excel/PDF"
              ],
              en: [
                "Everything in Summit + Multi-technician job assignments",
                "Auto spare-part/material stock deduction per ticket",
                "Automated WhatsApp alerts on every stage change",
                "Customer/vehicle service history + digital warranty log",
                "Technician SLA reports & Excel/PDF exports"
              ]
            },
            benefits: {
              id: [
                "Operasional bengkel/konveksi skala besar terpantau end-to-end tanpa kertas",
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
                "Estimasi pengerjaan 4–5 minggu termasuk pelatihan teknisi & admin"
              ],
              en: [
                "Automated WhatsApp alerts require a third-party WA gateway",
                "4–5 week build window including technician & admin training"
              ]
            }
          }
        ]
      },
      {
        id: "katering-proposal",
        tabLabel: { id: "Katering & Proposal PDF", en: "Catering & PDF Quote" },
        demoName: "Dapur Nusa Catering",
        demoUrl: "demos/dapur-nusa-catering/index.html",
        summary: {
          id: "Sistem susun paket, hitung harga otomatis sesuai jumlah porsi/tamu, hingga cetak proposal penawaran PDF.",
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
            estimate: { id: "1–2 minggu", en: "1–2 weeks" },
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
            estimate: { id: "2–3 minggu", en: "2–3 weeks" },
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
            estimate: { id: "4–5 minggu", en: "4–5 weeks" },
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
                "Estimasi pengerjaan 4–5 minggu agar kalkulasi & PDF teruji penuh"
              ],
              en: [
                "Requires detailed upfront menu components & kitchen limits",
                "4–5 week build timeline to test all pricing & PDF edge cases"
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
            "24/7 AI chat widget embedded cleanly inside your website",
            "Trained on your services, pricing, hours & FAQ knowledge",
            "Hands off seamlessly to WhatsApp when human help is needed"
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
            "Memakai kuota API AI sesuai volume percakapan bulanan"
          ],
          en: [
            "Catalog context needs syncing after major price/menu changes",
            "Uses monthly AI API quota proportional to chat volume"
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
            "Membutuhkan biaya server & API bulanan sesuai trafik dan waktu integrasi +1–2 minggu"
          ],
          en: [
            "Requires monthly server/API costs based on traffic plus 1–2 extra weeks"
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
      name: { id: "Back-End, Kasir & Sistem Custom", en: "Back-End, POS & Custom Systems" },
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
      poster: "assets/videos/poster-kopi-sanna-pos.webp?v=2",
      summary: {
        id: "Rancangan sistem kasir (POS) berbasis web untuk kafe dan toko ritel agar pencatatan penjualan, pembayaran tunai/QRIS, struk digital, dan pemantauan stok harian berjalan cepat tanpa selisih.",
        en: "A web-based POS cashier system blueprint for cafes and retail shops designed to speed up checkout, cash/QRIS payments, digital receipts, and daily inventory control."
      },
      contributionNote: {
        id: "Status: Live Demo Showcase. Anda dapat langsung membuka demo interaktif untuk mencoba transaksi kasir, hitung kembalian, cetak struk digital, hingga restok di dashboard pemilik.",
        en: "Status: Live Demo Showcase. Open the interactive demo directly to test cashier checkout, change calculation, digital receipts, and live owner stock management."
      },
      caseStudy: {
        overview: {
          id: "Kedai Morva POS memperlihatkan bagaimana toko fisik dan kedai kopi dapat berpindah dari pencatatan nota kertas atau aplikasi kasir kaku menuju sistem kasir custom yang ringan dibuka di tablet maupun HP.",
          en: "Kedai Morva POS demonstrates how physical shops and cafes can move away from paper notebooks or bloated subscription apps toward a fast custom web cashier usable on tablets and phones."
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
      poster: "assets/videos/poster-ruang-karya-interior.webp",
      summary: {
        id: "Rancangan website company profile untuk bisnis jasa lokal agar portofolio pengerjaan, daftar layanan, dan jadwal survei/booking tampil meyakinkan dan langsung masuk ke WhatsApp.",
        en: "A company profile website blueprint for local service businesses pairing a curated work gallery and transparent process with structured WhatsApp consultation booking."
      },
      contributionNote: {
        id: "Status: Live Demo Showcase. Buka demo interaktif untuk mencoba filter galeri proyek, detail spesifikasi ruang, kalkulator estimasi biaya, dan jadwal survei ke WhatsApp.",
        en: "Status: Live Demo Showcase. Open the live demo to test project filtering, spec modals, the instant cost estimator, and WhatsApp survey booking."
      },
      caseStudy: {
        overview: {
          id: "Teras Vora Interior menunjukkan cara UMKM jasa lokal (seperti interior, klinik, catering, atau kontraktor) menyatukan foto hasil kerja yang tersebar di Instagram menjadi satu website resmi yang rapi dan siap menyaring calon klien serius.",
          en: "Teras Vora Interior shows how local service businesses (interiors, clinics, catering, contractors) turn scattered social posts into one structured official website that qualifies serious inquiries."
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
            "Curated work gallery with service categories and project scope notes",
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
      poster: "assets/videos/poster-karsa-goods.webp",
      summary: {
        id: "Rancangan toko online e-commerce untuk brand produk lokal lengkap dengan filter kategori, pilihan varian ukuran/warna, keranjang otomatis, voucher promo, dan checkout cepat via WhatsApp.",
        en: "An e-commerce storefront blueprint for local product brands featuring category filtering, size/color variants, live cart totals, promo codes, and flexible online or WhatsApp checkout."
      },
      contributionNote: {
        id: "Status: Live Demo Showcase. Buka demo interaktif untuk mencoba pilih varian, keranjang belanja, kode voucher HEMAT10 / ONGKIRFREE, serta simulasi checkout lengkap dan order WhatsApp.",
        en: "Status: Live Demo Showcase. Open the live demo to test variant selection, shopping cart, promo codes HEMAT10 / ONGKIRFREE, and full or WhatsApp checkout."
      },
      caseStudy: {
        overview: {
          id: "Nuvra Goods menggambarkan bagaimana UMKM fashion, kuliner kemasan, atau hampers dapat mengubah pengikut Instagram dan TikTok menjadi pembeli langsung di website toko sendiri tanpa tergerus biaya admin marketplace.",
          en: "Nuvra Goods illustrates how local fashion, packaged food, or gift brands convert Instagram and TikTok traffic into direct website orders without steep marketplace fees."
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
          id: "Memungkinkan toko menerima pesanan mandiri 24 jam dengan margin lebih sehat serta pengalaman belanja yang terasa setara brand besar.",
          en: "Enables 24/7 self-serve ordering with healthier margins and a shopping experience that elevates perceived brand quality."
        }
      }
    },
    {
      slug: "selaras-booking",
      featured: false,
      previewType: "custom-system",
      name: "Veralis Booking & Antrean",
      category: "custom-system",
      categoryLabel: { id: "Sistem Booking", en: "Booking System" },
      filterKeys: ["custom-system"],
      status: "demo",
      year: "2026",
      clientType: { id: "Klinik, Salon, Barbershop & Jasa Reservasi", en: "Clinics, Salons, Barbershops & Service Studios" },
      teamRole: { id: "Sistem Custom Booking Anti-Bentrok & Panel Antrean Live", en: "Custom Conflict-Free Booking & Live Queue System" },
      techStack: ["Booking Slot Anti-Bentrok", "Panel Resepsionis Live", "Nomor Antrean Otomatis", "Pengingat WA"],
      liveUrl: "demos/selaras-booking/index.html",
      metrics: {
        performance: 100,
        accessibility: 100,
        bestPractices: 100,
        seo: 100,
        loadTime: "1.5s",
        cls: "0.00"
      },
      video: "assets/videos/demo-selaras-booking.mp4",
      videoWebm: "assets/videos/demo-selaras-booking.webm",
      poster: "assets/videos/poster-selaras-booking.webp",
      summary: {
        id: "Contoh sistem custom reservasi jadwal dan antrean live (cocok untuk klinik, salon, bengkel, maupun jasa servis) agar jadwal tidak bentrok dan resepsionis mudah memantau giliran pelanggan.",
        en: "A custom online scheduling and live queue system demo (ideal for clinics, salons, workshops, and repair services) that prevents double-booking and streamlines front-desk operations."
      },
      contributionNote: {
        id: "Status: Live Demo Showcase. Buka demo interaktif untuk mencoba booking jam dari sisi pelanggan, mengunci slot anti-bentrok, lalu kelola antrean live dari Panel Resepsionis.",
        en: "Status: Live Demo Showcase. Open the live demo to book a time slot as a customer, see automatic slot locking, and manage the live queue from the Receptionist Panel."
      },
      caseStudy: {
        overview: {
          id: "Veralis Booking & Antrean memperlihatkan bagaimana tim kami membangun sistem operasional custom yang tidak tersedia di template website biasa: menyatukan reservasi pelanggan di HP dengan papan antrean resepsionis secara langsung.",
          en: "Veralis Booking & Queue demonstrates how our team builds tailored operational systems beyond standard websites, connecting mobile customer scheduling directly with a live front-desk queue board."
        },
        background: {
          id: "Banyak klinik lokal, salon, barbershop, hingga bengkel masih mencatat janji temu di buku agenda atau chat WhatsApp. Akibatnya jadwal sering bentrok, pelanggan menunggu terlalu lama di ruang tunggu, dan admin kewalahan mengirim pengingat satu per satu.",
          en: "Many local clinics, salons, barbershops, and workshops still log appointments in paper notebooks or chat threads, leading to double-bookings, long waiting times, and stressed receptionists."
        },
        challenges: {
          id: [
            "Jadwal dua pelanggan sering bentrok pada jam dan petugas yang sama karena pencatatan manual.",
            "Pelanggan tidak tahu slot jam mana yang masih kosong sehingga harus bolak-balik chat admin.",
            "Pemilik usaha sulit memantau jumlah kunjungan harian dan status layanan yang sedang berjalan."
          ],
          en: [
            "Two customers often get booked into the same slot due to manual notebook scheduling.",
            "Customers have to message back and forth just to ask which appointment hours are still open.",
            "Business owners lack clear visibility into daily bookings and live service status."
          ]
        },
        solutions: {
          id: "Kami merancang sistem dua sisi dalam satu web ringan: halaman Booking Pelanggan yang menampilkan slot jam tersedia secara real-time (otomatis mengunci slot setelah dipesan), serta Panel Resepsionis untuk memanggil antrean, mengubah status layanan, dan mengirim pengingat WhatsApp dalam 1 klik.",
          en: "We engineered a dual-mode web system: a Customer Booking flow showing real-time open time slots (auto-locking booked slots), paired with a Receptionist Panel to call queues, update service states, and trigger one-click WhatsApp reminders."
        },
        features: {
          id: [
            "Pilihan layanan dengan durasi & estimasi biaya jelas serta pilihan praktisi/petugas",
            "Pemilih slot jam anti-bentrok yang langsung terkunci otomatis setelah booking berhasil",
            "Nomor antrean otomatis lengkap dengan bukti reservasi siap simpan ke WhatsApp",
            "Panel Resepsionis dengan KPI kunjungan, update status live (Menunggu / Dilayani / Selesai), dan pengingat WA"
          ],
          en: [
            "Service picker with clear duration, estimated fee, and staff selection",
            "Conflict-free time slot grid that locks automatically upon confirmation",
            "Instant queue ticket generation with WhatsApp confirmation handoff",
            "Receptionist dashboard with live status controls (Waiting / Serving / Done) and WhatsApp reminders"
          ]
        },
        result: {
          id: "Membuktikan kemampuan tim RootUp membangun sistem operasional bisnis custom yang rapi, cepat dipelajari staf, dan bisa disesuaikan untuk berbagai industri jasa maupun operasional UMKM.",
          en: "Demonstrates RootUp's ability to engineer custom operational software that staff learn quickly and that adapts cleanly to diverse service and SME workflows."
        }
      }
    },
    {
      slug: "garasi-raka-tracking",
      featured: false,
      previewType: "custom-system",
      name: "Garasi Raka — Tracking Servis",
      category: "custom-system",
      categoryLabel: { id: "Sistem Live Tracking", en: "Live Tracking System" },
      filterKeys: ["custom-system"],
      status: "demo",
      year: "2026",
      clientType: { id: "Bengkel, Servis HP/Laptop, Laundry & Jasa Perbaikan", en: "Workshops, Device Repair, Laundry & Service Centers" },
      teamRole: { id: "Sistem Tracking Nota Realtime & Panel Mekanik Live", en: "Real-Time Service Ticket Tracking & Workshop Panel" },
      techStack: ["Cek Nota Realtime", "Timeline 5 Tahap", "Panel Mekanik Live", "Update Status WA"],
      liveUrl: "demos/garasi-raka-tracking/index.html",
      metrics: {
        performance: 100,
        accessibility: 96,
        bestPractices: 100,
        seo: 100,
        loadTime: "1.5s",
        cls: "0.01"
      },
      poster: "assets/videos/poster-garasi-raka.webp?v=2",
      summary: {
        id: "Sistem pelacakan status servis realtime untuk bengkel, servis gadget, atau laundry: pelanggan cukup masukkan kode nota untuk melihat tahapan pengerjaan & rincian biaya, sementara admin mengupdate progres live.",
        en: "A real-time service tracking system for workshops, gadget repair, and laundry shops: customers enter a ticket code to see live progress and itemized costs while staff update stages in one tap."
      },
      contributionNote: {
        id: "Status: Live Demo Showcase. Coba lacak nota aktif (SRV-2041 s/d SRV-2043), lalu pindah ke Panel Bengkel untuk membuat nota baru dan menggeser tahapan pengerjaan secara live.",
        en: "Status: Live Demo Showcase. Track active tickets (SRV-2041 to SRV-2043), then switch to the Workshop Panel to create new service tickets and advance stages live."
      },
      caseStudy: {
        overview: {
          id: "Garasi Raka memperlihatkan bagaimana usaha jasa perbaikan (bengkel motor/mobil, servis HP/laptop, percetakan, atau laundry) memangkas ratusan chat 'sudah selesai belum?' dengan halaman cek nota realtime yang transparan.",
          en: "Garasi Raka demonstrates how repair shops, print houses, and laundries eliminate repetitive status-check chats by giving customers a transparent live ticket tracker."
        },
        background: {
          id: "Admin bengkel dan jasa servis sering kewalahan membalas chat pelanggan yang menanyakan progres pengerjaan atau total biaya, sementara pencatatan kertas mudah terselip saat antrean padat.",
          en: "Repair shop admins spend hours answering repetitive status messages while paper job tickets easily go missing during busy periods."
        },
        challenges: {
          id: [
            "Pelanggan sering bertanya berulang lewat WhatsApp karena tidak tahu unitnya sudah sampai tahap apa.",
            "Rincian biaya jasa dan suku cadang baru terlihat saat pengambilan sehingga kadang memicu kesalahpahaman.",
            "Pemilik usaha sulit memantau jumlah unit aktif dan estimasi omzet harian secara cepat."
          ],
          en: [
            "Customers repeatedly message WhatsApp because they have no visibility into repair progress.",
            "Itemized service and parts costs are only shared at pickup, causing occasional surprises.",
            "Owners lack a real-time overview of active jobs and daily estimated revenue."
          ]
        },
        solutions: {
          id: "Kami merancang dua layar terpadu: Layar Pelanggan dengan pencarian kode nota + timeline 5 tahap pengerjaan + rincian biaya transparan, dan Panel Bengkel untuk mencatat nota baru, menggeser status secara live, serta mengirim update WA dalam 1 klik.",
          en: "We built two synchronized modes: a Customer Tracker with ticket lookup, 5-stage progress timeline, and transparent cost breakdown, paired with a Workshop Panel to log jobs, advance statuses live, and send one-click WhatsApp updates."
        },
        features: {
          id: [
            "Pelacakan kode nota servis instan lengkap dengan timeline 5 tahap dan nama mekanik bertugas",
            "Rincian estimasi biaya jasa & suku cadang yang transparan sebelum unit diambil",
            "Panel Bengkel live dengan KPI harian, form tambah nota baru, dan tombol geser tahap 1 klik",
            "Tautan kirim update progres otomatis ke WhatsApp pelanggan"
          ],
          en: [
            "Instant service ticket lookup with a 5-stage progress timeline and assigned technician",
            "Transparent itemized labor and parts estimate prior to pickup",
            "Live Workshop Panel with daily KPIs, new ticket intake form, and one-click stage advancement",
            "One-tap WhatsApp progress notification generator"
          ]
        },
        result: {
          id: "Menghemat waktu admin dari chat berulang sekaligus menaikkan rasa percaya pelanggan karena proses servis dan biayanya terbuka sejak awal.",
          en: "Frees staff from repetitive status inquiries while elevating customer trust through open progress and pricing visibility."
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
      techStack: ["Susun Menu Box Sendiri", "Kalkulator Grosir 5–10%", "Cetak Proposal PDF", "Order Rinci ke WA"],
      liveUrl: "demos/dapur-nusa-catering/index.html",
      metrics: {
        performance: 100,
        accessibility: 100,
        bestPractices: 100,
        seo: 100,
        loadTime: "1.5s",
        cls: "0.00"
      },
      poster: "assets/videos/poster-dapur-nusa.webp?v=2",
      summary: {
        id: "Sistem perencana menu katering acara (berbeda dari toko online ritel): panitia bisa memilih paket siap saji atau menyusun sendiri lauk per box, menghitung diskon grosir otomatis, lalu mencetak Proposal Penawaran Resmi (PDF).",
        en: "An interactive event catering planner distinct from retail e-commerce: organizers either pick curated packages or build custom meal boxes step-by-step, compute bulk discounts, and print a formal PDF quotation."
      },
      contributionNote: {
        id: "Status: Live Demo Showcase. Coba pindah ke mode 'Susun Menu Box Sendiri' untuk meracik isi kotak acara, atur jumlah porsi (diskon 5%–10% otomatis), lalu klik 'Lihat & Cetak Proposal Penawaran (PDF)'.",
        en: "Status: Live Demo Showcase. Switch to 'Susun Menu Box Sendiri' to build a custom meal box, adjust portion tiers (automatic 5%–10% bulk discount), and preview/print the formal PDF quotation."
      },
      caseStudy: {
        overview: {
          id: "Dapur Nusa Catering memperlihatkan bagaimana usaha katering dan kuliner acara dapat mengganti brosur PDF/foto WhatsApp yang berantakan menjadi katalog interaktif di mana panitia acara bisa langsung menghitung budget sendiri.",
          en: "Dapur Nusa Catering shows how catering businesses replace scattered PDF menus with an interactive catalog where event organizers calculate budgets instantly."
        },
        background: {
          id: "Calon pemesan katering kantor atau syukuran sering membandingkan beberapa vendor sekaligus. Jika harus menunggu admin menghitung manual estimasi 120 porsi plus buah dan air mineral, pelanggan sering berpindah ke vendor lain yang lebih cepat.",
          en: "Corporate and family event buyers often compare multiple caterers at once—waiting hours for a manual quote for 120 portions plus add-ons causes lost bookings."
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
          id: "Kami menggabungkan katalog paket visual yang menggugah selera dengan Kalkulator Paket Acara interaktif: pembeli pilih paket, geser jumlah porsi (diskon 5% dan 10% aktif otomatis), centang tambahan opsional, lalu kirim ringkasan pesanan terstruktur ke WhatsApp.",
          en: "We paired appetizing visual package cards with an interactive Event Package Calculator: buyers pick a package, adjust portions with automatic 5% and 10% bulk tiers, select add-ons, and send a complete order summary to WhatsApp."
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
          id: "Mempercepat proses penawaran dari hitungan jam menjadi hitungan detik sehingga calon pemesan acara lebih mantap langsung booking.",
          en: "Turns quoting from hours of back-and-forth into seconds of self-service clarity, helping event buyers commit faster."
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
        id: "Punya kebutuhan khusus di luar Company Profile, Kasir, atau Toko Online? Mulai dari halaman cek status servis/produksi realtime, portal reseller, hingga sistem internal—kita diskusiin dulu kendalanya lalu wujudkan jadi website yang benar-benar kepakai.",
        en: "Need something beyond a standard Company Profile, POS, or Online Store? From real-time repair/order status tracking and reseller portals to internal dashboards—we map your workflow first and engineer the exact website you need."
      },
      contributionNote: {
        id: "Status: Layanan Custom On-Demand. Ceritakan alur kerja dan budget usaha Anda via WhatsApp—kami bantu pecah pengerjaan per tahap agar ringan dan tepat guna.",
        en: "Status: On-Demand Custom Build. Share your workflow and budget on WhatsApp—we scope development in practical phases tailored to your business."
      },
      caseStudy: {
        overview: {
          id: "Setiap usaha punya alur operasional yang berbeda. Showcase ini merangkum layanan pembuatan website custom RootUp di mana kami memulai dari mendengarkan kendala harian Anda, bukan memaksakan template jadi.",
          en: "Every business runs differently. This track covers RootUp's bespoke web engineering service where we start from your daily operational bottlenecks rather than forcing a rigid template."
        },
        background: {
          id: "Banyak usaha lokal seperti bengkel, service HP/laptop, konveksi, percetakan, salon mobil, hingga bisnis distribusi membutuhkan fitur spesifik—seperti cek progres pesanan realtime oleh pelanggan atau panel admin khusus—yang tidak ada di template website biasa.",
          en: "Local businesses like repair shops, detailing studios, garment workshops, print houses, and distributors often need specific tools—such as real-time order tracking or custom admin dashboards—that off-the-shelf templates simply cannot provide."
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
          id: "Usaha Anda memiliki sistem website sendiri yang 100% mengikuti cara kerja tim—lebih rapi, hemat waktu admin, dan siap dikembangkan kapan saja.",
          en: "Your business gets a custom web system built 100% around how your team actually works—cleaner, faster, and ready to grow."
        }
      }
    }
  ]
};
