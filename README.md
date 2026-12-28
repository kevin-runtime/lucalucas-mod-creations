# LucaLucas Mod Creations

Website katalog mod statis yang bisa diedit dari VS Code. Katalog, filter, pencarian, urutan harga, project, detail mod, tutorial, dan kontak WhatsApp/TikTok dijalankan dari file lokal.

## Membuka website

1. Buka folder `lucas-mod-store` di VS Code.
2. Buka `index.html` di browser. Setelah mengubah file, simpan dengan Ctrl+S dan refresh browser.
3. Kalau tersedia, ekstensi VS Code Live Server dapat membuka halaman dan memuat ulang setelah file disimpan.

## Menambah atau mengubah mod

Edit `window.MOD_PRODUCTS` di `products.js`. Setiap item dapat menggunakan:

- `id`, `name`, `gameId`, `game`, `label`, `status`, dan `availability`
- `shortDescription`, `description`, `features`, `version`, `compatibility`
- `price`, `priceType` (`paid`, `free`, atau `contact`)
- `downloadCount` opsional; gunakan angka asli. Jika belum ada, kartu menampilkan `—`.
- `image`, `gallery`, `tutorialUrl`, `downloadUrl`, dan `purchaseUrl`
- `featuredOrder` untuk urutan tampilan awal

Taruh gambar mod di folder `assets`, lalu tulis lokasi relatifnya, misalnya `assets/mod-baru.png`. Gambar saat ini adalah contoh dan bisa diganti dengan thumbnail milikmu.

## Mengelola project

Edit `window.MOD_PROJECTS` di `products.js`. Tiap project memakai `title`, `game`, `gameId`, `description`, `image`, `productId`, dan `label`. Data project yang ada sekarang ditandai sebagai contoh.

## Mengaktifkan kontak, tutorial, dan download

- Isi `whatsappLink` dan `tiktokLink` di bagian `STORE_CONFIG` pada `products.js`.
- Tempel link YouTube ke `tutorialUrl` untuk menampilkan video tutorial.
- Isi `downloadUrl` hanya jika file unduhan sudah benar-benar tersedia.
- `purchaseUrl` bersifat opsional. Kalau belum diisi, tombol detail mengarahkan calon pembeli untuk bertanya ke admin.
- Website ini belum punya pembayaran otomatis atau server. Tombol tidak mengklaim transaksi atau download berhasil tanpa tautan yang diisi.

## Aset branding

- `assets/lucalucas-hero.png` — artwork hero yang kamu kirim.
- `assets/lucalucas-banner.png` — banner LucaLucas untuk bagian Tentang.
- `assets/red-wave-grid-bg.png` — background grid gelombang merah dengan blur.
- Aset gambar mod lama tetap berada di folder `assets` sebagai contoh katalog.
