import { useState } from 'react'
import { createToken, decodeToken, verifyToken } from '../utils/jwt'
import { AuthContext } from './contexts'

const TOKEN_KEY = 'tm_auth_token'
const REMEMBERED_USER_KEY = 'tm_remembered_user'

function loadSession() {
  try {
    const localToken = localStorage.getItem(TOKEN_KEY)
    if (localToken) {
      const payload = verifyToken(localToken)
      if (payload) {
        return {
          token: localToken,
          user: {
            name: payload.name,
            role: payload.role,
            issuedAt: payload.iat,
            expiresAt: payload.exp,
          },
          remembered: true,
        }
      }
      localStorage.removeItem(TOKEN_KEY)
    }

    const sessionToken = sessionStorage.getItem(TOKEN_KEY)
    if (sessionToken) {
      const payload = verifyToken(sessionToken)
      if (payload) {
        return {
          token: sessionToken,
          user: {
            name: payload.name,
            role: payload.role,
            issuedAt: payload.iat,
            expiresAt: payload.exp,
          },
          remembered: false,
        }
      }
      sessionStorage.removeItem(TOKEN_KEY)
    }
  } catch {
    return null
  }
  return null
}

function readRememberedUsername() {
  try {
    return localStorage.getItem(REMEMBERED_USER_KEY) || ''
  } catch {
    return ''
  }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(loadSession)
  const [rememberedUsername, setRememberedUsername] = useState(
    readRememberedUsername,
  )

  function login(username, remember) {
    const cleanName = username.trim()
    const token = createToken(cleanName)
    const decoded = decodeToken(token)
    const payload = decoded.payload

    const nextSession = {
      token,
      user: {
        name: payload.name,
        role: payload.role,
        issuedAt: payload.iat,
        expiresAt: payload.exp,
      },
      remembered: Boolean(remember),
    }

    try {
      localStorage.removeItem(TOKEN_KEY)
      sessionStorage.removeItem(TOKEN_KEY)

      if (remember) {
        localStorage.setItem(TOKEN_KEY, token)
        localStorage.setItem(REMEMBERED_USER_KEY, cleanName)
        setRememberedUsername(cleanName)
      } else {
        sessionStorage.setItem(TOKEN_KEY, token)
        localStorage.removeItem(REMEMBERED_USER_KEY)
        setRememberedUsername('')
      }
    } catch {
      // keep in-memory session if storage is blocked
    }

    setSession(nextSession)
  }

  function logout() {
    try {
      localStorage.removeItem(TOKEN_KEY)
      sessionStorage.removeItem(TOKEN_KEY)
    } catch {
      // ignore storage errors
    }
    setSession(null)
  }

  function refreshSession() {
    if (!session?.user?.name) return
    login(session.user.name, session.remembered)
  }

  const activePayload = session?.token ? verifyToken(session.token) : null

  return (
    <AuthContext.Provider
      value={{
        user: activePayload ? session.user : null,
        token: activePayload ? session.token : null,
        remembered: session ? session.remembered : false,
        rememberedUsername,
        login,
        logout,
        refreshSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
