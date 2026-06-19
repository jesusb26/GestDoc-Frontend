import { useEffect, useState } from 'react'
import { useFormik } from 'formik'
import * as yup from 'yup'
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Divider,
  Grid,
  MenuItem,
  Paper,
  TextField,
  Typography,
  Alert,
} from '@mui/material'
import { flowService } from '../services/flowService.js'
import LoadingIndicator from '../components/LoadingIndicator.jsx'

const schema = yup.object({
  nombre: yup.string().required('El nombre del flujo es obligatorio'),
  descripcion: yup.string().optional(),
  definicion: yup.string().required('La definición en JSON es obligatoria'),
})

const FlowsPage = () => {
  const [flows, setFlows] = useState([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState(null)
  const [error, setError] = useState(null)

  const formik = useFormik({
    initialValues: {
      nombre: '',
      descripcion: '',
      definicion: JSON.stringify({ pasos: [] }, null, 2),
    },
    validationSchema: schema,
    onSubmit: async (values, { resetForm }) => {
      setError(null)
      try {
        const estructuraJson = JSON.stringify(JSON.parse(values.definicion))
        const created = await flowService.create({ nombre: values.nombre, descripcion: values.descripcion })
        if (created.data?.id) {
          await flowService.update(created.data.id, {
            nombre: values.nombre,
            descripcion: values.descripcion,
            estructuraJson,
          })
        }
        setMessage('Flujo creado correctamente')
        resetForm()
        loadFlows()
      } catch (err) {
        setError(err?.response?.data?.mensaje || err?.response?.data?.message || 'No se pudo crear el flujo')
      }
    },
  })

  const loadFlows = async () => {
    try {
      setLoading(true)
      const response = await flowService.list()
      setFlows(response.data || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadFlows()
  }, [])

  const handleAction = async (flowId, action) => {
    try {
      if (action === 'publicar') {
        await flowService.publish(flowId)
      } else if (action === 'pausar') {
        await flowService.pause(flowId)
      }
      loadFlows()
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <Container maxWidth="xl" sx={{ py: 2 }}>
      <Typography variant="h4" gutterBottom>
        Flujos de trabajo
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Crea y controla los flujos personalizados para el ciclo de vida de documentos.
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              {message && (
                <Alert severity="success" sx={{ mb: 2 }}>
                  {message}
                </Alert>
              )}
              {error && (
                <Alert severity="error" sx={{ mb: 2 }}>
                  {error}
                </Alert>
              )}
              <Box component="form" noValidate onSubmit={formik.handleSubmit}>
                <TextField
                  label="Nombre del flujo"
                  name="nombre"
                  fullWidth
                  margin="normal"
                  value={formik.values.nombre}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.nombre && Boolean(formik.errors.nombre)}
                  helperText={formik.touched.nombre && formik.errors.nombre}
                />
                <TextField
                  label="Descripción"
                  name="descripcion"
                  fullWidth
                  margin="normal"
                  value={formik.values.descripcion}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  multiline
                  minRows={2}
                />
                <TextField
                  label="Definición JSON"
                  name="definicion"
                  fullWidth
                  margin="normal"
                  value={formik.values.definicion}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.definicion && Boolean(formik.errors.definicion)}
                  helperText={formik.touched.definicion && formik.errors.definicion}
                  multiline
                  minRows={8}
                />
                <Button type="submit" variant="contained" sx={{ mt: 2 }}>
                  Crear flujo
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2, minHeight: 520 }}>
            {loading ? (
              <LoadingIndicator message="Cargando flujos..." />
            ) : (
              flows.map((flow) => (
                <Card key={flow.id} variant="outlined" sx={{ mb: 2 }}>
                  <CardContent>
                    <Typography variant="h6">{flow.nombre || flow.name}</Typography>
                    <Typography color="text.secondary" variant="body2" mb={1}>
                      Estado: {flow.estado || flow.status || 'BORRADOR'}
                    </Typography>
                    <Typography color="text.secondary" variant="body2" mb={1}>
                      {flow.descripcion || 'Sin descripción'}
                    </Typography>
                    <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap', fontFamily: 'monospace' }}>
                      {flow.estructuraJson || '{}'}
                    </Typography>
                    <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                      <Button variant="contained" size="small" onClick={() => handleAction(flow.id, 'publicar')}>
                        Publicar
                      </Button>
                      <Button variant="outlined" size="small" onClick={() => handleAction(flow.id, 'pausar')}>
                        Pausar
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              ))
            )}
          </Paper>
        </Grid>
      </Grid>
    </Container>
  )
}

export default FlowsPage
