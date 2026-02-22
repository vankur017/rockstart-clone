export default function FilterBar({ options, active, onChange, label = 'Filter' }) {
  return (
    <div className="filter-bar">
      <span className="filter-bar__label">{label}:</span>
      <div className="filter-bar__pills">
        {options.map((opt) => (
          <button
            key={opt}
            className={`filter-bar__pill ${active === opt ? 'filter-bar__pill--active' : ''}`}
            onClick={() => onChange(opt)}
            id={`filter-${label.toLowerCase()}-${opt.toLowerCase().replace(/\s+/g, '-')}`}
          >
            {opt}
          </button>
        ))}
      </div>

    </div>
  );
}
