type Props = { active: string; onPick: (tab: string) => void };

export default function Tabs({ active, onPick }: Props) {
  return (
    <nav className="tabs" aria-label="Sections">
      {['Products', 'Bundles', 'Stores'].map((t) => (
        <button key={t} type="button" aria-pressed={t === active} onClick={() => onPick(t)}>
          {t}
        </button>
      ))}
    </nav>
  );
}
