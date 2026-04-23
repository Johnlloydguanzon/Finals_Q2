import AddTodoForm from '../components/AddTodoForm'
import TodoList from '../components/TodoList'
import { useTodos } from '../hooks/useTodos'

export default function TodoPage() {
  const { todos } = useTodos()
  const remaining = todos.filter(t => !t.completed).length

  return (
    <div>
      <h2>
        My Todos
        <span className="badge">{remaining} left</span>
      </h2>
      <AddTodoForm />
      <TodoList />
    </div>
  )
}
