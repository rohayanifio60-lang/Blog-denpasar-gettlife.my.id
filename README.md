# Gett Life Journal — Aplikasi Massage Terbaik Denpasar Bali

Blog ulasan modern, cepat, SEO-friendly, dan responsif untuk perangkat mobile mengenai **Gett Life** sebagai salah satu **5 aplikasi massage terbaik di Denpasar Bali**, lengkap dengan keunggulan layanan, panduan cara booking 5 langkah, simulasi estimasi biaya referensi, arsip artikel, FAQ, dan backlink resmi ke Google Play Store.

- **Aplikasi Resmi Gett Life:** https://play.google.com/store/apps/details?id=net.gettlife.app
- **Target Subdomain:** `blog.gettlife.my.id`

## Fitur Utama

- **Desain Oranye Modern & Responsif:** Tata letak editorial bersih, mudah dibaca di layar smartphone maupun desktop.
- **Ulasan Lengkap & Keunggulan:** Pembahasan mendalam mengenai layanan massage panggilan di Denpasar dan area sekitar Bali.
- **Perbandingan 5 Aplikasi Massage Terbaik:** Dilengkapi filter kategori interaktif (`Semua`, `Panggilan`, `Marketplace`, `Spa Lokasi`).
- **Panduan Cara Booking Interaktif:** Langkah 01–05 yang bisa dipilih disertai checklist, tips, dan simulasi estimasi biaya referensi.
- **Arsip Artikel & FAQ:** Fitur pencarian artikel, filter kategori, modal baca penuh, dan akordeon Tanya Jawab.
- **Siap SEO:** Meta tags lengkap, OpenGraph, Twitter Card, Schema.org JSON-LD (`Blog`, `Article`, `ItemList`, `FAQPage`), `robots.txt`, dan `sitemap.xml`.

## Menjalankan Secara Lokal

Pastikan Node.js versi 20 atau lebih baru sudah terpasang.

```bash
npm install
npm run dev
```

Buka alamat lokal yang tampil di terminal (default `http://localhost:3000`).

### Perintah Penting

| Perintah | Kegunaan |
| --- | --- |
| `npm run dev` | Menjalankan server pengembangan Vite |
| `npm run build` | Membangun versi produksi ke folder `dist/` |
| `npm run preview` | Melihat pratinjau hasil build produksi secara lokal |
| `npm run lint` | Pengecekan tipe TypeScript (`tsc --noEmit`) |
| `npx tsx --test src/utils/blogUtils.test.ts` | Menjalankan unit test logika filter, progres baca, dan estimasi harga |

## Deployment Otomatis via GitHub Pages

Proyek ini sudah dilengkapi workflow GitHub Actions di `.github/workflows/deploy.yml` yang otomatis menjalankan unit test, pengecekan TypeScript, build Vite, dan deploy folder `dist/` ke GitHub Pages setiap ada `push` ke branch `main`.

### Langkah Aktivasi

1. Push proyek ini ke repository GitHub Anda (branch `main`).
2. Buka **Settings → Pages** di repository GitHub.
3. Pada bagian **Build and deployment → Source**, pilih **GitHub Actions**.
4. Workflow akan berjalan otomatis dan menerbitkan situs dari folder `dist/`.

### Konfigurasi Subdomain `blog.gettlife.my.id`

File `public/CNAME` sudah berisi `blog.gettlife.my.id` agar domain kustom tetap terpasang setiap kali deploy ulang.

Pada panel DNS domain `gettlife.my.id`, tambahkan catatan berikut:

| Tipe | Name / Host | Target / Value |
| --- | --- | --- |
| `CNAME` | `blog` | `<username-github-anda>.github.io` |

Setelah DNS aktif (biasanya beberapa menit hingga 24 jam):
1. Buka **Settings → Pages → Custom domain**, masukkan `blog.gettlife.my.id`, lalu klik **Save**.
2. Centang **Enforce HTTPS** begitu sertifikat TLS selesai diterbitkan oleh GitHub.

### Mengganti Nama Subdomain

Jika ingin memakai subdomain lain (misalnya `journal.gettlife.my.id`), ubah nilai `blog.gettlife.my.id` pada berkas berikut:

- `public/CNAME`
- `public/robots.txt`
- `public/sitemap.xml`
- `index.html` (tag `canonical`, `og:url`, dan JSON-LD)
- `src/data/blogData.ts` (`BLOG_CANONICAL_URL`)
- `src/components/SiteFooter.tsx`

## Catatan

- Tarif pada fitur **Estimasi Biaya Referensi Sesi** hanya berupa kisaran umum untuk simulasi awal; harga resmi selalu mengikuti informasi terbaru di dalam aplikasi Gett Life di Google Play Store.
- Tidak diperlukan API key rahasia untuk membangun maupun menjalankan situs statis ini.
