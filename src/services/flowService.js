import api from '../utils/api.js'

const toParams = (payload) => {
  const params = new URLSearchParams()
  Object.entries(payload).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      params.append(key, value)
    }
  })
  return params
}

const list = () => api.get('/flujos')
const getById = (id) => api.get(`/flujos/${id}`)
const create = (payload) => api.post('/flujos/crear', null, { params: payload })
const update = (id, payload) => api.put(`/flujos/${id}/actualizar`, null, { params: toParams(payload) })
const publish = (id) => api.post(`/flujos/${id}/publicar`)
const pause = (id) => api.post(`/flujos/${id}/pausar`)
const remove = (id) => api.delete(`/flujos/${id}`)

export const flowService = {
  list,
  getById,
  create,
  update,
  publish,
  pause,
  remove,
}
