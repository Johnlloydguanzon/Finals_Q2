import { useState } from 'react'
import { useTodos } from '../hooks/useTodos'
import { Todo } from '../types/todo'
import EditTodoModal from './EditTodoModal'

interface Props {
  todo: Todo
}

export default function TodoItem({ todo }: Props) {
  const { deleteTodo, toggleTodo } = useTodos()
  const [showEdit, setShowEdit] = useState(false)

  return (
    <>
      <div className="todo-item">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
          aria-label={`Mark "${todo.title}" as ${todo.completed ? 'incomplete' : 'complete'}`}
        />
        <span className={`todo-title ${todo.completed ? 'completed' : ''}`}>
          {todo.title}
        </span>
        <div className="todo-actions">
          <button
            className="btn-secondary"
            onClick={() => setShowEdit(true)}
            aria-label={`Edit "${todo.title}"`}
          >
            Edit
          </button>
          <button
            className="btn-danger"
            onClick={() => deleteTodo(todo.id)}
            aria-label={`Delete "${todo.title}"`}
          >
            Delete
          </button>
        </div>
      </div>

      {showEdit && (
        <EditTodoModal todo={todo} onClose={() => setShowEdit(false)} />
      )}
    </>
  )
}
