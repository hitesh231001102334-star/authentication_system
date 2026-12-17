import { useEffect, useState } from 'react'
import seedTasks from '../data/seedTasks'
import { TaskContext } from './contexts'

const STORAGE_KEY = 'task_manager_tasks'

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved)
      if (Array.isArray(parsed)) {
        return parsed
      }
    }
  } catch {
    return seedTasks
  }
  return seedTasks
}

function nextTaskId(tasks) {
  const numericIds = tasks
    .map((item) => Number(item.id))
    .filter((num) => Number.isFinite(num))
  const highest = numericIds.length > 0 ? Math.max(...numericIds) : 100
  return String(highest + 1)
}

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(loadTasks)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    } catch {
      return undefined
    }
  }, [tasks])

  function addTask(formData) {
    const created = {
      id: nextTaskId(tasks),
      header: formData.header.trim(),
      description: formData.description.trim(),
      priority: formData.priority,
      category: formData.category,
      raisedAt: new Date().toISOString(),
      dueDate: formData.dueDate,
      status: formData.status || 'Raised',
    }
    setTasks((prev) => [created, ...prev])
    return created
  }

  function updateTask(taskId, updates) {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId) return task
        return {
          ...task,
          ...updates,
          header:
            updates.header !== undefined ? updates.header.trim() : task.header,
          description:
            updates.description !== undefined
              ? updates.description.trim()
              : task.description,
        }
      }),
    )
  }

  function completeTask(taskId) {
    updateTask(taskId, { status: 'Closed' })
  }

  function reopenTask(taskId) {
    updateTask(taskId, { status: 'Pending' })
  }

  function deleteTask(taskId) {
    setTasks((prev) => prev.filter((task) => task.id !== taskId))
  }

  function getTaskById(taskId) {
    return tasks.find((task) => task.id === taskId) || null
  }

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        updateTask,
        completeTask,
        reopenTask,
        deleteTask,
        getTaskById,
      }}
    >
      {children}
    </TaskContext.Provider>
  )
}
