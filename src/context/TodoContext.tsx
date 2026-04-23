import { createContext, useState, useEffect, ReactNode } from 'react'
import { Todo } from '../types/todo'

const API = 'http://localhost:5080/api/todos'

interface TodoContextType {
  todos: Todo[]
  fetchTodos: () => Promise<void>
  addTodo: (title: string) => Promise<void>
  updateTodo: (id: string, changes: Partial<Pick<Todo, 'title' | 'completed'>>) => Promise<void>
  deleteTodo: (id: string) => Promise<void>
  toggleTodo: (id: string) => Promise<void>
}

export const TodoContext = createContext<TodoContextType | undefined>(undefined)

export const TodoProvider = ({ children }: { children: ReactNode }) => {
  const [todos, setTodos] = useState<Todo[]>([])

  const fetchTodos = async () => {
    const res = await fetch(API)
    if (res.ok) setTodos(await res.json())
  }

  useEffect(() => {
    fetchTodos()
  }, [])

  const addTodo = async (title: string) => {
    const res = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, completed: false }),
    })
    if (res.ok) {
      const newTodo: Todo = await res.json()
      // FIX #3: use unique id from server, not array index
      setTodos(prev => [...prev, newTodo])
    }
  }

  const updateTodo = async (id: string, changes: Partial<Pick<Todo, 'title' | 'completed'>>) => {
    const res = await fetch(`${API}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(changes),
    })
    if (res.ok) {
      const updated: Todo = await res.json()
      // FIX #2: use map (not filter) to update the correct item
      setTodos(prev => prev.map(t => (t.id === id ? updated : t)))
    }
  }

  const deleteTodo = async (id: string) => {
    const res = await fetch(`${API}/${id}`, { method: 'DELETE' })
    if (res.ok) {
      // FIX #1: filter by t.id !== id (not t.title !== id)
      setTodos(prev => prev.filter(t => t.id !== id))
    }
  }

  const toggleTodo = async (id: string) => {
    const todo = todos.find(t => t.id === id)
    if (!todo) return
    await updateTodo(id, { completed: !todo.completed })
  }

  return (
    <TodoContext.Provider value={{ todos, fetchTodos, addTodo, updateTodo, deleteTodo, toggleTodo }}>
      {children}
    </TodoContext.Provider>
  )
}
