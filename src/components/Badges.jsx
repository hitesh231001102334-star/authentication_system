const PRIORITY_CLASS = {
  High: 'badge badge-priority-high',
  Medium: 'badge badge-priority-medium',
  Low: 'badge badge-priority-low',
}

const STATUS_CLASS = {
  Raised: 'badge badge-status-raised',
  Pending: 'badge badge-status-pending',
  Closed: 'badge badge-status-closed',
}

const CATEGORY_CLASS = {
  Academic: 'badge badge-category-academic',
  Personal: 'badge badge-category-personal',
}

export function PriorityBadge({ value }) {
  return <span className={PRIORITY_CLASS[value] || 'badge'}>{value}</span>
}

export function StatusBadge({ value }) {
  return <span className={STATUS_CLASS[value] || 'badge'}>{value}</span>
}

export function CategoryBadge({ value }) {
  return <span className={CATEGORY_CLASS[value] || 'badge'}>{value}</span>
}
