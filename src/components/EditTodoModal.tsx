import { useForm } from 'react-hook-form'
import { useTodos } from '../hooks/useTodos'
import { Todo } from '../types/todo'

interface Props {
  todo: Todo
  onClose: () => void
}

interface FormValues {
  title: string
}

export default function EditTodoModal({ todo, onClose }: Props) {
  const { updateTodo } = useTodos()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ defaultValues: { title: todo.title } })

  const onSubmit = async (data: FormValues) => {
    await updateTodo(todo.id, { title: data.title.trim() })
    onClose()
  }

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="Edit todo">
      <div className="modal-box">
        <h3>Edit Todo</h3>
        <form onSubmit={handleSubmit(onSubmit)}>
          <input
            className="form-input"
            aria-label="Edit todo title"
            {...register('title', { required: 'Title cannot be empty' })}
          />
          {errors.title && <p className="form-error">{errors.title.message}</p>}
          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
