# UndanganKita - Platform Undangan Digital

Platform pembuatan undangan digital modern, elegan, dan responsif untuk pernikahan dan wisuda. Dibuat dengan HTML5, Tailwind CSS, dan JavaScript vanilla tanpa memerlukan backend.

## Fitur Utama
- Pilih tema (nikah / wisuda) → editor → preview & generate
- Live preview real-time (tanpa refresh)
- Generate QR code & copy link
- Animasi elegan (fade, slide, zoom)
- Galeri foto (upload multiple jpg/png/jpeg)
- Embed Google Maps lokasi
- Desain modern, elegan, full responsive (PC, tablet, HP)
- Smooth scroll (AOS.js), slider galeri (Swiper.js), QRCode.js
- SEO optimized & user-friendly

## Tema Undangan
### Pernikahan
- **Ivory Elegance**: Tema dengan nuansa Soft Ivory & Rose Gold
- **Eucalyptus Modern**: Tema dengan nuansa Navy, Silver & hijau eucalyptus
- **Sakura Minimalis**: Tema dengan nuansa pastel pink dan ornamen sakura
- **Batik Tradisional**: Tema dengan nuansa coklat batik dan ornamen wayang

### Wisuda
- **Prestige**: Tema dengan nuansa Maroon & Gold
- **Formal**: Tema dengan nuansa Navy, Silver & Putih
- **Minimal**: Tema dengan nuansa Abu soft & putih bersih

## Cara Penggunaan
1. Buka halaman utama (index.html)
2. Pilih tema undangan yang diinginkan (pernikahan atau wisuda)
3. Isi data melalui editor sidebar interaktif
4. Lihat preview real-time
5. Generate QR code dan link untuk dibagikan
6. Bagikan link atau QR code kepada tamu undangan

## Struktur Proyek
```
UndanganKita/
├── index.html          # Halaman utama dengan pilihan tema
├── editor.html         # Halaman editor undangan
├── view.html           # Halaman untuk melihat undangan yang dibagikan
├── js/
│   ├── main.js         # JavaScript untuk halaman utama
│   ├── editor.js       # JavaScript untuk fungsi editor
│   └── templates.js    # Template HTML untuk berbagai tema undangan
```

## Teknologi yang Digunakan
- **HTML5**: Struktur halaman web
- **Tailwind CSS**: Framework CSS untuk styling modern dan responsif
- **JavaScript**: Interaktivitas dan manipulasi data
- **AOS.js**: Animasi scroll
- **Swiper.js**: Slider galeri foto
- **QRCode.js**: Generate QR code

## Cara Menjalankan Proyek
1. Clone atau download repository ini
2. Buka file `index.html` di browser web modern
3. Tidak memerlukan server atau instalasi tambahan

## Penyimpanan Data
Semua data disimpan di localStorage browser pengguna. Tidak ada database atau backend yang diperlukan.

## Kompatibilitas Browser
- Chrome (versi terbaru)
- Firefox (versi terbaru)
- Safari (versi terbaru)
- Edge (versi terbaru)

## Catatan Pengembangan
- Platform ini dirancang untuk berjalan sepenuhnya di sisi klien
- Semua gambar yang diunggah disimpan sebagai data URL di localStorage
- Untuk pengembangan lebih lanjut, dapat ditambahkan backend untuk penyimpanan data permanen