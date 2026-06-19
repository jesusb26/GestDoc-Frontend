import { useState } from 'react'
import { Box, Button, Card, CardContent, Container, Divider, TextField, Typography } from '@mui/material'
import { chatService } from '../services/chatService.js'

const ChatPage = () => {
  const [messages, setMessages] = useState([
    { author: 'assistant', text: 'Hola, soy el asistente IA de GestDoc. ¿En qué puedo ayudarte hoy?' },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSend = async () => {
    if (!input.trim()) return
    const userMessage = { author: 'user', text: input.trim() }
    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setLoading(true)

    const reply = await chatService.sendMessage(userMessage.text)
    setMessages((prev) => [...prev, { author: 'assistant', text: reply.text || reply.message || 'No hay respuesta disponible en este momento.' }])
    setLoading(false)
  }

  return (
    <Container maxWidth="md" sx={{ py: 2 }}>
      <Typography variant="h4" gutterBottom>
        Asistente IA
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Consulta el sistema, solicita ayuda con documentos, flujos, firmas o políticas de verificación.
      </Typography>
      <Card>
        <CardContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {messages.map((message, index) => (
              <Box
                key={`${message.author}-${index}`}
                sx={{
                  alignSelf: message.author === 'user' ? 'flex-end' : 'flex-start',
                  bgcolor: message.author === 'user' ? 'primary.light' : 'grey.100',
                  p: 2,
                  borderRadius: 2,
                  maxWidth: '85%',
                }}
              >
                <Typography variant="body2" color="text.secondary">
                  {message.author === 'user' ? 'Tú' : 'Asistente IA'}
                </Typography>
                <Typography variant="body1">{message.text}</Typography>
              </Box>
            ))}
          </Box>
          <Divider sx={{ my: 2 }} />
          <Box component="form" onSubmit={(event) => { event.preventDefault(); handleSend() }} sx={{ display: 'flex', gap: 1 }}>
            <TextField
              value={input}
              onChange={(event) => setInput(event.target.value)}
              fullWidth
              placeholder="Escribe tu pregunta..."
            />
            <Button type="submit" variant="contained" disabled={loading || !input.trim()}>
              {loading ? 'Enviando...' : 'Enviar'}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Container>
  )
}

export default ChatPage
