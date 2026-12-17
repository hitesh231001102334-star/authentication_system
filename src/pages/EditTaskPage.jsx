import { Link, useNavigate, useParams } from 'react-router-dom'
import { TaskForm } from '../components/TaskForm'
import { useTasks } from '../context/contexts'

export function EditTaskPage() {
  const { taskId } = useParams()
  const navigate = useNavigate()
  const { getTaskById, updateTask } = useTasks()

  const task = getTaskById(taskId)

  if (!task) {
    return (
      <div className="page page-narrow">
        <div className="empty-state">
          <h1>Task not found</h1>
          <p>Cannot edit task #{taskId} because it does not exist.</p>
          <Link to="/tasks" className="btn btn-primary">
            Back to Tasks
          </Link>
        </div>
      </div>
    )
  }

  function handleSave(formData) {
    updateTask(task.id, formData)
    navigate(`/tasks/${task.id}`)
  }

  return (
    <div className="page page-narrow">
      <div className="breadcrumb">
        <Link to="/tasks" className="text-link">
          Tasks
        </Link>
        <span aria-hidden="true">/</span>
        <Link to={`/tasks/${task.id}`} className="text-link">
          Task #{task.id}
        </Link>
        <span aria-hidden="true">/</span>
        <span>Edit</span>
      </div>

      <header className="page-header">
        <div>
          <h1>Edit Task #{task.id}</h1>
          <p className="page-subtitle">
            Update task details, priority, due date, or status.
          </p>
        </div>
      </header>

      <div className="panel">
        <TaskForm
          initialValues={task}
          raisedAtPreview={task.raisedAt}
          submitLabel="Save Changes"
          onSubmit={handleSave}
          onCancel={() => navigate(`/tasks/${task.id}`)}
        />
      </div>
    </div>
  )
}
