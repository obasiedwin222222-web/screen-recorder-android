import { bundlePrice, type Bundle } from '../bundles/types';
import { money } from '../lib/money';

export default function BundleCard({ bundle }: { bundle: Bundle }) {
  const full = bundle.items.reduce((sum, i) => sum + i.price, 0);
  return (
    <li className="card">
      <small>{bundle.off}% off</small>
      <strong>{bundle.items.map((i) => i.name).join(' + ')}</strong>
      <span>
        {money(bundlePrice(bundle))} <s>{money(full)}</s>
      </span>
    </li>
  );
}
