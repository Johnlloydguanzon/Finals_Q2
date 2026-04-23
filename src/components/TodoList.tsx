import { useTodos } from '../hooks/useTodos'
import TodoItem from './TodoItem'

export default function TodoList() {
  const { todos } = useTodos()

  if (todos.length === 0) {
    return <p style={{ color: 'var(--text-muted)', textAlign: 'center' }}>No todos yet. Add one above!</p>
  }

  return (
    <div>
      {/* FIX #3: key uses todo.id (unique GUID), not array index */}
      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  )
}
