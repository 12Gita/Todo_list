import { useState, useEffect } from 'react'
import TodoInput from './components/TodoInput'
import TodoFilter from './components/TodoFilter'
import TodoItem from './components/TodoItem'

const API_URL = 'https://jsonplaceholder.typicode.com/todos'
let localIdCounter = 10000

export default function App() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState(null)

  // ✅ READ — API se todos fetch karo
  useEffect(() => {
    fetch(`${API_URL}?_limit=10&userId=1`)
      .then((r) => r.json())
      .then((data) => { setTodos(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(null), 2200)
  }

  // ✅ CREATE
  const addTodo = async () => {
    const title = input.trim()
    if (!title) return
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, completed: false, userId: 1 }),
    })
    const data = await res.json()
    setTodos((prev) => [{ ...data, id: ++localIdCounter }, ...prev])
    setInput('')
    showToast('✓ Todo added!')
  }

  // ✅ UPDATE — Toggle complete
  const toggleTodo = async (todo) => {
    const updated = { ...todo, completed: !todo.completed }
    if (todo.id <= 200) {
      await fetch(`${API_URL}/${todo.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: updated.completed }),
      })
    }
    setTodos((prev) => prev.map((t) => (t.id === todo.id ? updated : t)))
  }

  // ✅ UPDATE — Title edit karo
  const updateTodo = async (todo, newTitle) => {
    if (todo.id <= 200) {
      await fetch(`${API_URL}/${todo.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: newTitle }),
      })
    }
    setTodos((prev) =>
      prev.map((t) => (t.id === todo.id ? { ...t, title: newTitle } : t))
    )
    showToast('✎ Todo updated!')
  }

  // ✅ DELETE
  const deleteTodo = async (id) => {
    if (id <= 200) await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
    setTodos((prev) => prev.filter((t) => t.id !== id))
    showToast('✕ Todo deleted!')
  }

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((t) => !t.completed))
    showToast('✓ Cleared completed!')
  }

  const filtered = todos.filter((t) => {
    if (filter === 'active') return !t.completed
    if (filter === 'done') return t.completed
    return true
  })

  const doneCount = todos.filter((t) => t.completed).length
  const activeCount = todos.filter((t) => !t.completed).length

  return (
    <div className="app">
      <div className="container">

        {/* Header */}
        <div className="header">
          <div className="title-block">
            <h1>TO<span>DO</span></h1>
            <p className="subtitle">via JSONPlaceholder API</p>
          </div>
          <div className="stats">
            <div className="stat">
              <div className="stat-num">{todos.length}</div>
              <div className="stat-label">Total</div>
            </div>
            <div className="stat">
              <div className="stat-num pink">{activeCount}</div>
              <div className="stat-label">Active</div>
            </div>
            <div className="stat">
              <div className="stat-num">{doneCount}</div>
              <div className="stat-label">Done</div>
            </div>
          </div>
        </div>

        {/* Input */}
        <TodoInput input={input} setInput={setInput} onAdd={addTodo} />

        {/* Filters */}
        <TodoFilter
          filter={filter}
          setFilter={setFilter}
          doneCount={doneCount}
          onClearDone={clearCompleted}
        />

        {/* List */}
        {loading ? (
          <div className="loading">
            <div className="spinner" />
            <p>Fetching from API...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty">
            <div className="empty-icon">◎</div>
            <p>No todos found.</p>
          </div>
        ) : (
          <div className="todo-list">
            {filtered.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onUpdate={updateTodo}
              />
            ))}
          </div>
        )}
      </div>

      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}