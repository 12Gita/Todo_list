export default function TodoFilter({ filter, setFilter, doneCount, onClearDone }) {
  return (
    <div className="filters">
      {['all', 'active', 'done'].map((f) => (
        <button
          key={f}
          className={`filter-btn ${filter === f ? 'active' : ''}`}
          onClick={() => setFilter(f)}
        >
          {f === 'all' ? 'All' : f === 'active' ? 'Active' : 'Done'}
        </button>
      ))}
      {doneCount > 0 && (
        <button className="filter-btn clear-btn" onClick={onClearDone}>
          Clear done ({doneCount})
        </button>
      )}
    </div>
  )
}