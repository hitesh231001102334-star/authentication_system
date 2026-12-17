import { useNavigate } from 'react-router-dom'
import { TaskForm } from '../components/TaskForm'
import { useTasks } from '../context/contexts'

export function AddTaskPage() {
  const { addTask } = useTasks()
  const navigate = useNavigate()

  function handleCreate(formData) {
    const created = addTask(formData)
    navigate(`/tasks/${created.id}`)
  }

  return (
    <div className="page page-narrow">
      <header className="page-header">
        <div>
          <h1>Add Task</h1>
          <p className="page-subtitle">
            Create a new academic or personal task. Raised timestamp is recorded
            automatically.
          </p>
        </div>
      </header>

      <div className="panel">
        <TaskForm
          initialValues={{
            header: '',
            description: '',
            priority: 'Medium',
            category: 'Academic',
            dueDate: '2026-08-28',
            status: 'Raised',
          }}
          submitLabel="Create Task"
          onSubmit={handleCreate}
          onCancel={() => navigate('/tasks')}
        />
      </div>
    </div>
  )
}
