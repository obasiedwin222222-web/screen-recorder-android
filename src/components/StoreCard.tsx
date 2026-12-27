import type { Store } from '../stores/types';

const two = (n: number) => String(n).padStart(2, '0') + ':00';

export default function StoreCard({ store }: { store: Store }) {
  return (
    <li className="card">
      <small>{store.city}</small>
      <strong>{store.name}</strong>
      <span>
        Open {two(store.opens)} to {two(store.closes)}
      </span>
    </li>
  );
}
