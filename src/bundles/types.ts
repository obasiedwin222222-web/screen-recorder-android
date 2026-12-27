import type { Item } from '../data/types';

export type Bundle = { id: string; items: Item[]; off: number };

/* The number of bundle files this app must have. */
export const EXPECTED_BUNDLES = 500;

export function bundlePrice(b: Bundle): number {
  const full = b.items.reduce((sum, i) => sum + i.price, 0);
  return Math.round(full * (100 - b.off)) / 100;
}
