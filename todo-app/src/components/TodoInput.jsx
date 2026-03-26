export default function TodoInput({ input, setInput, onAdd }) {
  return (
    <div className="input-row">
      <input
        className="input-field"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && onAdd()}
        placeholder="Add a new task..."
      />
      <button className="btn btn-primary" onClick={onAdd}>
        + ADD
      </button>
    </div>
  )
}