import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { CategoryBadge, PriorityBadge, StatusBadge } from '../components/Badges'
import { useTasks } from '../context/contexts'
import { formatDueDate, formatRaisedDateTime } from '../utils/dateFormat'

const STATUS_OPTIONS = ['Raised', 'Pending', 'Closed']

export function TaskDetailsPage() {
  const { taskId } = useParams()
  const navigate = useNavigate()
  const { getTaskById, updateTask, completeTask, deleteTask } = useTasks()
  const [confirmDelete, setConfirmDelete] = useState(false)

  const task = getTaskById(taskId)

  if (!task) {
    return (
      <div className="page page-narrow">
        <div className="empty-state">
          <h1>Task not found</h1>
          <p>No task exists with ID #{taskId}.</p>
          <Link to="/tasks" className="btn btn-primary">
            Back to Tasks
          </Link>
        </div>
      </div>
    )
  }

  function handleDelete() {
    deleteTask(task.id)
    navigate('/tasks', { replace: true })
  }

  return (
    <div className="page page-narrow">
      <div className="breadcrumb">
        <Link to="/tasks" className="text-link">
          Tasks
        </Link>
        <span aria-hidden="true">/</span>
        <span>Task #{task.id}</span>
      </div>

      <article className="panel details-card">
        <div className="details-top">
          <div>
            <span className="task-id">Task #{task.id}</span>
            <h1 className="details-title">{task.header}</h1>
          </div>
          <div className="badge-row">
            <PriorityBadge value={task.priority} />
            <CategoryBadge value={task.category} />
            <StatusBadge value={task.status} />
          </div>
        </div>

        <div className="details-section">
          <h2>Description</h2>
          <p className="details-description">{task.description}</p>
        </div>

        <dl className="details-meta-grid">
          <div className="meta-item">
            <dt>Priority</dt>
            <dd>{task.priority}</dd>
          </div>
          <div className="meta-item">
            <dt>Category</dt>
            <dd>{task.category}</dd>
          </div>
          <div className="meta-item">
            <dt>Due Date</dt>
            <dd>{formatDueDate(task.dueDate)}</dd>
          </div>
          <div className="meta-item">
            <dt>Raised Date &amp; Time</dt>
            <dd>{formatRaisedDateTime(task.raisedAt)}</dd>
          </div>
        </dl>

        <div className="details-section">
          <h2>Update Status</h2>
          <div className="status-switcher">
            {STATUS_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                className={
                  task.status === option
                    ? 'status-option active'
                    : 'status-option'
                }
                onClick={() => updateTask(task.id, { status: option })}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="details-actions">
          <div className="details-actions-left">
            {task.status !== 'Closed' && (
              <button
                type="button"
                className="btn btn-success"
                onClick={() => completeTask(task.id)}
              >
                Mark Completed
              </button>
            )}
            <Link to={`/tasks/${task.id}/edit`} className="btn btn-primary">
              Edit Task
            </Link>
          </div>

          <div className="details-actions-right">
            {confirmDelete ? (
              <span className="inline-confirm">
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={handleDelete}
                >
                  Confirm Delete
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setConfirmDelete(false)}
                >
                  Cancel
                </button>
              </span>
            ) : (
              <button
                type="button"
                className="btn btn-ghost-danger"
                onClick={() => setConfirmDelete(true)}
              >
                Delete Task
              </button>
            )}
          </div>
        </div>
      </article>
    </div>
  )
}
