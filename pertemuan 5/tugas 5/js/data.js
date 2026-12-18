export const CATEGORIES = [
  { id: "semua", name: "Semua Menu" },
  { id: "mie-ayam", name: "Mie Ayam" },
  { id: "bakso", name: "Bakso" },
  { id: "minuman", name: "Minuman" },
];

// Harga di bawah adalah contoh; sesuaikan dengan harga usaha sebelum digunakan.
export const MENU_ITEMS = [
  {
    id: "mie-ayam-bakso",
    name: "Mie Ayam Bakso",
    category: "mie-ayam",
    description: "Mie ayam gurih disajikan dengan bakso.",
    price: 18000,
    image: "mie ayam bakso.jpg",
  },
  {
    id: "mie-ayam-ceker",
    name: "Mie Ayam Ceker",
    category: "mie-ayam",
    description: "Mie ayam dengan ceker berbumbu.",
    price: 17000,
    image: "mie ayam ceker.jpg",
  },
  {
    id: "mie-ayam-complete",
    name: "Mie Ayam Complete",
    category: "mie-ayam",
    description: "Mie ayam dengan topping lengkap.",
    price: 22000,
    image: "mie ayam complete.jpg",
  },
  {
    id: "mie-ayam-jamur",
    name: "Mie Ayam Jamur",
    category: "mie-ayam",
    description: "Mie ayam dengan topping jamur.",
    price: 18000,
    image: "mie ayam jamur.jpg",
  },
  {
    id: "mie-ayam-yamin",
    name: "Mie Ayam Yamin",
    category: "mie-ayam",
    description: "Mie ayam yamin dengan cita rasa manis gurih.",
    price: 17000,
    image: "mie ayam yamin.jpg",
  },
  {
    id: "mie-ayam-original",
    name: "Mie Ayam Original",
    category: "mie-ayam",
    description: "Mie ayam klasik dengan ayam berbumbu dan sayuran.",
    price: 15000,
    image: "mie ayam original.jpg",
  },
  {
    id: "bakso-beranak-mercon",
    name: "Bakso Beranak Mercon",
    category: "bakso",
    description: "Bakso berisi dengan sensasi pedas mercon.",
    price: 25000,
    image: "bakso beranak mercon.jpg",
  },
  {
    id: "bakso-goreng",
    name: "Bakso Goreng",
    category: "bakso",
    description: "Bakso goreng renyah untuk camilan.",
    price: 15000,
    image: "bakso goreng.jpg",
  },
  {
    id: "bakso-keju",
    name: "Bakso Keju",
    category: "bakso",
    description: "Bakso dengan isian keju.",
    price: 20000,
    image: "bakso keju.jpg",
  },
  {
    id: "bakso-mercon",
    name: "Bakso Mercon",
    category: "bakso",
    description: "Bakso dengan isian pedas.",
    price: 20000,
    image: "bakso mercon.jpg",
  },
  {
    id: "bakso-telur",
    name: "Bakso Telur",
    category: "bakso",
    description: "Bakso dengan isian telur.",
    price: 18000,
    image: "bakso telur.jpg",
  },
  {
    id: "bakso-urat",
    name: "Bakso Urat",
    category: "bakso",
    description: "Bakso urat dengan tekstur kenyal.",
    price: 18000,
    image: "bakso urat.jpg",
  },
  {
    id: "es-campur",
    name: "Es Campur",
    category: "minuman",
    description: "Minuman dingin dengan campuran aneka isi.",
    price: 12000,
    image: "es campur.jpg",
  },
  {
    id: "es-jeruk",
    name: "Es Jeruk",
    category: "minuman",
    description: "Minuman jeruk segar disajikan dingin.",
    price: 8000,
    image: "es jeruk.jpg",
  },
  {
    id: "es-teh",
    name: "Es Teh",
    category: "minuman",
    description: "Teh manis segar dengan es.",
    price: 5000,
    image: "es teh.jpg",
  },
  {
    id: "es-teler",
    name: "Es Teler",
    category: "minuman",
    description: "Minuman segar dengan alpukat dan aneka isi.",
    price: 15000,
    image: "es teler.jpg",
  },
  {
    id: "air-mineral",
    name: "Air Mineral",
    category: "minuman",
    description: "Air mineral kemasan.",
    price: 5000,
    image: "air mineral.jpg",
  },
  {
    id: "jus-alpukat",
    name: "Jus Alpukat",
    category: "minuman",
    description: "Jus alpukat segar dengan sirup cokelat.",
    price: 12000,
    image: "jus alpukat.jpg",
  },
  {
    id: "es-kelapa-muda",
    name: "Es Kelapa Muda",
    category: "minuman",
    description: "Air kelapa muda segar disajikan dingin.",
    price: 10000,
    image: "es kelapa muda.jpg",
  },
];

export function getMenuItem(productId) {
  return MENU_ITEMS.find((item) => item.id === productId);
}

export function formatPrice(amount, formatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
})) {
  return formatter.format(amount);
}
