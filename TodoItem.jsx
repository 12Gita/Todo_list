import { useState } from 'react'

export default function TodoItem({ todo, onToggle, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.title)

  const handleSave = () => {
    if (editText.trim()) {
      onUpdate(todo, editText.trim())
      setIsEditing(false)
    }
  }

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      {/* Checkbox */}
      <div
        className={`checkbox ${todo.completed ? 'checked' : ''}`}
        onClick={() => onToggle(todo)}
      >
        {todo.completed && <span className="check">✓</span>}
      </div>

      {/* Text ya Edit Input */}
      {isEditing ? (
        <input
          className="edit-input"
          value={editText}
          autoFocus
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSave()
            if (e.key === 'Escape') setIsEditing(false)
          }}
        />
      ) : (
        <span className="todo-text">{todo.title}</span>
      )}

      <span className="todo-id">#{todo.id}</span>

      {/* Action Buttons */}
      <div className="todo-actions">
        {isEditing ? (
          <>
            <button className="btn btn-save" onClick={handleSave}>✓</button>
            <button className="btn btn-icon" onClick={() => setIsEditing(false)}>✕</button>
          </>
        ) : (
          <>
            <button className="btn btn-icon" onClick={() => setIsEditing(true)}>✎</button>
            <button className="btn btn-danger" onClick={() => onDelete(todo.id)}>✕</button>
          </>
        )}
      </div>
    </div>
  )
}