# The Westin Surabaya (Fiktif)

Website multi-halaman untuk studi kasus hotel **The Westin Surabaya**, dibuat dengan HTML5, CSS3, dan JavaScript murni (tanpa library).

> **Disclaimer:** Website ini dibuat untuk tugas mata kuliah **Literasi Digital** dan **bukan** merupakan situs resmi The Westin Surabaya. Harga, nomor telepon, email, promo, dan testimoni di dalamnya hanya contoh.

**Demo online:** https://moriarty60.github.io/Westin-Hotel-Surabaya-Fiktif-/

## Tentang Proyek

Tampilan website mengikuti gaya visual studi desain *Hotel Nostalgia UI/UX Design* (Natalia Polenchuk): palet cokelat espresso dan krem, kartu kamar berbentuk lengkung, dan bilah pemesanan melayang di bagian hero. Konten dan kodenya dibuat ulang untuk The Westin Surabaya, hotel yang terhubung langsung dengan Pakuwon Mall.

## Halaman

| Halaman | Isi |
| --- | --- |
| `index.html` | Beranda: hero, bilah pemesanan, pilihan kamar, fasilitas, destinasi, peta, testimoni, form kontak |
| `profil.html` | Cerita hotel, nilai layanan, galeri, dan daftar sumber gambar |
| `kamar.html` | Filter, daftar tipe kamar, dan FAQ |
| `fasilitas.html` | Sky Lounge, Magnolia Restaurant, Heavenly Spa, Infinity Pool, dan peta lokasi |
| `promo.html` | Staycation Weekend, Dining Package, Wellness Escape |
| `kontak.html` | Simulasi reservasi 3 tahap dan informasi kontak |

## Fitur

- Desain responsif untuk HP, tablet, dan laptop
- Loader pembuka, efek Ken Burns pada hero, dan navbar yang berubah saat di-scroll
- Animasi muncul bertahap saat scroll (`IntersectionObserver`)
- Efek hover pada kartu, foto, dan tombol
- FAQ accordion dan menu laci (drawer) untuk tampilan HP
- Modal konfirmasi untuk Cek Ketersediaan dan Klaim Promo
- Formulir reservasi bertahap dengan perhitungan ringkasan biaya otomatis
- Animasi otomatis nonaktif bagi pengguna yang mengaktifkan *reduce motion*

## Teknologi

- HTML5
- CSS3 (custom properties, grid, flexbox)
- JavaScript (vanilla)
- Font: [Montserrat](https://fonts.google.com/specimen/Montserrat) (Google Fonts)
- Hosting: GitHub Pages

## Palet Warna

| Warna | Kode | Penggunaan |
| --- | --- | --- |
| Warm Cream | `#F5F0EB` | Latar utama |
| Soft Beige | `#EDE4D7` | Kartu terang dan footer |
| Deep Espresso | `#2B2118` | Kartu gelap, widget, teks |
| Muted Gold | `#C8B296` | Aksen |

## Struktur Folder

```
.
├── index.html
├── profil.html
├── kamar.html
├── fasilitas.html
├── promo.html
├── kontak.html
├── style.css
├── script.js
└── README.md
```

## Cara Menjalankan

1. Unduh atau clone repositori ini:
   ```
   git clone https://github.com/moriarty60/Westin-Hotel-Surabaya-Fiktif-.git
   ```
2. Buka folder hasil clone.
3. Buka `index.html` di browser, atau gunakan ekstensi Live Server di VS Code.

Tidak perlu instalasi tambahan. Koneksi internet hanya dibutuhkan untuk memuat font, foto, dan peta.

## Catatan Penting untuk Pengembang

Nama file harus ditulis dengan huruf kecil semua (misalnya `script.js`, bukan `Script.js`). GitHub Pages membedakan huruf besar dan kecil, sedangkan Windows tidak.

## Sumber Gambar dan Kredit

- Semua foto berasal dari [Unsplash](https://unsplash.com) dan digunakan sesuai lisensi Unsplash. Daftar lengkapnya ada di halaman **Profil** (bagian "Sumber Gambar").
- Referensi desain: *Hotel Nostalgia UI/UX Design* oleh Natalia Polenchuk (Behance).

## Tim Pengembang

Tugas mata kuliah **Literasi Digital**

| Nama | Peran |
| --- | --- |
| M. Agung Satria Nur Ifansyah | Halaman Beranda, Profile, Design UI/UX, dan Animasi |
| Annisa Almagvira | Halaman Tipe Kamar dan Promo |
| Andin Ecca A.K | Halaman Fasilitas/Lokasi dan Kontak/Reservasi |

Dosen pengampu: Ahmad Yusuf M.Kom

---

*Proyek ini bersifat edukatif dan tidak berafiliasi dengan The Westin Surabaya atau Marriott International.*
