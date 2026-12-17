import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CategoryBadge, PriorityBadge, StatusBadge } from '../components/Badges'
import { useTasks } from '../context/contexts'
import { formatDueDate, formatRaisedDateTime } from '../utils/dateFormat'

export function CompletedTasksPage() {
  const { tasks, reopenTask, deleteTask } = useTasks()
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [priorityFilter, setPriorityFilter] = useState('All')
  const [confirmDeleteId, setConfirmDeleteId] = useState(null)

  const closedTasks = tasks.filter((task) => {
    if (task.status !== 'Closed') return false
    if (categoryFilter !== 'All' && task.category !== categoryFilter) {
      return false
    }
    if (priorityFilter !== 'All' && task.priority !== priorityFilter) {
      return false
    }
    return true
  })

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Completed Tasks</h1>
          <p className="page-subtitle">
            Archive of all closed tasks. You can inspect details, reopen, or
            delete them.
          </p>
        </div>
        <div className="header-actions">
          <Link to="/tasks" className="btn btn-secondary">
            All Tasks
          </Link>
        </div>
      </header>

      <section className="filter-bar" aria-label="Filter completed tasks">
        <select
          aria-label="Filter completed by category"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Academic">Academic</option>
          <option value="Personal">Personal</option>
        </select>

        <select
          aria-label="Filter completed by priority"
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
        >
          <option value="All">All Priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </section>

      {closedTasks.length === 0 ? (
        <div className="empty-state">
          <h2>No completed tasks</h2>
          <p>Tasks marked as Closed will appear here for reference.</p>
          <Link to="/tasks" className="btn btn-primary">
            Go to Tasks
          </Link>
        </div>
      ) : (
        <div className="task-list">
          {closedTasks.map((task) => (
            <article key={task.id} className="task-card task-card-closed">
              <div className="task-card-top">
                <div className="task-title-group">
                  <Link to={`/tasks/${task.id}`} className="task-card-title">
                    {task.header}
                  </Link>
                  <span className="task-id">#{task.id}</span>
                </div>
                <div className="badge-row">
                  <PriorityBadge value={task.priority} />
                  <CategoryBadge value={task.category} />
                  <StatusBadge value={task.status} />
                </div>
              </div>

              <p className="task-card-desc">{task.description}</p>

              <div className="task-card-bottom">
                <div className="task-dates">
                  <span>
                    <strong>Due:</strong> {formatDueDate(task.dueDate)}
                  </span>
                  <span>
                    <strong>Raised:</strong>{' '}
                    {formatRaisedDateTime(task.raisedAt)}
                  </span>
                </div>

                <div className="task-actions">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => reopenTask(task.id)}
                  >
                    Reopen
                  </button>
                  <Link
                    to={`/tasks/${task.id}`}
                    className="btn btn-ghost btn-sm"
                  >
                    Details
                  </Link>
                  {confirmDeleteId === task.id ? (
                    <span className="inline-confirm">
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => {
                          deleteTask(task.id)
                          setConfirmDeleteId(null)
                        }}
                      >
                        Confirm
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => setConfirmDeleteId(null)}
                      >
                        Cancel
                      </button>
                    </span>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-ghost-danger btn-sm"
                      onClick={() => setConfirmDeleteId(task.id)}
                    >
                      Delete
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
