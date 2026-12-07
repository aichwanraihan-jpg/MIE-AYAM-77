USE mie_ayam_77_db;

-- 1. Menampilkan pesanan beserta pelanggan
SELECT
  o.order_id,
  c.customer_name,
  c.whatsapp,
  o.order_date,
  o.status,
  o.total_amount
FROM orders AS o
JOIN customer AS c ON c.customer_id = o.customer_id
ORDER BY o.order_id;

-- 2. Menampilkan rincian barang pada setiap pesanan
SELECT
  o.order_id,
  c.customer_name,
  p.product_name,
  oi.quantity,
  oi.unit_price,
  oi.subtotal
FROM orders AS o
JOIN customer AS c ON c.customer_id = o.customer_id
JOIN order_item AS oi ON oi.order_id = o.order_id
JOIN product AS p ON p.product_id = oi.product_id
ORDER BY o.order_id, oi.order_item_id;

-- 3. Menghitung total transaksi per pesanan
SELECT
  o.order_id,
  c.customer_name,
  SUM(oi.subtotal) AS hasil_query_total
FROM orders AS o
JOIN customer AS c ON c.customer_id = o.customer_id
JOIN order_item AS oi ON oi.order_id = o.order_id
GROUP BY o.order_id, c.customer_name
ORDER BY o.order_id;

-- 4. Menampilkan jumlah produk dalam setiap kategori
SELECT
  c.category_name,
  COUNT(p.product_id) AS jumlah_produk
FROM category AS c
LEFT JOIN product AS p ON p.category_id = c.category_id
GROUP BY c.category_id, c.category_name
ORDER BY c.category_id;

-- 5. Menampilkan pembayaran beserta pelanggan
SELECT
  o.order_id,
  c.customer_name,
  pay.payment_method,
  pay.payment_status,
  pay.amount
FROM payment AS pay
JOIN orders AS o ON o.order_id = pay.order_id
JOIN customer AS c ON c.customer_id = o.customer_id
ORDER BY o.order_id;

