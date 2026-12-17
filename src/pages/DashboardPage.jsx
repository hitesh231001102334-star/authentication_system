import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CategoryBadge, PriorityBadge, StatusBadge } from '../components/Badges'
import { useAuth, useTasks } from '../context/contexts'
import { formatDueDate, formatRaisedDateTime } from '../utils/dateFormat'
import { decodeToken } from '../utils/jwt'

function formatEpoch(seconds) {
  if (!seconds) return 'N/A'
  return new Date(seconds * 1000).toLocaleString()
}

export function DashboardPage() {
  const { user, token, remembered, refreshSession } = useAuth()
  const { tasks } = useTasks()
  const [showJwt, setShowJwt] = useState(false)

  const decoded = decodeToken(token)

  const totalCount = tasks.length
  const raisedCount = tasks.filter((t) => t.status === 'Raised').length
  const pendingCount = tasks.filter((t) => t.status === 'Pending').length
  const closedCount = tasks.filter((t) => t.status === 'Closed').length
  const highPriorityOpen = tasks.filter(
    (t) => t.priority === 'High' && t.status !== 'Closed',
  ).length

  const academicCount = tasks.filter((t) => t.category === 'Academic').length
  const personalCount = tasks.filter((t) => t.category === 'Personal').length

  const upcomingTasks = tasks
    .filter((t) => t.status !== 'Closed')
    .slice()
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 4)

  const recentTasks = tasks
    .slice()
    .sort((a, b) => new Date(b.raisedAt) - new Date(a.raisedAt))
    .slice(0, 4)

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p className="page-subtitle">
            Welcome back, {user?.name}. Overview of your tasks and protected
            session.
          </p>
        </div>
        <div className="header-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setShowJwt((prev) => !prev)}
          >
            {showJwt ? 'Hide Session Info' : 'Session & JWT'}
          </button>
          <Link to="/add-task" className="btn btn-primary">
            + Add Task
          </Link>
        </div>
      </header>

      {showJwt && (
        <section className="panel session-panel" aria-label="JWT session details">
          <div className="panel-header">
            <h2>Simulated JWT Session</h2>
            <button
              type="button"
              className="btn btn-outline-blue btn-sm"
              onClick={refreshSession}
            >
              Refresh Token
            </button>
          </div>
          <div className="session-grid">
            <div className="session-item">
              <span className="session-label">User</span>
              <span className="session-value">{user?.name}</span>
            </div>
            <div className="session-item">
              <span className="session-label">Storage</span>
              <span className="session-value">
                {remembered
                  ? 'localStorage (Remembered)'
                  : 'sessionStorage (Current tab)'}
              </span>
            </div>
            <div className="session-item">
              <span className="session-label">Issued At</span>
              <span className="session-value">
                {formatEpoch(user?.issuedAt)}
              </span>
            </div>
            <div className="session-item">
              <span className="session-label">Expires At</span>
              <span className="session-value">
                {formatEpoch(user?.expiresAt)}
              </span>
            </div>
          </div>
          <div className="jwt-block">
            <span className="session-label">Token</span>
            <code className="jwt-code">{token}</code>
          </div>
          {decoded && (
            <div className="jwt-block">
              <span className="session-label">Decoded Payload</span>
              <pre className="jwt-payload">
                {JSON.stringify(decoded.payload, null, 2)}
              </pre>
            </div>
          )}
        </section>
      )}

      <section className="stats-grid" aria-label="Task summary">
        <Link to="/tasks" className="stat-card">
          <span className="stat-label">Total Tasks</span>
          <span className="stat-value">{totalCount}</span>
          <span className="stat-note">All tracked items</span>
        </Link>

        <Link to="/tasks?status=Raised" className="stat-card">
          <span className="stat-label">Raised</span>
          <span className="stat-value">{raisedCount}</span>
          <span className="stat-note">Newly created</span>
        </Link>

        <Link to="/tasks?status=Pending" className="stat-card">
          <span className="stat-label">Pending</span>
          <span className="stat-value">{pendingCount}</span>
          <span className="stat-note">In progress</span>
        </Link>

        <Link to="/completed" className="stat-card">
          <span className="stat-label">Closed</span>
          <span className="stat-value">{closedCount}</span>
          <span className="stat-note">Completed tasks</span>
        </Link>

        <Link to="/tasks?priority=High" className="stat-card stat-card-alert">
          <span className="stat-label">High Priority Open</span>
          <span className="stat-value">{highPriorityOpen}</span>
          <span className="stat-note">Needs attention</span>
        </Link>
      </section>

      <section className="dashboard-columns">
        <div className="panel">
          <div className="panel-header">
            <h2>Upcoming Due Dates</h2>
            <Link to="/tasks" className="text-link">
              View all tasks
            </Link>
          </div>

          {upcomingTasks.length === 0 ? (
            <div className="empty-inline">
              No open tasks right now. Everything is closed.
            </div>
          ) : (
            <ul className="compact-list">
              {upcomingTasks.map((task) => (
                <li key={task.id} className="compact-item">
                  <div className="compact-main">
                    <Link to={`/tasks/${task.id}`} className="compact-title">
                      {task.header}
                    </Link>
                    <div className="compact-meta">
                      <span>Due {formatDueDate(task.dueDate)}</span>
                      <CategoryBadge value={task.category} />
                    </div>
                  </div>
                  <div className="compact-right">
                    <PriorityBadge value={task.priority} />
                    <StatusBadge value={task.status} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="panel">
          <div className="panel-header">
            <h2>Categories &amp; Recent</h2>
            <Link to="/add-task" className="text-link">
              New task
            </Link>
          </div>

          <div className="category-summary">
            <Link to="/tasks?category=Academic" className="category-box">
              <span className="category-name">Academic</span>
              <span className="category-count">{academicCount} tasks</span>
            </Link>
            <Link to="/tasks?category=Personal" className="category-box">
              <span className="category-name">Personal</span>
              <span className="category-count">{personalCount} tasks</span>
            </Link>
          </div>

          <h3 className="subpanel-heading">Recently Raised</h3>
          {recentTasks.length === 0 ? (
            <div className="empty-inline">No tasks created yet.</div>
          ) : (
            <ul className="compact-list">
              {recentTasks.map((task) => (
                <li key={task.id} className="compact-item">
                  <div className="compact-main">
                    <Link to={`/tasks/${task.id}`} className="compact-title">
                      {task.header}
                    </Link>
                    <div className="compact-meta">
                      <span>Raised {formatRaisedDateTime(task.raisedAt)}</span>
                    </div>
                  </div>
                  <StatusBadge value={task.status} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  )
}
