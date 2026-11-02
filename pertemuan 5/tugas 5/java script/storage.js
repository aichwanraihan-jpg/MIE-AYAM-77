import {
  MAX_QUANTITY,
  STORAGE_KEY,
  STORAGE_VERSION,
} from "./config.js";
import { getMenuItem } from "./data.js";
import { createEmptyCart } from "./cart.js";

function normalizeCart(value) {
  if (
    !value ||
    typeof value !== "object" ||
    value.version !== STORAGE_VERSION ||
    !Array.isArray(value.items)
  ) {
    return { cart: createEmptyCart(), recovered: true };
  }

  const itemsById = new Map();
  for (const item of value.items) {
    if (
      !item ||
      typeof item.productId !== "string" ||
      !getMenuItem(item.productId) ||
      !Number.isInteger(item.quantity) ||
      item.quantity < 1 ||
      item.quantity > MAX_QUANTITY
    ) {
      continue;
    }

    const current = itemsById.get(item.productId) ?? 0;
    itemsById.set(
      item.productId,
      Math.min(MAX_QUANTITY, current + item.quantity),
    );
  }

  return {
    cart: {
      items: [...itemsById].map(([productId, quantity]) => ({
        productId,
        quantity,
      })),
    },
    recovered: itemsById.size !== value.items.length,
  };
}

export function loadCart() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === null) {
      return { cart: createEmptyCart(), warning: "" };
    }

    const result = normalizeCart(JSON.parse(saved));
    return {
      cart: result.cart,
      warning: result.recovered
        ? "Data keranjang lama tidak lengkap atau tidak valid dan telah dibersihkan."
        : "",
    };
  } catch (error) {
    if (error instanceof SyntaxError) {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch (storageError) {
        console.error("Data keranjang rusak dan tidak dapat dihapus.", storageError);
      }
      return {
        cart: createEmptyCart(),
        warning: "Data keranjang rusak dan telah direset.",
      };
    }

    console.error("Penyimpanan browser tidak dapat dibaca.", error);
    return {
      cart: createEmptyCart(),
      warning: "Keranjang dapat digunakan, tetapi penyimpanan browser tidak tersedia.",
    };
  }
}

export function saveCart(cart) {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ version: STORAGE_VERSION, items: cart.items }),
    );
    return true;
  } catch (error) {
    console.error("Keranjang tidak dapat disimpan di browser.", error);
    return false;
  }
}
