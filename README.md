# CLEOPATRA Digital Studio - Portfolio Website (MVP v1.0)

Website portofolio bilingual (**Bahasa Indonesia & English**) untuk **CLEOPATRA Digital Studio**, dibangun berdasarkan PRD v1.0 dengan fokus pada pembuktian kapabilitas melalui studi kasus, penjelasan layanan berorientasi bisnis, dan konversi lead via WhatsApp serta Contact Form.

## Struktur Halaman

- `index.html` - Homepage (8 section: Hero, About CLEOPATRA, Services, Selected Projects, Why Choose Us, Our Workflow, Our Team, Contact CTA)
- `about.html` - Profil studio, visi, nilai utama, dan tim inti
- `services.html` - Detail layanan (Web Development, UI/UX Design, Landing Page, Web Application)
- `projects.html` - Daftar portofolio lengkap dengan filter kategori dan legenda status proyek
- `project-detail.html` - Halaman Case Study terstruktur 10 bagian (`?slug=sanna-coffee`, `passgo`, `karya-ruang`)
- `contact.html` - Kanal WhatsApp langsung dan formulir inquiry tervalidasi

## Menjalankan Secara Lokal

Buka `index.html` langsung di browser, atau jalankan server statis lokal:

```bash
python -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## Konfigurasi Sebelum Rilis (PRD Bagian 15)

Perbarui data pada `assets/js/data.js` (`CLEOPATRA_DATA.config` dan `team`) serta domain produksi pada `sitemap.xml` dan `robots.txt`:

1. Ganti `whatsappNumber`, `email`, dan tautan `socials` dengan kontak resmi studio.
2. Opsional: isi `formEndpoint` dengan URL Formspree atau Web3Forms untuk penerusan email otomatis.
3. Sesuaikan daftar anggota tim dan tambahkan `liveUrl` pada proyek yang sudah tayang publik.
