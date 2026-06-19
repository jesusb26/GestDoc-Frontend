import api from '../utils/api.js'

const sendMessage = async (message) => {
  try {
    const response = await api.post('/ai/chat', { message })
    return response.data
  } catch (error) {
    return {
      author: 'assistant',
      text: 'No hay conexión con el asistente IA. Describe tu pregunta y te ayudaré desde el frontend.',
    }
  }
}

export const chatService = {
  sendMessage,
}
