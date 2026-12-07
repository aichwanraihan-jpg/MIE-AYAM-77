# Diagram Relasi Database Mie Ayam 77

```mermaid
erDiagram
  CATEGORY ||--o{ PRODUCT : memiliki
  CUSTOMER ||--o{ ORDERS : membuat
  ORDERS ||--|{ ORDER_ITEM : memuat
  PRODUCT ||--o{ ORDER_ITEM : tercantum_dalam
  ORDERS ||--|| PAYMENT : memiliki

  CATEGORY {
    int category_id PK
    varchar category_name
  }

  PRODUCT {
    int product_id PK
    int category_id FK
    varchar product_name
    text description
    decimal price
    varchar image_name
    tinyint is_active
  }

  CUSTOMER {
    int customer_id PK
    varchar customer_name
    varchar whatsapp
    datetime created_at
  }

  ORDERS {
    int order_id PK
    int customer_id FK
    datetime order_date
    varchar status
    varchar notes
    decimal total_amount
  }

  ORDER_ITEM {
    int order_item_id PK
    int order_id FK
    int product_id FK
    int quantity
    decimal unit_price
    decimal subtotal
  }

  PAYMENT {
    int payment_id PK
    int order_id FK
    varchar payment_method
    varchar payment_status
    datetime payment_date
    decimal amount
  }
```

Keterangan:
- Satu kategori dapat memiliki banyak produk.
- Satu pelanggan dapat membuat banyak pesanan.
- Satu pesanan dapat memuat banyak item.
- Satu produk dapat muncul pada banyak item pesanan.
- Satu pesanan memiliki satu catatan pembayaran.
