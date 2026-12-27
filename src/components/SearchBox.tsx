export default function SearchBox({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <label className="search">
      <span>Search products</span>
      <input type="search" value={value} placeholder="Type a name" onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}
