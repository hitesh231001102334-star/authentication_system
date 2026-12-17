import { createContext, useContext } from 'react'

export const AuthContext = createContext(null)
export const TaskContext = createContext(null)

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider')
  }
  return ctx
}

export function useTasks() {
  const ctx = useContext(TaskContext)
  if (!ctx) {
    throw new Error('useTasks must be used inside TaskProvider')
  }
  return ctx
}
