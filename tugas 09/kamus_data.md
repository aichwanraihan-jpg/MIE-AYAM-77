# Kamus Data Mie Ayam 77

| Tabel | Kolom | Tipe | Kunci | Fungsi |
|---|---|---|---|---|
| category | category_id | INT UNSIGNED | PK | Identitas kategori |
| category | category_name | VARCHAR(50) | UNIQUE | Nama kategori |
| product | product_id | INT UNSIGNED | PK | Identitas produk |
| product | category_id | INT UNSIGNED | FK | Relasi ke kategori |
| product | product_name | VARCHAR(100) | UNIQUE | Nama produk |
| product | description | TEXT | - | Deskripsi produk |
| product | price | DECIMAL(12,2) | - | Harga produk |
| product | image_name | VARCHAR(255) | - | Nama berkas gambar |
| product | is_active | TINYINT(1) | - | Status aktif produk |
| customer | customer_id | INT UNSIGNED | PK | Identitas pelanggan |
| customer | customer_name | VARCHAR(80) | - | Nama pelanggan |
| customer | whatsapp | VARCHAR(20) | - | Nomor WhatsApp pelanggan |
| customer | created_at | DATETIME | - | Waktu pelanggan dibuat |
| orders | order_id | INT UNSIGNED | PK | Identitas pesanan |
| orders | customer_id | INT UNSIGNED | FK | Relasi ke pelanggan |
| orders | order_date | DATETIME | - | Waktu pesanan |
| orders | status | VARCHAR(30) | - | Status pesanan |
| orders | notes | VARCHAR(300) | - | Catatan pesanan |
| orders | total_amount | DECIMAL(12,2) | - | Total pesanan |
| order_item | order_item_id | INT UNSIGNED | PK | Identitas baris produk |
| order_item | order_id | INT UNSIGNED | FK | Relasi ke pesanan |
| order_item | product_id | INT UNSIGNED | FK | Relasi ke produk |
| order_item | quantity | INT UNSIGNED | - | Jumlah produk |
| order_item | unit_price | DECIMAL(12,2) | - | Harga satuan pada transaksi |
| order_item | subtotal | DECIMAL(12,2) | - | Harga dikali jumlah |
| payment | payment_id | INT UNSIGNED | PK | Identitas pembayaran |
| payment | order_id | INT UNSIGNED | FK, UNIQUE | Relasi ke pesanan |
| payment | payment_method | VARCHAR(30) | - | Metode pembayaran |
| payment | payment_status | VARCHAR(30) | - | Status pembayaran |
| payment | payment_date | DATETIME | - | Waktu pembayaran |
| payment | amount | DECIMAL(12,2) | - | Nominal pembayaran |
