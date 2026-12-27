import type { Item } from '../data/types';

export function findItems(items: Item[], text: string, cat: string): Item[] {
  const q = text.trim().toLowerCase();
  return items.filter((i) => (cat === 'All' || i.cat === cat) && (!q || (i.name + ' ' + i.id).toLowerCase().includes(q)));
}
