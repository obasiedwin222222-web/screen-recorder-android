import { useState } from 'react';
import type { Store } from '../stores/types';
import CityPicker from './CityPicker';
import StoreCard from './StoreCard';

const STEP = 40;

export default function StoreList({ stores, cities }: { stores: Store[]; cities: string[] }) {
  const [city, setCity] = useState('');
  const [shown, setShown] = useState(STEP);
  const found = stores.filter((s) => !city || s.city === city);
  return (
    <section aria-label="Stores">
      <CityPicker
        cities={cities}
        value={city}
        onPick={(c) => {
          setCity(c);
          setShown(STEP);
        }}
      />
      <p className="count">{found.length} stores.</p>
      <ul className="grid">
        {found.slice(0, shown).map((s) => (
          <StoreCard key={s.id} store={s} />
        ))}
      </ul>
      {shown < found.length && (
        <button type="button" className="more" onClick={() => setShown((s) => s + STEP)}>
          Show more
        </button>
      )}
    </section>
  );
}
