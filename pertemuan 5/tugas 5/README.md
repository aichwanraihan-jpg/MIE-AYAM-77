# Mie Ayam 77

Website statis untuk menampilkan menu, mengelola keranjang, dan membuat draf pesanan melalui WhatsApp.

## Menjalankan lokal

Gunakan server statis agar JavaScript module dapat dimuat:

```powershell
npx serve -l 5500
```

Buka `http://localhost:5500`.

## Hosting

GitHub Actions menerbitkan folder ini ke GitHub Pages melalui `.github/workflows/pages.yml`.

Sebelum dipublikasikan, perbarui konfigurasi nomor WhatsApp pada `js/config.js` dan data menu pada `js/data.js`.
