import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="page page-narrow">
      <div className="empty-state">
        <h1>Page not found</h1>
        <p>The page you requested does not exist.</p>
        <Link to="/" className="btn btn-primary">
          Back to Dashboard
        </Link>
      </div>
    </div>
  )
}
