import { BUSINESS_NAME, BUSINESS_WHATSAPP } from "./config.js";
import { formatPrice } from "./data.js";
import { getCartSummary } from "./cart.js";

export function normalizePhone(value) {
  const trimmed = value.trim();
  if (!/^\+?[\d\s()-]+$/.test(trimmed)) return "";

  const digits = trimmed.replace(/\D/g, "");
  if (digits.startsWith("0")) return `62${digits.slice(1)}`;
  if (digits.startsWith("8")) return `62${digits}`;
  if (digits.startsWith("62")) return digits;
  return digits;
}

export function validateCustomer({ name, phone }) {
  const cleanName = name.trim();
  const normalizedPhone = normalizePhone(phone);

  if (cleanName.length < 2 || cleanName.length > 80) {
    return { valid: false, message: "Nama harus terdiri dari 2–80 karakter." };
  }

  if (normalizedPhone.length < 8 || normalizedPhone.length > 15) {
    return {
      valid: false,
      message: "Nomor WhatsApp harus terdiri dari 8–15 digit.",
    };
  }

  return {
    valid: true,
    customer: { name: cleanName, phone: normalizedPhone },
  };
}

export function buildOrderMessage(cart, customer, notes = "") {
  const summary = getCartSummary(cart);
  if (summary.lines.length === 0) {
    throw new RangeError("Keranjang masih kosong.");
  }

  const orderLines = summary.lines.map(
    ({ product, quantity, subtotal }) =>
      `- ${product.name} x${quantity}: ${formatPrice(subtotal)}`,
  );

  return [
    `Halo ${BUSINESS_NAME}, saya ingin memesan:`,
    "",
    ...orderLines,
    "",
    `Total sementara: ${formatPrice(summary.total)}`,
    `Nama: ${customer.name}`,
    `WhatsApp pemesan: ${customer.phone}`,
    ...(notes.trim() ? [`Catatan: ${notes.trim()}`] : []),
    "",
    "Mohon konfirmasi ketersediaan dan total pesanan. Terima kasih.",
  ].join("\n");
}

export function createWhatsAppUrl(cart, customer, notes = "") {
  const recipient = BUSINESS_WHATSAPP.replace(/\D/g, "");
  if (!recipient) {
    throw new Error("Nomor WhatsApp usaha belum diatur.");
  }
  if (!/^\d{8,15}$/.test(recipient)) {
    throw new Error("Nomor WhatsApp usaha pada config.js tidak valid.");
  }

  const message = buildOrderMessage(cart, customer, notes);
  return `https://wa.me/${recipient}?text=${encodeURIComponent(message)}`;
}
