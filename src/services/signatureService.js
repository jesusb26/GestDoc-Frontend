import api from '../utils/api.js'

const listByUser = (usuarioId) => api.get(`/firmas/usuario/${usuarioId}`)
const listPendingByUser = (usuarioId) => api.get(`/firmas/usuario/${usuarioId}/pendientes`)
const listByDocument = (documentoId) => api.get(`/firmas/documento/${documentoId}`)
const getByToken = (token) => api.get(`/firmas/token/${token}`)
const create = ({ documentoId, usuarioId }) => api.post(`/firmas/crear/${documentoId}/${usuarioId}`)
const sign = (token, { razonFirma, datosFirma }) => api.post(`/firmas/${token}/firmar`, null, {
  params: { razonFirma, datosFirma },
})
const reject = (token, razonRechazo) => api.post(`/firmas/${token}/rechazar`, null, { params: { razonRechazo } })

export const signatureService = {
  listByUser,
  listPendingByUser,
  listByDocument,
  getByToken,
  create,
  sign,
  reject,
}
