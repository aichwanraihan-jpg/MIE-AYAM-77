USE mie_ayam_77_db;

-- 01. SELECT - Tampilkan semua kolom barang.
SELECT * FROM product;

-- 02. FROM - Tampilkan nama dari tabel kategori.
SELECT category_name FROM category;

-- 03. WHERE - Tampilkan barang dengan stok nol.
SELECT product_id, product_name, stock FROM product WHERE stock = 0;

-- 04. AS - Tampilkan nama dan harga dengan alias harga_rupiah.
SELECT product_name, price AS harga_rupiah FROM product;

-- 05. = - Tampilkan transaksi dengan status Selesai.
SELECT order_id, customer_id, status FROM orders WHERE status = 'Selesai';

-- 06. <> - Tampilkan transaksi selain status Selesai.
SELECT order_id, customer_id, status FROM orders WHERE status <> 'Selesai';

-- 07. > - Tampilkan barang dengan harga di atas Rp18.000.
SELECT product_id, product_name, price FROM product WHERE price > 18000;

-- 08. >= - Tampilkan barang dengan harga minimal Rp18.000.
SELECT product_id, product_name, price FROM product WHERE price >= 18000;

-- 09. < - Tampilkan barang dengan harga di bawah Rp18.000.
SELECT product_id, product_name, price FROM product WHERE price < 18000;

-- 10. <= - Tampilkan barang dengan harga maksimal Rp18.000.
SELECT product_id, product_name, price FROM product WHERE price <= 18000;

-- 11. BETWEEN - Tampilkan barang dalam rentang harga Rp15.000 sampai Rp20.000.
SELECT product_id, product_name, price
FROM product
WHERE price BETWEEN 15000 AND 20000;

-- 12. NOT BETWEEN - Tampilkan barang di luar rentang harga nomor 11.
SELECT product_id, product_name, price
FROM product
WHERE price NOT BETWEEN 15000 AND 20000;

-- 13. IN - Tampilkan barang dari kategori Mie Ayam atau Bakso.
SELECT p.product_id, p.product_name, c.category_name
FROM product AS p
JOIN category AS c ON c.category_id = p.category_id
WHERE p.category_id IN (
  SELECT category_id FROM category
  WHERE category_name IN ('Mie Ayam', 'Bakso')
);

-- 14. NOT IN - Tampilkan barang di luar kategori nomor 13.
SELECT p.product_id, p.product_name, c.category_name
FROM product AS p
JOIN category AS c ON c.category_id = p.category_id
WHERE p.category_id NOT IN (
  SELECT category_id FROM category
  WHERE category_name IN ('Mie Ayam', 'Bakso')
);

-- 15. LIKE - Cari barang yang namanya mengandung kata Bakso.
SELECT product_id, product_name FROM product WHERE product_name LIKE '%Bakso%';

-- 16. NOT LIKE - Cari barang yang namanya tidak mengandung kata Bakso.
SELECT product_id, product_name FROM product WHERE product_name NOT LIKE '%Bakso%';

-- 17. % - Cari barang yang namanya diawali teks Mie.
SELECT product_id, product_name FROM product WHERE product_name LIKE 'Mie%';

-- 18. _ - Cari nama barang dengan pola yang menggantikan tepat satu karakter.
SELECT product_id, product_name FROM product WHERE product_name LIKE 'Es Te_';

-- 19. IS NULL - Tampilkan pelanggan yang nomor HP-nya NULL.
SELECT customer_id, customer_name, whatsapp FROM customer WHERE whatsapp IS NULL;

-- 20. IS NOT NULL - Tampilkan pelanggan yang nomor HP-nya memiliki nilai.
SELECT customer_id, customer_name, whatsapp FROM customer WHERE whatsapp IS NOT NULL;

-- 21. AND - Tampilkan barang tersedia dengan harga di bawah Rp18.000.
SELECT product_id, product_name, price, stock
FROM product
WHERE stock > 0 AND price < 18000;

-- 22. OR - Tampilkan barang yang harganya di bawah Rp18.000 atau termasuk kategori Bakso.
SELECT p.product_id, p.product_name, p.price, c.category_name
FROM product AS p
JOIN category AS c ON c.category_id = p.category_id
WHERE p.price < 18000
   OR p.category_id = (
     SELECT category_id FROM category WHERE category_name = 'Bakso'
   );

-- 23. NOT - Tampilkan barang dengan kondisi stok bukan nol.
SELECT product_id, product_name, stock FROM product WHERE NOT (stock = 0);

-- 24. () - Tampilkan barang tersedia yang harganya maksimal Rp18.000 atau berkategori Bakso.
SELECT p.product_id, p.product_name, p.price, p.stock, c.category_name
FROM product AS p
JOIN category AS c ON c.category_id = p.category_id
WHERE p.stock > 0
  AND (p.price <= 18000 OR p.category_id = (
    SELECT category_id FROM category WHERE category_name = 'Bakso'
  ));

-- 25. DISTINCT - Tampilkan daftar status transaksi yang unik.
SELECT DISTINCT status FROM orders;

-- 26. ORDER BY - Urutkan barang dari harga tertinggi; ID barang menjadi urutan kedua.
SELECT product_id, product_name, price
FROM product
ORDER BY price DESC, product_id ASC;

-- 27. LIMIT - Tampilkan tiga barang termahal yang masih tersedia.
SELECT product_id, product_name, price, stock
FROM product
WHERE stock > 0
ORDER BY price DESC, product_id ASC
LIMIT 3;
