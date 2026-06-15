Langkah cepat untuk migrasi dan menjalankan proyek di Laragon

1) Pastikan folder proyek berada di `C:\laragon\www\PMB` (sudah benar).
2) Tempelkan gambar yang Anda lampirkan ke `public/images/logo.png`.
   - Ganti file `public/images/logo.png` (atau buat file baru dengan nama `logo.png`).

3) Buka terminal (PowerShell) di folder proyek, lalu jalankan:

```powershell
composer install
cp .env.example .env
php artisan key:generate
# Jika ingin menggunakan MySQL di Laragon, pastikan .env sudah sesuai dan buat database 'pmb'
php artisan migrate
npm install
npm run dev
```

4) Buka Laragon, jalankan Apache/Nginx + MySQL, lalu akses:

- http://localhost/PMB

Catatan:
- Saya sudah mengubah teks UI ke Bahasa Indonesia dan mengatur tema ke gelap.
- Jika ada error saat `npm run dev` terkait versi Tailwind/Vite/Vue, jalankan `npm ci`/sesuaikan dependensi di `package.json`.
- Untuk menampilkan gambar yang Anda kirim, pastikan `public/images/logo.png` ada. Jika Anda ingin saya menaruh file tersebut langsung ke repo, upload file gambar ke workspace atau beri saya akses filenya.
