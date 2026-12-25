# Galeri Media

Situs statis khusus untuk menyimpan dan membagikan tautan foto/video melalui GitHub Pages. Tidak ada login, server, layanan upload, atau dependensi. File ditambahkan langsung ke proyek lalu dipublikasikan bersama situs.

## Menambahkan foto atau video

1. Taruh file di folder `media/`.
2. Buka `media-list.js` dan tambahkan entri ke `window.MEDIA_FILES`:

   ```js
   { name: "Foto kegiatan", path: "media/foto-kegiatan.jpg", type: "image" },
   { name: "Video acara", path: "media/video-acara.mp4", type: "video" },
   ```

3. Simpan perubahan dan unggah/push proyek ke GitHub.
4. Setelah GitHub Pages selesai memperbarui situs, buka halaman galeri dan klik **Salin tautan** pada file. Tautan itu dapat dipakai langsung pada web utama.

Untuk memakai media langsung di halaman web:

```html
<img src="https://NAMA-ANDA.github.io/NAMA-REPO/media/foto-kegiatan.jpg" alt="Foto kegiatan">
<video controls src="https://NAMA-ANDA.github.io/NAMA-REPO/media/video-acara.mp4"></video>
```

Ganti `NAMA-ANDA` dan `NAMA-REPO` sesuai alamat GitHub Pages Anda. Untuk situs yang diterbitkan dari root domain `NAMA-ANDA.github.io`, hapus bagian `NAMA-REPO` dari URL.

## Hosting di GitHub Pages

Unggah isi proyek ini ke sebuah repositori GitHub. Di **Settings → Pages**, pilih **Deploy from a branch**, pilih branch `main` dan folder `/(root)`, lalu simpan. Situs akan tersedia di alamat Pages repositori.

## Catatan penting

- Agar GitHub Pages gratis dapat digunakan, repositori biasanya perlu bersifat publik. Artinya foto dan video di dalamnya juga dapat diakses publik; jangan unggah file pribadi/rahasia.
- GitHub menolak file di atas 100 MB. Foto/video besar juga membuat repositori dan proses update menjadi berat. Kompres file sebelum menambahkannya; GitHub Pages lebih cocok untuk situs statis ringan, bukan penyimpanan atau distribusi video berukuran besar.
- Memisahkan repositori media dari repositori web utama menjaga file media tidak ikut berada di repositori utama. Pengunjung web utama tetap mengunduh media yang ditampilkan dari URL GitHub Pages.
