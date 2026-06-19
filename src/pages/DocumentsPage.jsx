import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Chip,
} from '@mui/material'
import { documentService } from '../services/documentService.js'
import LoadingIndicator from '../components/LoadingIndicator.jsx'

const statusColor = (estado) => {
  switch (estado) {
    case 'BORRADOR':
    case 'INACTIVO':
      return 'default'
    case 'EN_REVISION':
    case 'PENDIENTE_VERIFICACION':
      return 'warning'
    case 'VERIFICADO':
    case 'PUBLICADO':
      return 'success'
    case 'RECHAZADO':
    case 'ARCHIVADO':
      return 'error'
    default:
      return 'primary'
  }
}

const DocumentsPage = () => {
  const navigate = useNavigate()
  const [documents, setDocuments] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchDocuments = async () => {
    try {
      setLoading(true)
      const response = await documentService.list()
      setDocuments(response.data || [])
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDocuments()
  }, [])

  const handleDownload = async (doc) => {
    const response = await documentService.download(doc.id)
    const url = URL.createObjectURL(response.data)
    const link = document.createElement('a')
    link.href = url
    link.download = doc.nombreArchivo || `documento-${doc.id}`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <Container maxWidth="xl" sx={{ py: 2 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Box>
          <Typography variant="h4">Documentos</Typography>
          <Typography variant="body2" color="text.secondary">
            Gestión de documentos, estados, versiones y trazabilidad.
          </Typography>
        </Box>
        <Box>
          <Button variant="outlined" onClick={fetchDocuments} sx={{ mr: 1 }}>
            Actualizar
          </Button>
          <Button variant="contained" onClick={() => navigate('/documentos/nuevo')}>
            Nuevo documento
          </Button>
        </Box>
      </Box>
      <Card>
        <CardContent>
          {loading ? (
            <LoadingIndicator />
          ) : (
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Título</TableCell>
                    <TableCell>Estado</TableCell>
                    <TableCell>Versión</TableCell>
                    <TableCell>Última actualización</TableCell>
                    <TableCell align="right">Acciones</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {documents.map((doc) => (
                    <TableRow key={doc.id} hover>
                      <TableCell>{doc.titulo || 'Documento sin título'}</TableCell>
                      <TableCell>
                        <Chip label={doc.estado || 'SIN ESTADO'} color={statusColor(doc.estado)} size="small" />
                      </TableCell>
                      <TableCell>{doc.version || 1}</TableCell>
                      <TableCell>{new Date(doc.fechaActualizacion || doc.fechaCreacion || Date.now()).toLocaleString()}</TableCell>
                      <TableCell align="right">
                        <Button onClick={() => navigate(`/documentos/${doc.id}`)} size="small" variant="text">
                          Ver
                        </Button>
                        <Button onClick={() => handleDownload(doc)} size="small" variant="text">
                          Descargar
                        </Button>
                        <Button onClick={() => navigate(`/documentos/${doc.id}/editar`)} size="small" variant="text">
                          Editar
                        </Button>
                        <Button onClick={() => navigate(`/documentos/${doc.id}/historial`)} size="small" variant="text">
                          Historial
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                  {documents.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={5} align="center" sx={{ py: 6 }}>
                        No se encontraron documentos.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>
    </Container>
  )
}

export default DocumentsPage
