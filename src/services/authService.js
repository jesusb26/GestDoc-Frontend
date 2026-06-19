import api from '../utils/api.js'

const login = ({ email, password }) => api.post('/auth/login', { email, password })
const register = (payload) => api.post('/auth/registro', payload)
const getProfile = () => api.get('/auth/perfil')
const updateProfile = (profileData) => api.put('/auth/perfil', profileData)

export const authService = {
  login,
  register,
  getProfile,
  updateProfile,
}
