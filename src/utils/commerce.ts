import type { CartItem, Product } from '../types';

export function formatArs(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  const formatted = new Intl.NumberFormat('es-AR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(safeAmount);
  return `$${formatted} ARS`;
}

export function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function clampQuantity(quantity: number): number {
  if (!Number.isFinite(quantity)) return 1;
  return Math.max(1, Math.min(20, Math.floor(quantity)));
}

export function addItemToCart(
  cart: CartItem[],
  productId: string,
  quantity: number
): CartItem[] {
  const qty = clampQuantity(quantity);
  const existing = cart.find((item) => item.productId === productId);
  if (existing) {
    return cart.map((item) =>
      item.productId === productId
        ? { ...item, quantity: clampQuantity(item.quantity + qty) }
        : item
    );
  }
  return [...cart, { productId, quantity: qty }];
}

export function updateCartItemQuantity(
  cart: CartItem[],
  productId: string,
  quantity: number
): CartItem[] {
  if (quantity <= 0) {
    return cart.filter((item) => item.productId !== productId);
  }
  const qty = clampQuantity(quantity);
  return cart.map((item) =>
    item.productId === productId ? { ...item, quantity: qty } : item
  );
}

export function removeCartItem(cart: CartItem[], productId: string): CartItem[] {
  return cart.filter((item) => item.productId !== productId);
}

export function getCartCount(cart: CartItem[]): number {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

export function calculateCartSubtotal(
  cart: CartItem[],
  products: Product[]
): number {
  const productMap = new Map(products.map((p) => [p.id, p]));
  return cart.reduce((total, item) => {
    const product = productMap.get(item.productId);
    if (!product) return total;
    return total + product.priceArs * item.quantity;
  }, 0);
}

export type SortOption = 'relevancia' | 'precio-asc' | 'precio-desc' | 'nombre-asc';

export interface ProductFilterOptions {
  query?: string;
  poolType?: string;
  onlyAvailable?: boolean;
  sort?: SortOption;
}

export function filterAndSortProducts(
  products: Product[],
  options: ProductFilterOptions
): Product[] {
  const normalizedQuery = normalizeText(options.query ?? '');
  const normalizedPool = normalizeText(options.poolType ?? '');

  let result = products.filter((product) => {
    if (options.onlyAvailable && !product.available) {
      return false;
    }

    if (normalizedPool && normalizedPool !== 'todas') {
      const matchesPool = product.poolCompatibility.some((p) =>
        normalizeText(p).includes(normalizedPool)
      );
      if (!matchesPool) return false;
    }

    if (normalizedQuery) {
      const searchable = normalizeText(
        [
          product.name,
          product.category,
          product.shortDescription,
          product.highlights.join(' '),
          product.poolCompatibility.join(' '),
          product.specs.map((s) => `${s.label} ${s.value}`).join(' '),
        ].join(' ')
      );
      if (!searchable.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });

  switch (options.sort) {
    case 'precio-asc':
      result = [...result].sort((a, b) => a.priceArs - b.priceArs);
      break;
    case 'precio-desc':
      result = [...result].sort((a, b) => b.priceArs - a.priceArs);
      break;
    case 'nombre-asc':
      result = [...result].sort((a, b) => a.name.localeCompare(b.name, 'es-AR'));
      break;
    default:
      break;
  }

  return result;
}
