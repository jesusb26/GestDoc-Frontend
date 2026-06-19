import { useEffect, useState } from 'react'
import { Box, Button, Card, CardContent, Container, Grid, Typography, Chip } from '@mui/material'
import { documentService } from '../services/documentService.js'
import LoadingIndicator from '../components/LoadingIndicator.jsx'

const VerificationPage = () => {
  const [documents, setDocuments] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchPending = async () => {
    try {
      setLoading(true)
      const response = await documentService.list({ estado: 'PENDIENTE_VERIFICACION' })
      setDocuments(response.data || [])
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPending()
  }, [])

  const handleDecision = async (id, decision) => {
    try {
      await documentService.changeState(id, decision)
      fetchPending()
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <Container maxWidth="xl" sx={{ py: 2 }}>
      <Typography variant="h4" gutterBottom>
        Verificación de documentos
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Revisa el estado de los documentos pendientes y aprueba o rechaza según las reglas del flujo.
      </Typography>
      {loading ? (
        <LoadingIndicator />
      ) : (
        <Grid container spacing={2}>
          {documents.length === 0 ? (
            <Typography variant="body1">No hay documentos pendientes de verificación.</Typography>
          ) : (
            documents.map((doc) => (
              <Grid item xs={12} md={6} key={doc.id}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      {doc.titulo || 'Documento sin título'}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mb={2}>
                      Estado actual: <Chip label={doc.estado || 'PENDIENTE_VERIFICACION'} size="small" />
                    </Typography>
                    <Typography variant="body2" mb={2}>
                      {doc.descripcion || 'Sin descripción disponible'}
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                      <Button variant="contained" color="success" onClick={() => handleDecision(doc.id, 'VERIFICADO')}>
                        Aprobar
                      </Button>
                      <Button variant="outlined" color="error" onClick={() => handleDecision(doc.id, 'RECHAZADO')}>
                        Rechazar
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))
          )}
        </Grid>
      )}
    </Container>
  )
}

export default VerificationPage
