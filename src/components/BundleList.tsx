import { useState } from 'react';
import type { Bundle } from '../bundles/types';
import BundleCard from './BundleCard';

const STEP = 40;

export default function BundleList({ bundles }: { bundles: Bundle[] }) {
  const [shown, setShown] = useState(STEP);
  return (
    <section aria-label="Bundles">
      <p className="count">{bundles.length} bundles. Two products together for a lower price.</p>
      <ul className="grid">
        {bundles.slice(0, shown).map((b) => (
          <BundleCard key={b.id} bundle={b} />
        ))}
      </ul>
      {shown < bundles.length && (
        <button type="button" className="more" onClick={() => setShown((s) => s + STEP)}>
          Show more
        </button>
      )}
    </section>
  );
}
