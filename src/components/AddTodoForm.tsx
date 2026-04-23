import { useForm } from 'react-hook-form'
import { useTodos } from '../hooks/useTodos'

interface FormValues {
  title: string
}

export default function AddTodoForm() {
  const { addTodo } = useTodos()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>()

  const onSubmit = async (data: FormValues) => {
    await addTodo(data.title.trim())
    reset()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="form-group">
        <input
          className="form-input"
          placeholder="Add a new todo..."
          aria-label="New todo title"
          {...register('title', { required: 'Title is required' })}
        />
        <button type="submit" className="btn-primary" disabled={isSubmitting}>
          {isSubmitting ? 'Adding...' : 'Add'}
        </button>
      </div>
      {errors.title && <p className="form-error">{errors.title.message}</p>}
    </form>
  )
}
