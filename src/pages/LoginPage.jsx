import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/contexts'
import { getPasswordStrength } from '../utils/passwordStrength'

export function LoginPage() {
  const { user, token, rememberedUsername, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/'

  const [username, setUsername] = useState(rememberedUsername || '')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(Boolean(rememberedUsername))
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})

  if (user && token) {
    return <Navigate to={from} replace />
  }

  const strength = getPasswordStrength(password)

  function handleUsernameChange(e) {
    const value = e.target.value
    setUsername(value)
    if (errors.username && value.trim()) {
      setErrors((prev) => ({ ...prev, username: '' }))
    }
  }

  function handlePasswordChange(e) {
    const value = e.target.value
    setPassword(value)
    if (errors.password && value) {
      setErrors((prev) => ({ ...prev, password: '' }))
    }
  }

  function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = {}
    if (!username.trim()) {
      nextErrors.username = 'Username is required.'
    }
    if (!password) {
      nextErrors.password = 'Password is required.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setErrors({})
    login(username, rememberMe)
    navigate(from, { replace: true })
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header">
          <span className="brand-mark" aria-hidden="true">
            TM
          </span>
          <div>
            <h1>Task Manager Login</h1>
            <p>Sign in with your account to open the dashboard.</p>
          </div>
        </div>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <label htmlFor="login-username">Username</label>
            <input
              id="login-username"
              type="text"
              value={username}
              onChange={handleUsernameChange}
              placeholder="Enter username"
              autoComplete="username"
              aria-invalid={Boolean(errors.username)}
              className={errors.username ? 'input-error' : ''}
              autoFocus
            />
            {errors.username && (
              <span className="field-error" role="alert">
                {errors.username}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="login-password">Password</label>
            <div className="password-input-wrap">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={handlePasswordChange}
                placeholder="Enter password"
                autoComplete="current-password"
                aria-invalid={Boolean(errors.password)}
                className={errors.password ? 'input-error' : ''}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            {errors.password && (
              <span className="field-error" role="alert">
                {errors.password}
              </span>
            )}

            {password.length > 0 && (
              <div className="strength-box" aria-live="polite">
                <div className="strength-bars" aria-hidden="true">
                  <span
                    className={
                      strength.score >= 1
                        ? `strength-bar level-${strength.score}`
                        : 'strength-bar'
                    }
                  />
                  <span
                    className={
                      strength.score >= 2
                        ? `strength-bar level-${strength.score}`
                        : 'strength-bar'
                    }
                  />
                  <span
                    className={
                      strength.score >= 3
                        ? `strength-bar level-${strength.score}`
                        : 'strength-bar'
                    }
                  />
                </div>
                <div className="strength-meta">
                  <span className={`strength-label level-${strength.score}`}>
                    Password strength: {strength.label}
                  </span>
                  <span className="strength-hint">{strength.hint}</span>
                </div>
              </div>
            )}
          </div>

          <label className="checkbox-row" htmlFor="remember-user">
            <input
              id="remember-user"
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            <span>Remember user on this browser</span>
          </label>

          <button type="submit" className="btn btn-primary btn-full">
            Sign in
          </button>
        </form>
      </div>
    </div>
  )
}
