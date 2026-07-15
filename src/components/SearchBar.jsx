export default function SearchBar({ query, onChange }) {
  return (
    <div className="search">
      <div className="portal-ring" />
      <div className="portal-core" />
      <input
        value={query}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search any being across dimensions…"
        aria-label="Search characters"
      />
    </div>
  );
}
