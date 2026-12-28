# VELTOR Auto Studio

Demo statis berbahasa Indonesia untuk bisnis auto detailing. Ada 42 halaman termasuk 35 detail paket. Semua gambar merupakan ilustrasi, termasuk perbandingan sebelum dan sesudah. Nama pelanggan, wilayah operasional, penawaran dan garansi adalah contoh. Situs memakai noindex.

[Desktop](docs/desktop.jpg) · [HP](docs/mobile.jpg) · [Sebelum](docs/sebelum.jpg) · [Proses 3D](docs/hasil.jpg) · [Sesudah](docs/sesudah.jpg)

## Menjalankan di laptop

Gunakan Node.js 24 dan npm. Dari terminal folder proyek jalankan perintah berikut.

```sh
npm ci
npm run dev
```

Buka alamat Local dari terminal. Gunakan browser dengan akselerasi grafis untuk melihat objek 3D. Halaman dihasilkan saat Vite mulai. Jangan mengedit HTML hasil generasi. Mulai ulang server setelah mengganti data atau templat.

```sh
npm run build
node verify.mjs
npm run preview
```

Hasil produksi berada di dist. Gunakan server HTTP. File 3D dimuat dinamis di beranda. Peringatan ukuran modul Three.js di atas 500 kB sebelum kompresi dapat muncul. Bila WebGL 2 tidak tersedia, poster tetap tampil. Panah kiri dan kanan memutar mobil, Home menghapus offset manual. Mode minim gerak menonaktifkan animasi gulir. Layar pendek memakai kontrol manual.

## Konfigurasi

- data.js memuat paket, cakupan, harga dalam ribuan rupiah, pengali kelas, area studio dan nomor WhatsApp. Isi whatsapp dengan nomor bisnis berawalan 62 tanpa spasi untuk membuka tautan draf. Pengguna tetap menentukan pengiriman.
- vite.config.js menghasilkan halaman, navigasi, promosi dan konten. Sesuaikan bonus Daily Gloss di beranda dan detail jika promosi berubah.
- app.js mengatur pembanding, kalkulasi, validasi dan garansi demo VLT-001. Booking mulai besok, Senin sampai Sabtu WIB, tanpa pemeriksaan kapasitas. Draf sementara hilang saat halaman dimuat ulang. Tidak ada penyimpanan, transaksi atau pesan otomatis.
- car.js mengatur kamera, pencahayaan dan kontrol. detailing.js mengatur cat, kaca, optik, roda, interior dan bayangan kontak untuk BMW M4. Model dinormalisasi sepanjang 4,7 m. ppf.js menggambar lapisan 3D pada panel cat. Warna biru menandai zona ilustratif dan bukan pola potong aktual.
- Sebelum dipakai klien, ganti seluruh data simulasi dan foto, tinjau ketentuan garansi, konfigurasi tujuan kontak dan integrasikan sistem jadwal yang memverifikasi kapasitas di server. Verifikasi hak penggunaan aset dan identitas merek. Aktifkan pengindeksan hanya untuk situs resmi.

## Atribusi

[BMW M4 Competition M Package](https://sketchfab.com/3d-models/bmw-m4-competition-m-package-5c0a2dafb1ad408d9fc9eeef9aee531b) oleh [𝙎𝙍𝙏 𝙋𝙚𝙧𝙛𝙤𝙢𝙖𝙣𝙘𝙚™](https://sketchfab.com/TheRealSRT), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Salinan sumber dan atribusi](https://github.com/lukaizj/car-mod-saas/blob/main/public/models/ATTRIBUTION.md). Geometri mesin tersembunyi dihapus, kap dipisahkan dan beberapa bagian interior serta trim disederhanakan. Kompresi memakai glTF Transform, Meshopt dan WebP. Material disesuaikan dan lampu tambahan dibuat di runtime. Poster dan gambar pembanding berasal dari render hasil adaptasi. Demo independen tanpa afiliasi dengan BMW.

Ilustrasi layanan dan galeri dibuat dengan AI. Lisensi Barlow Condensed dan Manrope ada di public bersama pemberitahuan Three.js dan Meshoptimizer. Runtime scroll dari [Scroll Craft](https://github.com/nateherkai/scroll-craft) mengikuti lisensi MIT di vendor/LICENSE.

## Transformasi 3D

Di beranda atau portofolio, gulir sampai bagian **Lihat bedanya**. Kamera mengitari mobil satu putaran. Kotoran menghilang dari depan ke belakang dan pantulan kembali muncul. Gulir balik untuk membalik proses. Geser langsung di atas mobil atau gunakan slider dan tombol panah, Home serta End. Saat pengurangan gerak aktif gunakan kontrol manual.

Model diunduh sekali per halaman. Objek pembanding dibuat mendekati layar dengan material tersendiri sehingga pilihan warna hero tidak mengubah demonstrasi merah. finish.js membuat butiran dan noda secara prosedural pada permukaan. Efek merupakan simulasi visual. Dua render WebP mengambil alih selama pemuatan atau jika WebGL 2 tidak tersedia.

## Pemasangan PPF

[Animasi saat pemasangan](docs/ppf-proses.jpg) · [Pratinjau desktop](docs/ppf.jpg) · [Pratinjau ponsel](docs/ppf-mobile.jpg)

Buka **Cek Harga → Cakupan film** atau akses `estimasi.html#ppf`. Pilih bumper depan, bumper dan kap, atau seluruh bodi. Kamera mengikuti area pilihan. Tepi film terangkat lalu menempel ke permukaan. Geser mobil atau gunakan panah kiri dan kanan untuk inspeksi. Home mengembalikan sudut awal. Tombol Putar ulang memulai lagi area terakhir. Dalam mode minim gerak cakupan akhir ditampilkan langsung. Browser tanpa WebGL 2 memakai poster ilustratif.

Harga di bawah pemilih area mengikuti kelas mobil. Klik **Gunakan paket ini** untuk menerapkan pratinjau ke kalkulator sebelum membuat draf booking. Tiga zona mewakili Bumper Guard, Front Essential dan Full Body. Material hanya menyorot bagian eksterior yang dipilih pada M4. Kap menggunakan geometri tersendiri. Batas bumper diperkirakan dari koordinat karena sebagian panel masih menyatu dengan sepatbor. Ganti batas dan nama mesh jika mengganti model.
