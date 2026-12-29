import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addItemToCart,
  calculateCartSubtotal,
  clampQuantity,
  filterAndSortProducts,
  formatArs,
  getCartCount,
  normalizeText,
  removeCartItem,
  updateCartItemQuantity,
} from './commerce';
import { PRODUCTS } from '../data/products';

test('formatArs formats Argentine pesos with thousands separator and ARS suffix', () => {
  const result = formatArs(114000);
  assert.equal(result.endsWith(' ARS'), true);
  assert.equal(result.startsWith('$'), true);
  assert.match(result, /114\.000,00/);
});

test('normalizeText strips accents and lowercases strings', () => {
  assert.equal(normalizeText('Iluminación Piscína'), 'iluminacion piscina');
});

test('clampQuantity enforces minimum 1 and maximum 20', () => {
  assert.equal(clampQuantity(0), 1);
  assert.equal(clampQuantity(-4), 1);
  assert.equal(clampQuantity(3.9), 3);
  assert.equal(clampQuantity(99), 20);
});

test('cart operations add, update, remove, count, and calculate subtotal accurately', () => {
  let cart = addItemToCart([], 'snaplight-pool', 1);
  assert.equal(getCartCount(cart), 1);
  assert.equal(calculateCartSubtotal(cart, PRODUCTS), 114000);

  cart = addItemToCart(cart, 'snaplight-pool', 2);
  assert.equal(getCartCount(cart), 3);
  assert.equal(calculateCartSubtotal(cart, PRODUCTS), 342000);

  cart = updateCartItemQuantity(cart, 'snaplight-pool', 2);
  assert.equal(getCartCount(cart), 2);
  assert.equal(calculateCartSubtotal(cart, PRODUCTS), 228000);

  cart = updateCartItemQuantity(cart, 'snaplight-pool', 0);
  assert.equal(cart.length, 0);

  cart = addItemToCart(cart, 'snaplight-pool', 1);
  cart = removeCartItem(cart, 'snaplight-pool');
  assert.equal(getCartCount(cart), 0);
  assert.equal(calculateCartSubtotal(cart, PRODUCTS), 0);
});

test('filterAndSortProducts matches Spanish terms without accents and returns empty for non-matches', () => {
  const match = filterAndSortProducts(PRODUCTS, { query: 'sumergible ip68' });
  assert.equal(match.length, 1);
  assert.equal(match[0].id, 'snaplight-pool');

  const poolMatch = filterAndSortProducts(PRODUCTS, { poolType: 'lona' });
  assert.equal(poolMatch.length, 1);

  const noMatch = filterAndSortProducts(PRODUCTS, { query: 'filtro de arena' });
  assert.equal(noMatch.length, 0);
});
