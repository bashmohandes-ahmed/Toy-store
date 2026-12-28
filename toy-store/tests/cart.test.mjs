// Run from toy-store/:  node --test tests/cart.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { addToCart, cartCount, parseCart } from "../lib/cart.js";

const bear = { id: "demo-2", name: "Plush Teddy Bear", slug: "plush-teddy-bear", price_cents: 1899, image_url: "x" };

test("parseCart survives corrupted storage", () => {
  assert.deepEqual(parseCart(null), []);
  assert.deepEqual(parseCart("not json {"), []);
  assert.deepEqual(parseCart('{"id":"x"}'), []);
});

test("parseCart drops malformed entries but keeps valid ones", () => {
  const raw = JSON.stringify([
    { ...bear, quantity: 2 },
    { id: 7, name: "bad", price_cents: 100, quantity: 1 },
    { ...bear, id: "demo-9", quantity: 0 },
    { ...bear, id: "demo-10", price_cents: -5, quantity: 1 },
  ]);
  const cart = parseCart(raw);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 2);
});

test("addToCart increments existing items without mutating the input", () => {
  const before = [{ ...bear, quantity: 1 }];
  const after = addToCart(before, bear);
  assert.equal(after[0].quantity, 2);
  assert.equal(before[0].quantity, 1);
  assert.equal(cartCount(addToCart(after, { ...bear, id: "demo-3" })), 3);
});
