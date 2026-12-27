import { money } from '../lib/money';

export default function CartBar({ count, total, onClear }: { count: number; total: number; onClear: () => void }) {
  if (!count) return null;
  return (
    <aside className="cart" aria-label="Cart">
      <span>
        {count} in cart, {money(total)}
      </span>
      <button type="button" onClick={onClear}>
        Clear cart
      </button>
    </aside>
  );
}
