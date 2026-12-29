import { useCallback, useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from '../data/products';
import type { CartItem } from '../types';
import {
  addItemToCart,
  calculateCartSubtotal,
  getCartCount,
  removeCartItem,
  updateCartItemQuantity,
} from '../utils/commerce';

const STORAGE_KEY = 'snaplight_prototype_cart_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is CartItem =>
        entry &&
        typeof entry.productId === 'string' &&
        typeof entry.quantity === 'number' &&
        entry.quantity > 0
    );
  } catch {
    return [];
  }
}

export function useCart(priceOverride?: number) {
  const [items, setItems] = useState<CartItem[]>(() =>
    typeof window === 'undefined' ? [] : loadInitialCart()
  );
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota / privacy mode errors gracefully
    }
  }, [items]);

  const effectiveProducts = useMemo(
    () =>
      typeof priceOverride === 'number' && priceOverride > 0
        ? PRODUCTS.map((p) => ({ ...p, priceArs: priceOverride }))
        : PRODUCTS,
    [priceOverride]
  );

  const addItem = useCallback((productId: string, quantity = 1) => {
    setItems((prev) => addItemToCart(prev, productId, quantity));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    setItems((prev) => updateCartItemQuantity(prev, productId, quantity));
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => removeCartItem(prev, productId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const itemCount = useMemo(() => getCartCount(items), [items]);
  const subtotal = useMemo(
    () => calculateCartSubtotal(items, effectiveProducts),
    [items, effectiveProducts]
  );

  const detailedItems = useMemo(
    () =>
      items
        .map((item) => {
          const product = effectiveProducts.find((p) => p.id === item.productId);
          if (!product) return null;
          return {
            ...item,
            product,
            lineTotal: product.priceArs * item.quantity,
          };
        })
        .filter((entry): entry is NonNullable<typeof entry> => entry !== null),
    [items, effectiveProducts]
  );

  return {
    items,
    detailedItems,
    itemCount,
    subtotal,
    isDrawerOpen,
    setIsDrawerOpen,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  };
}
