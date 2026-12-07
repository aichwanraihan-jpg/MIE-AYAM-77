# Tugas Pertemuan 10 - Praktikum SQL SELECT

Database latihan ini berbasis database toko Mie Ayam 77 dari Tugas 09.

## Berkas

- `mie_ayam_77_database.sql`: ekspor database terbaru, termasuk kolom stok dan data tambahan Tugas 10.
- `query_27.sql`: 27 query SELECT sesuai nomor pada lembar tugas.
- `hasil_27_query.docx`: daftar query bernomor dan ringkasan hasil yang diharapkan dari data pada ekspor.

## Data tambahan

Ekspor berisi kategori baru **Menu Spesial**, produk **Mie Ayam Spesial Tugas 10** seharga Rp30.000, pelanggan **Budi Santoso** tanpa nomor WhatsApp, dan transaksi baru untuk produk tersebut. Kolom `product.stock` ditambahkan untuk latihan kondisi stok; nomor WhatsApp pada `customer` dibuat boleh `NULL` untuk latihan `IS NULL`.

## Cara menjalankan

1. Di phpMyAdmin, impor `mie_ayam_77_database.sql`. Berkas ini membuat ulang tabel dalam database `mie_ayam_77_db`, jadi gunakan untuk mengganti data latihan sebelumnya.
2. Pilih database `mie_ayam_77_db`, buka tab **SQL**, lalu jalankan query dalam `query_27.sql` satu per satu sesuai nomor.
3. Simpan tangkapan layar tab SQL dan hasilnya untuk nomor 01-27. Sertakan juga tangkapan layar data tambahan (kategori, produk, pelanggan, dan transaksi).

Dokumen DOCX berisi query beserta ringkasan jumlah/baris kunci yang dapat dicocokkan dengan hasil phpMyAdmin. Tangkapan layar phpMyAdmin perlu diambil setelah berkas diimpor dan query dijalankan pada perangkat Anda; dokumen ini tidak mengklaim tangkapan layar yang belum diambil.
