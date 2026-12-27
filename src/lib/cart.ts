import type { Item } from '../data/types';

export type Cart = Record<string, number>;

export function addToCart(cart: Cart, id: string): Cart {
  return { ...cart, [id]: (cart[id] || 0) + 1 };
}

export function countCart(cart: Cart): number {
  return Object.values(cart).reduce((a, b) => a + b, 0);
}

export function totalCart(cart: Cart, items: Item[]): number {
  return items.reduce((sum, i) => sum + (cart[i.id] || 0) * i.price, 0);
}
