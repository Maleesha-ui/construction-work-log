interface FilterBarProps {
  fromDate: string;
  toDate: string;
  sort: 'latest' | 'oldest';
  onChange: (field: 'fromDate' | 'toDate' | 'sort', value: string) => void;
}

export function FilterBar({ fromDate, toDate, sort, onChange }: FilterBarProps) {
  return (
    <div className="card filter-card">
      {/* From date filter */}
      <div className="filter-field">
        <label>From date</label>
        <input type="date" value={fromDate} onChange={(event) => onChange('fromDate', event.target.value)} />
      </div>
      {/* To date filter */}
      <div className="filter-field">
        <label>To date</label>
        <input type="date" value={toDate} onChange={(event) => onChange('toDate', event.target.value)} />
      </div>
      {/* Sort order filter */}
      <div className="filter-field">
        <label>Sort by date</label>
        <select value={sort} onChange={(event) => onChange('sort', event.target.value)}>
          <option value="latest">Latest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>
    </div>
  );
}
