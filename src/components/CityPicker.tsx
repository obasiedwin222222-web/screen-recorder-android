type Props = { cities: string[]; value: string; onPick: (city: string) => void };

export default function CityPicker({ cities, value, onPick }: Props) {
  return (
    <label className="search">
      <span>City</span>
      <select value={value} onChange={(e) => onPick(e.target.value)}>
        <option value="">All cities</option>
        {cities.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
    </label>
  );
}
