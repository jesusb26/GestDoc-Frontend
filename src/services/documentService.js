import api from '../utils/api.js'

const toFormData = ({ titulo, descripcion, archivo }) => {
  const formData = new FormData()
  formData.append('titulo', titulo)
  if (descripcion) {
    formData.append('descripcion', descripcion)
  }
  if (archivo) {
    formData.append('archivo', archivo)
  }
  return formData
}

const list = (params) => api.get('/documentos', { params })
const getById = (id) => api.get(`/documentos/${id}`)
const create = (payload) => api.post('/documentos/crear', toFormData(payload), {
  headers: { 'Content-Type': 'multipart/form-data' },
})
const update = (id, payload) => api.put(`/documentos/${id}/editar`, toFormData(payload), {
  headers: { 'Content-Type': 'multipart/form-data' },
})
const changeState = (id, estado) => api.put(`/documentos/${id}/cambiar-estado`, null, { params: { estado } })
const share = (id, usuarioId) => api.post(`/documentos/${id}/compartir/${usuarioId}`)
const history = (id) => api.get(`/documentos/${id}/historial`)
const download = (id) => api.get(`/documentos/${id}/descargar`, { responseType: 'blob' })

export const documentService = {
  list,
  getById,
  create,
  update,
  changeState,
  share,
  history,
  download,
}
