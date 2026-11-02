import {
  BUSINESS_NAME,
  BUSINESS_WHATSAPP,
  CURRENCY_FORMATTER,
  MAX_QUANTITY,
} from "./config.js";
import { CATEGORIES, MENU_ITEMS, formatPrice } from "./data.js";
import {
  addItem,
  createEmptyCart,
  getCartSummary,
  removeItem,
  setQuantity,
} from "./cart.js";
import { createWhatsAppUrl, validateCustomer } from "./checkout.js";
import { loadCart, saveCart } from "./storage.js";

const IMAGE_BASE = "assets/images/";
const SELECTORS = {
  menu: "#menu-grid",
  cart: "#cart-items",
  total: "#cart-total",
  count: "#cart-count",
  empty: "#cart-empty",
  search: "#menu-search",
  filters: "[data-category]",
  form: "#order-form",
  status: "#order-status",
};

function requiredElement(selector) {
  const element = document.querySelector(selector);
  if (!element) {
    throw new Error(`Elemen wajib ${selector} tidak ditemukan di halaman.`);
  }
  return element;
}

function makeElement(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function announce(message, isError = false) {
  const status = document.querySelector(SELECTORS.status);
  if (!status) {
    if (message) console.warn(message);
    return;
  }
  status.textContent = message;
  status.setAttribute("role", isError ? "alert" : "status");
}

function createMenuCard(product) {
  const card = makeElement("article", "menu-card");
  const image = makeElement("img");
  image.src = `${IMAGE_BASE}${product.image}`;
  image.alt = product.name;
  image.loading = "lazy";
  image.width = 640;
  image.height = 480;
  image.addEventListener("error", () => {
    image.alt = `Gambar ${product.name} tidak tersedia`;
    image.hidden = true;
  }, { once: true });

  const content = makeElement("div", "menu-card-content");
  const title = makeElement("h3", "", product.name);
  const description = makeElement("p", "", product.description);
  const footer = makeElement("div", "menu-card-footer");
  const price = makeElement("span", "price", formatPrice(product.price, CURRENCY_FORMATTER));
  const addButton = makeElement("button", "button", "Tambah");
  addButton.type = "button";
  addButton.dataset.action = "add";
  addButton.dataset.productId = product.id;
  addButton.setAttribute("aria-label", `Tambah ${product.name} ke keranjang`);
  footer.append(price, addButton);
  content.append(title, description, footer);
  card.append(image, content);
  return card;
}

function renderMenu(menuElement, search = "", category = "semua") {
  const query = search.trim().toLocaleLowerCase("id");
  const filtered = MENU_ITEMS.filter((product) => {
    const matchesSearch = `${product.name} ${product.description}`
      .toLocaleLowerCase("id")
      .includes(query);
    return matchesSearch &&
      (category === "semua" || product.category === category);
  });

  menuElement.replaceChildren(...filtered.map(createMenuCard));

  const resultCount = document.querySelector("#menu-result-count");
  if (resultCount) {
    resultCount.textContent = `${filtered.length} menu ditemukan`;
  }

  const emptyMessage = document.querySelector("#menu-empty");
  if (emptyMessage) {
    emptyMessage.hidden = filtered.length > 0;
    emptyMessage.textContent = "Menu tidak ditemukan. Coba kata kunci atau kategori lain.";
  }
}

function createCartLine(line) {
  const row = makeElement("article", "cart-item");
  const description = makeElement("div", "cart-item-info");
  description.append(
    makeElement("h3", "", line.product.name),
    makeElement("p", "", `${formatPrice(line.product.price, CURRENCY_FORMATTER)} / item`),
  );

  const controls = makeElement("div", "cart-item-controls");
  const quantityLabel = makeElement("label", "", "Jumlah");
  const quantityInput = makeElement("input", "cart-quantity");
  quantityInput.type = "number";
  quantityInput.min = "1";
  quantityInput.max = String(MAX_QUANTITY);
  quantityInput.step = "1";
  quantityInput.value = String(line.quantity);
  quantityInput.dataset.action = "quantity";
  quantityInput.dataset.productId = line.product.id;
  quantityInput.setAttribute("aria-label", `Jumlah ${line.product.name}`);
  quantityLabel.append(quantityInput);

  const removeButton = makeElement("button", "button-secondary", "Hapus");
  removeButton.type = "button";
  removeButton.dataset.action = "remove";
  removeButton.dataset.productId = line.product.id;
  removeButton.setAttribute("aria-label", `Hapus ${line.product.name} dari keranjang`);
  controls.append(quantityLabel, removeButton);

  row.append(description, controls, makeElement(
    "strong",
    "cart-subtotal",
    formatPrice(line.subtotal, CURRENCY_FORMATTER),
  ));
  return row;
}

function renderCart(cart, cartElement, totalElement, countElement, emptyElement) {
  const summary = getCartSummary(cart);
  cartElement.replaceChildren(...summary.lines.map(createCartLine));
  totalElement.textContent = formatPrice(summary.total, CURRENCY_FORMATTER);
  countElement.textContent = String(summary.quantity);
  if (emptyElement) emptyElement.hidden = summary.lines.length > 0;
}

function renderCategories() {
  const host = document.querySelector("#category-filter");
  if (!host) return;

  host.replaceChildren();
  for (const category of CATEGORIES) {
    const button = makeElement("button", "category-filter-button", category.name);
    button.type = "button";
    button.dataset.category = category.id;
    button.setAttribute("aria-pressed", category.id === "semua" ? "true" : "false");
    if (category.id === "semua") button.classList.add("active");
    host.append(button);
  }
}

function initializeApp() {
  const menuElement = requiredElement(SELECTORS.menu);
  const cartElement = requiredElement(SELECTORS.cart);
  const totalElement = requiredElement(SELECTORS.total);
  const countElement = requiredElement(SELECTORS.count);
  const searchElement = requiredElement(SELECTORS.search);
  const orderForm = requiredElement(SELECTORS.form);
  const emptyElement = document.querySelector(SELECTORS.empty);

  let { cart, warning } = loadCart();
  let selectedCategory = "semua";
  const storeName = document.querySelector("#business-name");
  if (storeName) storeName.textContent = BUSINESS_NAME;
  const footerBusinessName = document.querySelector("#footer-business-name");
  if (footerBusinessName) footerBusinessName.textContent = BUSINESS_NAME;

  const checkoutButton = orderForm.querySelector('[type="submit"]');
  if (checkoutButton && !BUSINESS_WHATSAPP) {
    checkoutButton.disabled = true;
    checkoutButton.title = "Nomor WhatsApp usaha belum diatur.";
  }

  const updateViews = () => {
    renderCart(cart, cartElement, totalElement, countElement, emptyElement);
  };
  const updateCart = (nextCart, statusMessage) => {
    cart = nextCart;
    updateViews();
    const saved = saveCart(cart);
    announce(
      saved ? statusMessage : "Keranjang berubah, tetapi tidak dapat disimpan pada browser ini.",
      !saved,
    );
  };

  renderCategories();
  renderMenu(menuElement);
  updateViews();
  if (warning) announce(warning, true);

  searchElement.addEventListener("input", () => {
    renderMenu(menuElement, searchElement.value, selectedCategory);
  });

  document.querySelector("#category-filter")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    selectedCategory = button.dataset.category;
    document.querySelectorAll("[data-category]").forEach((filter) => {
      const active = filter === button;
      filter.classList.toggle("active", active);
      filter.setAttribute("aria-pressed", String(active));
    });
    renderMenu(menuElement, searchElement.value, selectedCategory);
  });

  menuElement.addEventListener("click", (event) => {
    const button = event.target.closest('[data-action="add"]');
    if (!button) return;
    try {
      updateCart(addItem(cart, button.dataset.productId), "Menu ditambahkan ke keranjang.");
    } catch (error) {
      announce(error.message, true);
    }
  });

  cartElement.addEventListener("click", (event) => {
    const button = event.target.closest('[data-action="remove"]');
    if (!button) return;
    updateCart(removeItem(cart, button.dataset.productId), "Menu dihapus dari keranjang.");
  });

  cartElement.addEventListener("change", (event) => {
    const input = event.target.closest('[data-action="quantity"]');
    if (!input) return;

    const quantity = Number(input.value);
    try {
      updateCart(
        setQuantity(cart, input.dataset.productId, quantity),
        "Jumlah pesanan diperbarui.",
      );
    } catch (error) {
      announce(error.message, true);
      updateViews();
    }
  });

  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (getCartSummary(cart).lines.length === 0) {
      announce("Keranjang masih kosong. Tambahkan menu terlebih dahulu.", true);
      return;
    }

    const nameInput = orderForm.querySelector("#customer-name");
    const phoneInput = orderForm.querySelector("#customer-phone");
    const notesInput = orderForm.querySelector("#order-notes");
    if (!nameInput || !phoneInput) {
      throw new Error("Form perlu memiliki #customer-name dan #customer-phone.");
    }

    const validation = validateCustomer({
      name: nameInput.value,
      phone: phoneInput.value,
    });
    if (!validation.valid) {
      announce(validation.message, true);
      (nameInput.value.trim().length < 2 || nameInput.value.trim().length > 80
        ? nameInput
        : phoneInput).focus();
      return;
    }

    try {
      const url = createWhatsAppUrl(
        cart,
        validation.customer,
        notesInput?.value ?? "",
      );
      window.open(url, "_blank", "noopener,noreferrer");
      announce("Draf pesanan dibuka di WhatsApp. Periksa lalu kirim pesan secara manual.");
    } catch (error) {
      announce(error.message, true);
    }
  });
}

function startApp() {
  try {
    initializeApp();
  } catch (error) {
    console.error("Aplikasi menu tidak dapat dimulai.", error);
    announce(`Aplikasi tidak dapat dimulai: ${error.message}`, true);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startApp, { once: true });
} else {
  startApp();
}
