import type { Item } from '../data/types';
import { money } from '../lib/money';

export default function ItemCard({ item, onAdd }: { item: Item; onAdd: (id: string) => void }) {
  return (
    <li className="card">
      <small>{item.cat}</small>
      <strong>{item.name}</strong>
      <span>{money(item.price)}</span>
      <button type="button" aria-label={'Add ' + item.name + ' to cart'} onClick={() => onAdd(item.id)}>
        Add to cart
      </button>
    </li>
  );
}
