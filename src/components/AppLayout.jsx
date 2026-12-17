import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth, useTasks } from '../context/contexts'

export function AppLayout() {
  const { user, remembered, logout } = useAuth()
  const { tasks } = useTasks()
  const navigate = useNavigate()

  const openCount = tasks.filter((t) => t.status !== 'Closed').length
  const closedCount = tasks.filter((t) => t.status === 'Closed').length

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="brand-mark" aria-hidden="true">
            TM
          </span>
          <div>
            <div className="brand-title">Task Manager</div>
            <div className="brand-subtitle">Auth &amp; Tasks</div>
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? 'nav-item active' : 'nav-item'
            }
          >
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/tasks"
            className={({ isActive }) =>
              isActive ? 'nav-item active' : 'nav-item'
            }
          >
            <span>Tasks</span>
            <span className="nav-count">{openCount}</span>
          </NavLink>

          <NavLink
            to="/add-task"
            className={({ isActive }) =>
              isActive ? 'nav-item active' : 'nav-item'
            }
          >
            <span>Add Task</span>
          </NavLink>

          <NavLink
            to="/completed"
            className={({ isActive }) =>
              isActive ? 'nav-item active' : 'nav-item'
            }
          >
            <span>Completed Tasks</span>
            <span className="nav-count">{closedCount}</span>
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <div className="user-pill">
            <div className="user-avatar">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="user-meta">
              <div className="user-name">{user?.name}</div>
              <div className="user-role">
                {remembered ? 'Remembered session' : 'Active session'}
              </div>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-outline-blue btn-sm btn-full"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </aside>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  )
}
