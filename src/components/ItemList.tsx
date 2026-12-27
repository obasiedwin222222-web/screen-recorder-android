import { useEffect, useState } from 'react';
import type { Item } from '../data/types';
import ItemCard from './ItemCard';
import Empty from './Empty';

const STEP = 40;

export default function ItemList({ items, onAdd }: { items: Item[]; onAdd: (id: string) => void }) {
  const [shown, setShown] = useState(STEP);
  useEffect(() => setShown(STEP), [items]);
  if (!items.length) return <Empty />;
  return (
    <section aria-label="Products">
      <p className="count">{items.length} products found</p>
      <ul className="grid">
        {items.slice(0, shown).map((i) => (
          <ItemCard key={i.id} item={i} onAdd={onAdd} />
        ))}
      </ul>
      {shown < items.length && (
        <button type="button" className="more" onClick={() => setShown((s) => s + STEP)}>
          Show more
        </button>
      )}
    </section>
  );
}
