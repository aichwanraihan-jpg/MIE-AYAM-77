<?php
$pageTitle = 'Mie Ayam 77 - Menu';
?>
<!doctype html>
<html lang="id">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta
      name="description"
      content="Mie Ayam 77 menyediakan mie ayam, bakso, dan minuman favorit. Susun pesanan dengan mudah."
    >
    <title>Mie Ayam 77 Ã¢â‚¬â€ Menu</title>
    <link rel="stylesheet" href="css/style.css">
    <script type="module" src="java%20script/app.js"></script>
  </head>
  <body>
    <header class="site-header">
      <div class="container navbar">
        <a class="brand" href="#beranda" aria-label="Kembali ke beranda">
          <img src="assets/images/logo.jpg" alt="" width="48" height="48">
          <span id="business-name">Mie Ayam 77</span>
        </a>
        <nav aria-label="Navigasi utama">
          <ul class="nav-links">
            <li><a href="#menu">Menu</a></li>
            <li><a href="#pesanan">Keranjang <span aria-label="jumlah item">(<span id="cart-count">0</span>)</span></a></li>
            <li><a href="#tentang">Tentang</a></li>
          </ul>
        </nav>
      </div>
    </header>

    <main id="beranda">
      <section class="container hero" aria-labelledby="hero-title">
        <div class="hero-content">
          <span class="eyebrow">Hangat, lezat, dan siap menemani harimu</span>
          <h1 id="hero-title">Nikmati semangkuk kenyamanan.</h1>
          <p>
            Pilih mie ayam, bakso, dan minuman favoritmu. Masukkan ke keranjang
            untuk melihat ringkasan pesanan.
          </p>
          <a class="button" href="#menu">Lihat Menu</a>
        </div>
        <img
          class="hero-image"
          src="assets/images/mie ayam complete.jpg"
          alt="Sajian mie ayam lengkap"
          width="800"
          height="600"
        >
      </section>

      <section class="section menu-section" id="menu" aria-labelledby="menu-title">
        <div class="container">
          <div class="section-heading">
            <div>
              <span class="eyebrow">Dibuat untuk seleramu</span>
              <h2 id="menu-title">Menu Favorit</h2>
              <p>Pilih menu, lalu tekan Ã¢â‚¬Å“TambahÃ¢â‚¬Â untuk memasukkannya ke keranjang.</p>
            </div>
            <p id="menu-result-count" aria-live="polite">16 menu tersedia</p>
          </div>

          <div class="menu-tools">
            <label class="search-label" for="menu-search">Cari menu</label>
            <input
              id="menu-search"
              class="search-input"
              type="search"
              placeholder="Contoh: mie ayam atau es teh"
              autocomplete="off"
            >
            <div
              id="category-filter"
              class="category-filter"
              role="group"
              aria-label="Filter kategori menu"
            ></div>
          </div>

          <p id="menu-empty" class="empty-message" hidden></p>
          <div id="menu-grid" class="menu-grid" aria-live="polite">
            <article class="menu-card">
              <img src="assets/images/mie%20ayam%20bakso.jpg" alt="Mie Ayam Bakso" width="640" height="480" loading="lazy">
              <div class="menu-card-content"><h3>Mie Ayam Bakso</h3><p>Mie ayam gurih disajikan dengan bakso.</p><div class="menu-card-footer"><span class="price">Rp18.000</span><button class="button" type="button" data-action="add" data-product-id="mie-ayam-bakso">Tambah</button></div></div>
            </article>
            <article class="menu-card">
              <img src="assets/images/mie%20ayam%20ceker.jpg" alt="Mie Ayam Ceker" width="640" height="480" loading="lazy">
              <div class="menu-card-content"><h3>Mie Ayam Ceker</h3><p>Mie ayam dengan ceker berbumbu.</p><div class="menu-card-footer"><span class="price">Rp17.000</span><button class="button" type="button" data-action="add" data-product-id="mie-ayam-ceker">Tambah</button></div></div>
            </article>
            <article class="menu-card">
              <img src="assets/images/mie%20ayam%20complete.jpg" alt="Mie Ayam Complete" width="640" height="480" loading="lazy">
              <div class="menu-card-content"><h3>Mie Ayam Complete</h3><p>Mie ayam dengan topping lengkap.</p><div class="menu-card-footer"><span class="price">Rp22.000</span><button class="button" type="button" data-action="add" data-product-id="mie-ayam-complete">Tambah</button></div></div>
            </article>
            <article class="menu-card">
              <img src="assets/images/mie%20ayam%20jamur.jpg" alt="Mie Ayam Jamur" width="640" height="480" loading="lazy">
              <div class="menu-card-content"><h3>Mie Ayam Jamur</h3><p>Mie ayam dengan topping jamur.</p><div class="menu-card-footer"><span class="price">Rp18.000</span><button class="button" type="button" data-action="add" data-product-id="mie-ayam-jamur">Tambah</button></div></div>
            </article>
            <article class="menu-card">
              <img src="assets/images/mie%20ayam%20yamin.jpg" alt="Mie Ayam Yamin" width="640" height="480" loading="lazy">
              <div class="menu-card-content"><h3>Mie Ayam Yamin</h3><p>Mie ayam yamin dengan cita rasa manis gurih.</p><div class="menu-card-footer"><span class="price">Rp17.000</span><button class="button" type="button" data-action="add" data-product-id="mie-ayam-yamin">Tambah</button></div></div>
            </article>
            <article class="menu-card">
              <img src="assets/images/mie%20ayam%20original.jpg" alt="Mie Ayam Original" width="640" height="480" loading="lazy">
              <div class="menu-card-content"><h3>Mie Ayam Original</h3><p>Mie ayam klasik dengan ayam berbumbu dan sayuran.</p><div class="menu-card-footer"><span class="price">Rp15.000</span><button class="button" type="button" data-action="add" data-product-id="mie-ayam-original">Tambah</button></div></div>
            </article>
            <article class="menu-card">
              <img src="assets/images/bakso%20beranak%20mercon.jpg" alt="Bakso Beranak Mercon" width="640" height="480" loading="lazy">
              <div class="menu-card-content"><h3>Bakso Beranak Mercon</h3><p>Bakso berisi dengan sensasi pedas mercon.</p><div class="menu-card-footer"><span class="price">Rp25.000</span><button class="button" type="button" data-action="add" data-product-id="bakso-beranak-mercon">Tambah</button></div></div>
            </article>
            <article class="menu-card">
              <img src="assets/images/bakso%20goreng.jpg" alt="Bakso Goreng" width="640" height="480" loading="lazy">
              <div class="menu-card-content"><h3>Bakso Goreng</h3><p>Bakso goreng renyah untuk camilan.</p><div class="menu-card-footer"><span class="price">Rp15.000</span><button class="button" type="button" data-action="add" data-product-id="bakso-goreng">Tambah</button></div></div>
            </article>
            <article class="menu-card">
              <img src="assets/images/bakso%20keju.jpg" alt="Bakso Keju" width="640" height="480" loading="lazy">
              <div class="menu-card-content"><h3>Bakso Keju</h3><p>Bakso dengan isian keju.</p><div class="menu-card-footer"><span class="price">Rp20.000</span><button class="button" type="button" data-action="add" data-product-id="bakso-keju">Tambah</button></div></div>
            </article>
            <article class="menu-card">
              <img src="assets/images/bakso%20mercon.jpg" alt="Bakso Mercon" width="640" height="480" loading="lazy">
              <div class="menu-card-content"><h3>Bakso Mercon</h3><p>Bakso dengan isian pedas.</p><div class="menu-card-footer"><span class="price">Rp20.000</span><button class="button" type="button" data-action="add" data-product-id="bakso-mercon">Tambah</button></div></div>
            </article>
            <article class="menu-card">
              <img src="assets/images/bakso%20telur.jpg" alt="Bakso Telur" width="640" height="480" loading="lazy">
              <div class="menu-card-content"><h3>Bakso Telur</h3><p>Bakso dengan isian telur.</p><div class="menu-card-footer"><span class="price">Rp18.000</span><button class="button" type="button" data-action="add" data-product-id="bakso-telur">Tambah</button></div></div>
            </article>
            <article class="menu-card">
              <img src="assets/images/bakso%20urat.jpg" alt="Bakso Urat" width="640" height="480" loading="lazy">
              <div class="menu-card-content"><h3>Bakso Urat</h3><p>Bakso urat dengan tekstur kenyal.</p><div class="menu-card-footer"><span class="price">Rp18.000</span><button class="button" type="button" data-action="add" data-product-id="bakso-urat">Tambah</button></div></div>
            </article>
            <article class="menu-card">
              <img src="assets/images/es%20campur.jpg" alt="Es Campur" width="640" height="480" loading="lazy">
              <div class="menu-card-content"><h3>Es Campur</h3><p>Minuman dingin dengan campuran aneka isi.</p><div class="menu-card-footer"><span class="price">Rp12.000</span><button class="button" type="button" data-action="add" data-product-id="es-campur">Tambah</button></div></div>
            </article>
            <article class="menu-card">
              <img src="assets/images/es%20jeruk.jpg" alt="Es Jeruk" width="640" height="480" loading="lazy">
              <div class="menu-card-content"><h3>Es Jeruk</h3><p>Minuman jeruk segar disajikan dingin.</p><div class="menu-card-footer"><span class="price">Rp8.000</span><button class="button" type="button" data-action="add" data-product-id="es-jeruk">Tambah</button></div></div>
            </article>
            <article class="menu-card">
              <img src="assets/images/es%20teh.jpg" alt="Es Teh" width="640" height="480" loading="lazy">
              <div class="menu-card-content"><h3>Es Teh</h3><p>Teh manis segar dengan es.</p><div class="menu-card-footer"><span class="price">Rp5.000</span><button class="button" type="button" data-action="add" data-product-id="es-teh">Tambah</button></div></div>
            </article>
            <article class="menu-card">
              <img src="assets/images/es%20teler.jpg" alt="Es Teler" width="640" height="480" loading="lazy">
              <div class="menu-card-content"><h3>Es Teler</h3><p>Minuman segar dengan alpukat dan aneka isi.</p><div class="menu-card-footer"><span class="price">Rp15.000</span><button class="button" type="button" data-action="add" data-product-id="es-teler">Tambah</button></div></div>
            </article>
            <article class="menu-card">
              <img src="assets/images/air%20mineral.jpg" alt="Air Mineral" width="640" height="480" loading="lazy">
              <div class="menu-card-content"><h3>Air Mineral</h3><p>Air mineral kemasan.</p><div class="menu-card-footer"><span class="price">Rp5.000</span><button class="button" type="button" data-action="add" data-product-id="air-mineral">Tambah</button></div></div>
            </article>
            <article class="menu-card">
              <img src="assets/images/jus%20alpukat.jpg" alt="Jus Alpukat" width="640" height="480" loading="lazy">
              <div class="menu-card-content"><h3>Jus Alpukat</h3><p>Jus alpukat segar dengan sirup cokelat.</p><div class="menu-card-footer"><span class="price">Rp12.000</span><button class="button" type="button" data-action="add" data-product-id="jus-alpukat">Tambah</button></div></div>
            </article>
            <article class="menu-card">
              <img src="assets/images/es%20kelapa%20muda.jpg" alt="Es Kelapa Muda" width="640" height="480" loading="lazy">
              <div class="menu-card-content"><h3>Es Kelapa Muda</h3><p>Air kelapa muda segar disajikan dingin.</p><div class="menu-card-footer"><span class="price">Rp10.000</span><button class="button" type="button" data-action="add" data-product-id="es-kelapa-muda">Tambah</button></div></div>
            </article>
          </div>
        </div>
      </section>

      <section class="section" id="pesanan" aria-labelledby="cart-title">
        <div class="container order-layout">
          <div class="order-intro">
            <span class="eyebrow">Satu langkah lagi</span>
            <h2 id="cart-title" class="section-title">Keranjang &amp; Pesanan</h2>
            <p>
              Periksa pilihanmu sebelum menghubungi penjual. Harga yang tampil
              merupakan harga contoh dan dapat disesuaikan.
            </p>
            <div id="cart-empty" class="empty-message">
              Keranjang masih kosong. Pilih menu untuk mulai memesan.
            </div>
            <div id="cart-items" class="cart-items" aria-live="polite"></div>
            <div class="cart-total-row">
              <span>Total sementara</span>
              <strong id="cart-total">Rp0</strong>
            </div>
          </div>

          <form id="order-form" class="order-form">
            <h3>Data Pemesan</h3>
            <p class="form-note">
              Data ini akan dicantumkan di draf WhatsApp. Pesan tidak dikirim
              otomatis.
            </p>
            <label for="customer-name">Nama</label>
            <input
              id="customer-name"
              name="name"
              type="text"
              minlength="2"
              maxlength="80"
              autocomplete="name"
              placeholder="Nama kamu"
              required
            >

            <label for="customer-phone">Nomor WhatsApp</label>
            <input
              id="customer-phone"
              name="phone"
              type="tel"
              autocomplete="tel"
              placeholder="Contoh: 081234567890"
              required
            >

            <label for="order-notes">Catatan (opsional)</label>
            <textarea
              id="order-notes"
              name="notes"
              rows="3"
              maxlength="300"
              placeholder="Contoh: tingkat pedas atau catatan pesanan"
            ></textarea>

            <button class="button submit-button" type="submit">
              Lanjutkan ke WhatsApp
            </button>
            <p class="form-note">
              Tombol aktif setelah nomor WhatsApp usaha diisi di
              <code>java script/config.js</code>.
            </p>
          </form>
          <p id="order-status" class="order-status" aria-live="polite"></p>
        </div>
      </section>

      <section class="section about-section" id="tentang" aria-labelledby="about-title">
        <div class="container about">
          <div>
            <span class="eyebrow">Terima kasih sudah mampir</span>
            <h2 id="about-title" class="section-title">Makan enak, hati senang.</h2>
            <p>
              Pilih hidangan favoritmu dari daftar menu. Untuk ketersediaan,
              harga terbaru, dan konfirmasi pesanan, silakan hubungi penjual.
            </p>
          </div>
          <img
            src="assets/images/logo.jpg"
            alt="Logo usaha"
            width="500"
            height="390"
            loading="lazy"
          >
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="container">
        <p><strong id="footer-business-name">Mie Ayam 77</strong></p>
        <p>Terima kasih telah mendukung usaha kami.</p>
      </div>
    </footer>

    <noscript>
      <p class="noscript-message">
        Aktifkan JavaScript di browser untuk melihat menu dan menggunakan keranjang.
      </p>
    </noscript>
  </body>
</html>
