import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Box, Button, Card, CardContent, Chip, Container, Divider, Grid, Typography } from '@mui/material'
import { documentService } from '../services/documentService.js'
import LoadingIndicator from '../components/LoadingIndicator.jsx'

const DocumentDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [documento, setDocumento] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadDocument = async () => {
      try {
        const response = await documentService.getById(id)
        setDocumento(response.data)
      } finally {
        setLoading(false)
      }
    }

    loadDocument()
  }, [id])

  const handleDownload = async () => {
    const response = await documentService.download(id)
    const url = URL.createObjectURL(response.data)
    const link = document.createElement('a')
    link.href = url
    link.download = documento?.nombreArchivo || `documento-${id}`
    link.click()
    URL.revokeObjectURL(url)
  }

  if (loading) {
    return <LoadingIndicator />
  }

  if (!documento) {
    return (
      <Container maxWidth="md" sx={{ py: 2 }}>
        <Typography>No se pudo cargar el documento.</Typography>
      </Container>
    )
  }

  return (
    <Container maxWidth="md" sx={{ py: 2 }}>
      <Box display="flex" justifyContent="space-between" gap={2} flexWrap="wrap" mb={2}>
        <Box>
          <Typography variant="h4">{documento.titulo}</Typography>
          <Typography variant="body2" color="text.secondary">
            Versión {documento.version || 1} · {documento.nombreArchivo || 'Sin archivo'}
          </Typography>
        </Box>
        <Box display="flex" gap={1} flexWrap="wrap">
          <Button variant="outlined" onClick={() => navigate(`/documentos/${id}/historial`)}>
            Historial
          </Button>
          <Button variant="outlined" onClick={() => navigate(`/documentos/${id}/editar`)}>
            Editar
          </Button>
          <Button variant="contained" onClick={handleDownload}>
            Descargar
          </Button>
        </Box>
      </Box>

      <Card>
        <CardContent>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" color="text.secondary">
                Estado
              </Typography>
              <Chip label={documento.estado || 'SIN ESTADO'} sx={{ mt: 0.5 }} />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" color="text.secondary">
                Tamaño
              </Typography>
              <Typography>{documento.tamanioBytes ?? 0} bytes</Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" color="text.secondary">
                Creado
              </Typography>
              <Typography>{new Date(documento.fechaCreacion || Date.now()).toLocaleString()}</Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" color="text.secondary">
                Actualizado
              </Typography>
              <Typography>{new Date(documento.fechaActualizacion || Date.now()).toLocaleString()}</Typography>
            </Grid>
          </Grid>
          <Divider sx={{ my: 3 }} />
          <Typography variant="h6" gutterBottom>
            Descripción
          </Typography>
          <Typography sx={{ whiteSpace: 'pre-wrap' }}>{documento.descripcion || 'Sin descripción.'}</Typography>
        </CardContent>
      </Card>
    </Container>
  )
}

export default DocumentDetailPage
