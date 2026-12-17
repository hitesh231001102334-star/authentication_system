import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CategoryBadge, PriorityBadge, StatusBadge } from '../components/Badges'
import { useTasks } from '../context/contexts'
import { formatDueDate, formatRaisedDateTime } from '../utils/dateFormat'

export function TasksPage() {
  const { tasks, completeTask, deleteTask } = useTasks()
  const [searchParams, setSearchParams] = useSearchParams()
  const [confirmDeleteId, setConfirmDeleteId] = useState(null)

  const query = searchParams.get('q') || ''
  const statusFilter = searchParams.get('status') || 'All'
  const categoryFilter = searchParams.get('category') || 'All'
  const priorityFilter = searchParams.get('priority') || 'All'

  function updateParam(key, value) {
    const next = new URLSearchParams(searchParams)
    if (!value || value === 'All') {
      next.delete(key)
    } else {
      next.set(key, value)
    }
    setSearchParams(next, { replace: true })
  }

  function clearFilters() {
    setSearchParams({}, { replace: true })
  }

  const hasFilters =
    Boolean(query) ||
    statusFilter !== 'All' ||
    categoryFilter !== 'All' ||
    priorityFilter !== 'All'

  const filteredTasks = tasks.filter((task) => {
    if (statusFilter !== 'All' && task.status !== statusFilter) return false
    if (categoryFilter !== 'All' && task.category !== categoryFilter) {
      return false
    }
    if (priorityFilter !== 'All' && task.priority !== priorityFilter) {
      return false
    }
    if (query.trim()) {
      const needle = query.trim().toLowerCase()
      const matchesHeader = task.header.toLowerCase().includes(needle)
      const matchesDesc = task.description.toLowerCase().includes(needle)
      if (!matchesHeader && !matchesDesc) return false
    }
    return true
  })

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Tasks</h1>
          <p className="page-subtitle">
            Browse, filter, complete, or update your tasks.
          </p>
        </div>
        <div className="header-actions">
          <Link to="/add-task" className="btn btn-primary">
            + Add Task
          </Link>
        </div>
      </header>

      <section className="filter-bar" aria-label="Filter tasks">
        <input
          type="search"
          className="filter-search"
          value={query}
          onChange={(e) => updateParam('q', e.target.value)}
          placeholder="Search by header or description..."
        />

        <select
          aria-label="Filter by status"
          value={statusFilter}
          onChange={(e) => updateParam('status', e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Raised">Raised</option>
          <option value="Pending">Pending</option>
          <option value="Closed">Closed</option>
        </select>

        <select
          aria-label="Filter by category"
          value={categoryFilter}
          onChange={(e) => updateParam('category', e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Academic">Academic</option>
          <option value="Personal">Personal</option>
        </select>

        <select
          aria-label="Filter by priority"
          value={priorityFilter}
          onChange={(e) => updateParam('priority', e.target.value)}
        >
          <option value="All">All Priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        {hasFilters && (
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={clearFilters}
          >
            Reset
          </button>
        )}
      </section>

      <div className="results-bar">
        <span>
          Showing {filteredTasks.length} of {tasks.length} tasks
        </span>
      </div>

      {filteredTasks.length === 0 ? (
        <div className="empty-state">
          <h2>No matching tasks</h2>
          <p>
            {hasFilters
              ? 'Try adjusting or resetting your active filters.'
              : 'Create your first task to start tracking your schedule.'}
          </p>
          {hasFilters ? (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={clearFilters}
            >
              Clear filters
            </button>
          ) : (
            <Link to="/add-task" className="btn btn-primary">
              Add Task
            </Link>
          )}
        </div>
      ) : (
        <div className="task-list">
          {filteredTasks.map((task) => (
            <article key={task.id} className="task-card">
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
                  {task.status !== 'Closed' && (
                    <button
                      type="button"
                      className="btn btn-success btn-sm"
                      onClick={() => completeTask(task.id)}
                    >
                      Complete
                    </button>
                  )}
                  <Link
                    to={`/tasks/${task.id}`}
                    className="btn btn-secondary btn-sm"
                  >
                    View
                  </Link>
                  <Link
                    to={`/tasks/${task.id}/edit`}
                    className="btn btn-ghost btn-sm"
                  >
                    Edit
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
