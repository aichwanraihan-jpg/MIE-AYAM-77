import { MAX_QUANTITY } from "./config.js";
import { getMenuItem } from "./data.js";

export function createEmptyCart() {
  return { items: [] };
}

export function addItem(cart, productId) {
  if (!getMenuItem(productId)) {
    throw new RangeError(`Menu tidak ditemukan: ${productId}`);
  }

  const existing = cart.items.find((item) => item.productId === productId);
  if (existing) {
    return setQuantity(cart, productId, existing.quantity + 1);
  }

  return {
    ...cart,
    items: [...cart.items, { productId, quantity: 1 }],
  };
}

export function setQuantity(cart, productId, quantity) {
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QUANTITY) {
    throw new RangeError(`Jumlah harus berupa bilangan bulat 1–${MAX_QUANTITY}.`);
  }

  if (!getMenuItem(productId)) {
    throw new RangeError(`Menu tidak ditemukan: ${productId}`);
  }

  const exists = cart.items.some((item) => item.productId === productId);
  if (!exists) {
    throw new RangeError(`Menu belum ada di keranjang: ${productId}`);
  }

  return {
    ...cart,
    items: cart.items.map((item) =>
      item.productId === productId ? { ...item, quantity } : item,
    ),
  };
}

export function removeItem(cart, productId) {
  return {
    ...cart,
    items: cart.items.filter((item) => item.productId !== productId),
  };
}

export function getCartSummary(cart) {
  return cart.items.reduce(
    (summary, item) => {
      const product = getMenuItem(item.productId);
      if (!product) return summary;

      summary.quantity += item.quantity;
      summary.total += product.price * item.quantity;
      summary.lines.push({
        product,
        quantity: item.quantity,
        subtotal: product.price * item.quantity,
      });
      return summary;
    },
    { quantity: 0, total: 0, lines: [] },
  );
}
