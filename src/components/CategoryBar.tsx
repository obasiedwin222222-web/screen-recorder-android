type Props = { names: string[]; active: string; onPick: (name: string) => void };

export default function CategoryBar({ names, active, onPick }: Props) {
  return (
    <nav className="cats" aria-label="Categories">
      {['All', ...names].map((n) => (
        <button key={n} type="button" aria-pressed={n === active} onClick={() => onPick(n)}>
          {n}
        </button>
      ))}
    </nav>
  );
}
