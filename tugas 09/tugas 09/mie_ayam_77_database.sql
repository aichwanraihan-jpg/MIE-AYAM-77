-- Database Tugas 09
-- Produk diambil dari proyek Tugas 5 Mie Ayam 77
-- MySQL / phpMyAdmin

CREATE DATABASE IF NOT EXISTS mie_ayam_77_db
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE mie_ayam_77_db;

DROP TABLE IF EXISTS payment;
DROP TABLE IF EXISTS order_item;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS customer;
DROP TABLE IF EXISTS product;
DROP TABLE IF EXISTS category;

CREATE TABLE category (
  category_id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  category_name VARCHAR(50) NOT NULL,
  PRIMARY KEY (category_id),
  UNIQUE KEY uk_category_name (category_name)
) ENGINE=InnoDB;

CREATE TABLE product (
  product_id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  category_id INT UNSIGNED NOT NULL,
  product_name VARCHAR(100) NOT NULL,
  description TEXT NULL,
  price DECIMAL(12,2) NOT NULL,
  image_name VARCHAR(255) NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (product_id),
  UNIQUE KEY uk_product_name (product_name),
  CONSTRAINT fk_product_category
    FOREIGN KEY (category_id) REFERENCES category (category_id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE customer (
  customer_id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  customer_name VARCHAR(80) NOT NULL,
  whatsapp VARCHAR(20) NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (customer_id)
) ENGINE=InnoDB;

CREATE TABLE orders (
  order_id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  customer_id INT UNSIGNED NOT NULL,
  order_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  status VARCHAR(30) NOT NULL DEFAULT 'Pending',
  notes VARCHAR(300) NULL,
  total_amount DECIMAL(12,2) NOT NULL DEFAULT 0,
  PRIMARY KEY (order_id),
  CONSTRAINT fk_orders_customer
    FOREIGN KEY (customer_id) REFERENCES customer (customer_id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE order_item (
  order_item_id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  order_id INT UNSIGNED NOT NULL,
  product_id INT UNSIGNED NOT NULL,
  quantity INT UNSIGNED NOT NULL,
  unit_price DECIMAL(12,2) NOT NULL,
  subtotal DECIMAL(12,2) NOT NULL,
  PRIMARY KEY (order_item_id),
  UNIQUE KEY uk_order_product (order_id, product_id),
  CONSTRAINT fk_order_item_order
    FOREIGN KEY (order_id) REFERENCES orders (order_id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_order_item_product
    FOREIGN KEY (product_id) REFERENCES product (product_id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT ck_quantity CHECK (quantity >= 1)
) ENGINE=InnoDB;

CREATE TABLE payment (
  payment_id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  order_id INT UNSIGNED NOT NULL,
  payment_method VARCHAR(30) NOT NULL,
  payment_status VARCHAR(30) NOT NULL DEFAULT 'Belum Dibayar',
  payment_date DATETIME NULL,
  amount DECIMAL(12,2) NOT NULL,
  PRIMARY KEY (payment_id),
  UNIQUE KEY uk_payment_order (order_id),
  CONSTRAINT fk_payment_order
    FOREIGN KEY (order_id) REFERENCES orders (order_id)
    ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

INSERT INTO category (category_name) VALUES
  ('Mie Ayam'),
  ('Bakso'),
  ('Minuman');

INSERT INTO product (category_id, product_name, description, price, image_name) VALUES
  (1, 'Mie Ayam Bakso', 'Mie ayam gurih disajikan dengan bakso.', 18000, 'mie ayam bakso.jpg'),
  (1, 'Mie Ayam Ceker', 'Mie ayam dengan ceker berbumbu.', 17000, 'mie ayam ceker.jpg'),
  (1, 'Mie Ayam Complete', 'Mie ayam dengan topping lengkap.', 22000, 'mie ayam complete.jpg'),
  (1, 'Mie Ayam Jamur', 'Mie ayam dengan topping jamur.', 18000, 'mie ayam jamur.jpg'),
  (1, 'Mie Ayam Yamin', 'Mie ayam yamin dengan cita rasa manis gurih.', 17000, 'mie ayam yamin.jpg'),
  (1, 'Mie Ayam Original', 'Mie ayam klasik dengan ayam berbumbu dan sayuran.', 15000, 'mie ayam original.jpg'),
  (2, 'Bakso Beranak Mercon', 'Bakso berisi dengan sensasi pedas mercon.', 25000, 'bakso beranak mercon.jpg'),
  (2, 'Bakso Goreng', 'Bakso goreng renyah untuk camilan.', 15000, 'bakso goreng.jpg'),
  (2, 'Bakso Keju', 'Bakso dengan isian keju.', 20000, 'bakso keju.jpg'),
  (2, 'Bakso Mercon', 'Bakso dengan isian pedas.', 20000, 'bakso mercon.jpg'),
  (2, 'Bakso Telur', 'Bakso dengan isian telur.', 18000, 'bakso telur.jpg'),
  (2, 'Bakso Urat', 'Bakso urat dengan tekstur kenyal.', 18000, 'bakso urat.jpg'),
  (3, 'Es Campur', 'Minuman dingin dengan campuran aneka isi.', 12000, 'es campur.jpg'),
  (3, 'Es Jeruk', 'Minuman jeruk segar disajikan dingin.', 8000, 'es jeruk.jpg'),
  (3, 'Es Teh', 'Teh manis segar dengan es.', 5000, 'es teh.jpg'),
  (3, 'Es Teler', 'Minuman segar dengan alpukat dan aneka isi.', 15000, 'es teler.jpg'),
  (3, 'Air Mineral', 'Air mineral kemasan.', 5000, 'air mineral.jpg'),
  (3, 'Jus Alpukat', 'Jus alpukat segar dengan sirup cokelat.', 12000, 'jus alpukat.jpg'),
  (3, 'Es Kelapa Muda', 'Air kelapa muda segar disajikan dingin.', 10000, 'es kelapa muda.jpg');

INSERT INTO customer (customer_name, whatsapp) VALUES
  ('Andi Pratama', '628123456789'),
  ('Siti Rahma', '628987654321');

INSERT INTO orders (customer_id, order_date, status, notes, total_amount) VALUES
  (1, '2026-11-25 12:10:00', 'Diproses', 'Tingkat pedas sedang', 54000),
  (2, '2026-11-25 13:25:00', 'Selesai', 'Tanpa bawang goreng', 27000);

INSERT INTO order_item (order_id, product_id, quantity, unit_price, subtotal) VALUES
  (1, 1, 2, 18000, 36000),
  (1, 15, 2, 5000, 10000),
  (1, 14, 1, 8000, 8000),
  (2, 3, 1, 22000, 22000),
  (2, 17, 1, 5000, 5000);

INSERT INTO payment (order_id, payment_method, payment_status, payment_date, amount) VALUES
  (1, 'COD', 'Belum Dibayar', NULL, 54000),
  (2, 'Tunai', 'Lunas', '2026-11-25 13:30:00', 27000);

