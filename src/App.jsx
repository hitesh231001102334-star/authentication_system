import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/AppLayout'
import { ProtectedRoute } from './components/ProtectedRoute'
import { AuthProvider } from './context/AuthProvider'
import { TaskProvider } from './context/TaskProvider'
import { AddTaskPage } from './pages/AddTaskPage'
import { CompletedTasksPage } from './pages/CompletedTasksPage'
import { DashboardPage } from './pages/DashboardPage'
import { EditTaskPage } from './pages/EditTaskPage'
import { LoginPage } from './pages/LoginPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { TaskDetailsPage } from './pages/TaskDetailsPage'
import { TasksPage } from './pages/TasksPage'
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <TaskProvider>
          <Routes>
            <Route path="/login" element={<LoginPage />} />

            <Route element={<ProtectedRoute />}>
              <Route path="/" element={<AppLayout />}>
                <Route index element={<DashboardPage />} />

                <Route path="tasks">
                  <Route index element={<TasksPage />} />
                  <Route path=":taskId" element={<TaskDetailsPage />} />
                  <Route path=":taskId/edit" element={<EditTaskPage />} />
                </Route>

                <Route path="add-task" element={<AddTaskPage />} />
                <Route path="completed" element={<CompletedTasksPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Route>
          </Routes>
        </TaskProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
