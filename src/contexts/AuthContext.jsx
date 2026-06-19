import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../utils/api.js'
import { authService } from '../services/authService.js'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('gestdoc_token') || '')
  const [loading, setLoading] = useState(Boolean(token))
  const [authError, setAuthError] = useState(null)

  useEffect(() => {
    api.setToken(token)
    if (!token) {
      setLoading(false)
      return
    }

    const loadProfile = async () => {
      try {
        setLoading(true)
        const response = await authService.getProfile()
        setUser(response.data)
      } catch (error) {
        localStorage.removeItem('gestdoc_token')
        setToken('')
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    loadProfile()
  }, [token])

  const login = async ({ email, password }) => {
    setAuthError(null)
    try {
      const response = await authService.login({ email, password })
      const data = response.data

      const receivedToken = data?.token
      if (!receivedToken) {
        throw new Error('Token de autenticación no recibido')
      }

      setToken(receivedToken)
      localStorage.setItem('gestdoc_token', receivedToken)
      api.setToken(receivedToken)
      setUser(data)
      return { ok: true }
    } catch (error) {
      setAuthError(error?.response?.data?.mensaje || error?.response?.data?.message || error.message || 'Error al iniciar sesión')
      return { error: true }
    }
  }

  const logout = () => {
    localStorage.removeItem('gestdoc_token')
    setToken('')
    setUser(null)
    api.setToken('')
    navigate('/login')
  }

  const updateProfile = async (profileData) => {
    try {
      const response = await authService.updateProfile(profileData)
      setUser(response.data)
      return response.data
    } catch (error) {
      throw error
    }
  }

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      authError,
      login,
      logout,
      updateProfile,
    }),
    [user, token, loading, authError],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth debe utilizarse dentro de AuthProvider')
  }
  return context
}
