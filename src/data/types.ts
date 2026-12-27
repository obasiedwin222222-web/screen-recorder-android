export type Item = { id: string; cat: string; name: string; price: number };
export type Category = { name: string; items: Item[] };

/* The number of product files this app must have. */
export const EXPECTED_ITEMS = 660;
