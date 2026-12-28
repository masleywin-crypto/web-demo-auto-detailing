# VELTOR Auto Studio — demo untuk UMKM Jabodetabek

Tujuan utama pemilik mobil adalah memilih perawatan, memahami harga dan menyiapkan permintaan jadwal. Acuan https://www.steinppf.com/ untuk alur portofolio menurut kendaraan, manfaat, paket, harga, lokasi dan garansi. Identitas, visual dan data penawaran terpisah.

- H1. Mobil sport langsung tampil. Gulir maju dan balik mengubah sudut kamera. Kontrol manual dan poster tersedia. Pilih area PPF untuk melihat cakupan ilustratif.
- H2. Kamera mengorbit 360° dari kotor ke mengilap pada beranda dan portofolio. Gerak mengikuti guliran dua arah atau kontrol manual. Foto tersedia bila WebGL tidak aktif.
- K1. Delapan kategori mencakup 35 paket dengan detail, perbandingan dan estimasi menurut kelas mobil. Pilihan tetap konsisten sampai draf.
- K2. Pengunjung bisa memfilter galeri, membaca panduan, melihat lokasi, promo, ulasan contoh dan FAQ.
- B1. Draf lokal berisi paket, mobil, cabang, tanggal dan waktu WIB. Validasi tanggal. Tanpa server, slot nyata, pembayaran atau pengiriman otomatis. Tautan WhatsApp hanya bila nomor tujuan dikonfigurasi.
- G1. Cek kode garansi contoh valid dan tidak dikenal. Tanpa penyimpanan data pribadi.
- QA. Bangun situs statis dengan Vite. Periksa tautan, harga, gerak, kontrol dan layout di 390, 768 dan 1440 piksel, mode minim gerak dan tanpa WebGL. Muat model terpisah dari konten. Poster di bawah 300 KB. Target model di bawah 3 MB. Bila perlu pulihkan versi dengan revert commit.

## Hasil verifikasi

- H1 lulus di Chromium WebGL 2 dengan SwiftShader pada lebar 390, 768 dan 1440 px. Periksa posisi 0°, 180°, 360°, balik ke 0°, geser manual dengan pointer, keyboard, tombol warna dan pengurangan gerak. Model akhir 2,298 MB dan poster 103 KB. Validasi GLB tanpa error, termasuk pemeriksaan render terpisah untuk ekstensi kompresi. Satu screenshot render awal timeout sebelum optimasi. Ketiga ukuran lulus pada build akhir.
- H2 lulus untuk guliran dua arah, seret penunjuk dan keyboard pada tiga lebar. Kontrol manual dan gulir menggerakkan kamera serta perubahan material. Foto menjadi tampilan cadangan.
- K1, K2, B1, G1 lulus pada cakupan demo. Pemeriksaan mencakup semua halaman tanpa WebGL dalam mode minim gerak, filter galeri, pemilihan paket, ganti kelas, perbandingan, pemilihan zona film, tanggal Minggu dan hari kerja, pemilihan cabang serta kode valid dan tidak dikenal. Audit axe di 390 px pada tujuh halaman utama dan satu detail tanpa temuan setelah koreksi.
- Instalasi bersih, build dan verify.mjs lulus dengan 724 referensi lokal dan 140 kombinasi harga. Belum diuji pada Safari, Firefox atau perangkat fisik. Waktu render pada GPU sasaran belum diukur. WhatsApp dan hosting publik belum diaktifkan.
