# CLEOPATRA Digital Studio - Portfolio Website (UMKM & Toko Custom Systems)

Website portofolio bilingual (**Bahasa Indonesia & English**) dengan tema **Warm Minimalist + Forest Green**, dirancang khusus untuk membangun kepercayaan calon klien UMKM dan toko fisik yang dijangkau lewat WhatsApp dan Instagram.

## Struktur Halaman

- `index.html` - Beranda (Hero kontras dengan pratinjau interaktif 3 sistem, 3 Jalur Solusi UMKM, Showcase & Demo Sistem, Kenapa Custom, Alur Kerja Aman, Tim Asli 3-5 Orang, FAQ UMKM, CTA WhatsApp + tombol WA mengambang)
- `services.html` - Rincian solusi custom (Company Profile & Booking, Sistem Kasir POS & Stok, Toko Online E-Commerce, Integrasi Custom)
- `projects.html` - Daftar showcase dengan filter kategori dan keterangan status transparan
- `project-detail.html` - Detail showcase fitur & dampak bisnis (`?slug=kopi-sanna-pos`, `ruang-karya-interior`, `karsa-goods`)
- `about.html` - Cara pandang tim, prinsip kerja, dan profil tim inti
- `contact.html` - Konsultasi langsung WhatsApp dan formulir kebutuhan singkat tervalidasi

## Menjalankan Secara Lokal

Buka `index.html` langsung di browser, atau jalankan server statis lokal:

```bash
python -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## Konfigurasi Sebelum Dibagikan ke Klien

Perbarui `assets/js/data.js` (`CLEOPATRA_DATA.config`, `team`, dan `projects`):

1. Ganti `brandName` (jika berubah), `whatsappNumber`, `email`, `location`, dan `socials` dengan kontak resmi tim.
2. Ganti nama, peran, dan tambahkan path foto asli anggota tim di `team[i].photo`.
3. Setelah Tahap B selesai, isi `liveUrl` pada setiap proyek di `projects` agar tombol demo mengarah ke live demo interaktif.
4. Opsional: isi `formEndpoint` dengan URL Formspree atau Web3Forms untuk penerusan email otomatis.
