import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Box, Card, CardContent, Container, Divider, List, ListItem, ListItemText, Typography } from '@mui/material'
import { documentService } from '../services/documentService.js'
import LoadingIndicator from '../components/LoadingIndicator.jsx'

const DocumentHistoryPage = () => {
  const { id } = useParams()
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const response = await documentService.history(id)
        setHistory(response.data || [])
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    loadHistory()
  }, [id])

  if (loading) {
    return <LoadingIndicator />
  }

  return (
    <Container maxWidth="md" sx={{ py: 2 }}>
      <Typography variant="h4" gutterBottom>
        Historial de documento
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Registro de cambios, estados y auditoría de cada versión.
      </Typography>
      <Card>
        <CardContent>
          {history.length === 0 ? (
            <Typography variant="body1">No hay registros de historial para este documento.</Typography>
          ) : (
            <List>
              {history.map((entry) => (
                <Box key={entry.id || `${entry.fechaOperacion}-${entry.tipoOperacion}`}>
                  <ListItem alignItems="flex-start">
                    <ListItemText
                      primary={`${entry.tipoOperacion || 'OPERACION'} - ${entry.usuario?.nombre || 'Sistema'}`}
                      secondary={
                        <>
                          <Typography component="span" variant="body2" color="text.primary">
                            {new Date(entry.fechaOperacion || Date.now()).toLocaleString()}
                          </Typography>
                          {entry.descripcion ? ` - ${entry.descripcion}` : ''}
                        </>
                      }
                    />
                  </ListItem>
                  <Divider component="li" />
                </Box>
              ))}
            </List>
          )}
        </CardContent>
      </Card>
    </Container>
  )
}

export default DocumentHistoryPage
