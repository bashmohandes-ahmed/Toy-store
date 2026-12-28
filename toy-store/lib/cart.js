// Cart persistence helpers, kept framework-free so they can be unit tested
// with plain Node (see tests/cart.test.mjs) and reused by any component.

/**
 * Parse the stored cart. Corrupted or hand-edited localStorage must never
 * crash the shop, so anything unexpected degrades to an empty cart and
 * malformed entries are dropped.
 */
export function parseCart(raw) {
  if (!raw) return [];
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return [];
  }
  if (!Array.isArray(parsed)) return [];
  return parsed.filter(
    (item) =>
      item &&
      typeof item.id === "string" &&
      typeof item.name === "string" &&
      Number.isFinite(item.price_cents) &&
      item.price_cents >= 0 &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0
  );
}

/** Return a new cart with one more unit of `product` (input not mutated). */
export function addToCart(cart, product) {
  const next = cart.map((item) => ({ ...item }));
  const existing = next.find((item) => item.id === product.id);
  if (existing) existing.quantity += 1;
  else next.push({ ...product, quantity: 1 });
  return next;
}

/** Total number of units in the cart, for the header badge. */
export function cartCount(cart) {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}
