import api from '../utils/api.js'

const list = () => api.get('/usuarios')

export const userService = {
  list,
}
