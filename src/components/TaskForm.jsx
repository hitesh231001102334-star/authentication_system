import { useState } from 'react'
import { formatRaisedDateTime } from '../utils/dateFormat'

export function TaskForm({
  initialValues,
  raisedAtPreview,
  submitLabel,
  onSubmit,
  onCancel,
}) {
  const [header, setHeader] = useState(initialValues.header || '')
  const [description, setDescription] = useState(
    initialValues.description || '',
  )
  const [priority, setPriority] = useState(initialValues.priority || 'Medium')
  const [category, setCategory] = useState(initialValues.category || 'Academic')
  const [dueDate, setDueDate] = useState(initialValues.dueDate || '2026-08-28')
  const [status, setStatus] = useState(initialValues.status || 'Raised')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    if (!header.trim()) {
      setError('Please enter a task header.')
      return
    }
    if (!description.trim()) {
      setError('Please enter a task description.')
      return
    }
    if (!dueDate) {
      setError('Please select a due date.')
      return
    }
    setError('')
    onSubmit({
      header,
      description,
      priority,
      category,
      dueDate,
      status,
    })
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      {error && <div className="form-alert">{error}</div>}

      <div className="form-field">
        <label htmlFor="task-header">Task Header</label>
        <input
          id="task-header"
          type="text"
          value={header}
          onChange={(e) => setHeader(e.target.value)}
          placeholder="e.g. Submit Operating Systems Lab Report"
          maxLength={120}
        />
      </div>

      <div className="form-field">
        <label htmlFor="task-description">Task Description</label>
        <textarea
          id="task-description"
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add notes, requirements, or acceptance steps..."
        />
      </div>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="task-priority">Priority</label>
          <select
            id="task-priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="task-category">Category</label>
          <select
            id="task-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="Academic">Academic</option>
            <option value="Personal">Personal</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="task-due-date">Due Date</label>
          <input
            id="task-due-date"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>

        <div className="form-field">
          <label htmlFor="task-status">Status</label>
          <select
            id="task-status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="Raised">Raised</option>
            <option value="Pending">Pending</option>
            <option value="Closed">Closed</option>
          </select>
        </div>
      </div>

      <div className="form-readonly-note">
        <span className="readonly-label">Raised Date &amp; Time</span>
        <span className="readonly-value">
          {raisedAtPreview
            ? formatRaisedDateTime(raisedAtPreview)
            : 'Captured automatically when task is saved'}
        </span>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {submitLabel}
        </button>
        {onCancel && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}
