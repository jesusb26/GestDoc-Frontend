import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useFormik } from 'formik'
import * as yup from 'yup'
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  MenuItem,
  TextField,
  Typography,
  Alert,
} from '@mui/material'
import { documentService } from '../services/documentService.js'
import LoadingIndicator from '../components/LoadingIndicator.jsx'

const states = ['BORRADOR', 'EN_REVISION', 'PENDIENTE_VERIFICACION', 'VERIFICADO', 'PUBLICADO', 'RECHAZADO', 'ARCHIVADO']

const schema = yup.object({
  titulo: yup.string().required('El título es obligatorio'),
  descripcion: yup.string().required('La descripción es obligatoria'),
  estado: yup.string().required('El estado es obligatorio'),
})

const DocumentFormPage = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const [loading, setLoading] = useState(Boolean(id))
  const [error, setError] = useState(null)
  const [serverMessage, setServerMessage] = useState(null)

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      titulo: '',
      descripcion: '',
      estado: 'BORRADOR',
      archivo: null,
      nombreArchivo: '',
    },
    validationSchema: schema,
    onSubmit: async (values) => {
      try {
        setError(null)
        const payload = {
          titulo: values.titulo,
          descripcion: values.descripcion,
          archivo: values.archivo,
        }

        if (id) {
          await documentService.update(id, payload)
          await documentService.changeState(id, values.estado)
          setServerMessage('Documento actualizado correctamente')
        } else {
          await documentService.create(payload)
          setServerMessage('Documento creado correctamente')
          navigate('/documentos')
        }
      } catch (err) {
        setError(err?.response?.data?.mensaje || err?.response?.data?.message || 'No se pudo guardar el documento')
      }
    },
  })

  useEffect(() => {
    if (!id) {
      setLoading(false)
      return
    }

    const loadDocument = async () => {
      try {
        const response = await documentService.getById(id)
        formik.setValues({
          titulo: response.data?.titulo || '',
          descripcion: response.data?.descripcion || '',
          estado: response.data?.estado || 'BORRADOR',
          archivo: null,
          nombreArchivo: response.data?.nombreArchivo || '',
        })
      } catch (err) {
        setError('No se pudo cargar el documento')
      } finally {
        setLoading(false)
      }
    }

    loadDocument()
  }, [id])

  if (loading) {
    return <LoadingIndicator />
  }

  return (
    <Container maxWidth="md" sx={{ py: 2 }}>
      <Typography variant="h4" mb={1}>
        {id ? 'Editar documento' : 'Nuevo documento'}
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Completa los datos y guarda el documento para continuar con el flujo de revisión.
      </Typography>
      <Card>
        <CardContent>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}
          {serverMessage && (
            <Alert severity="success" sx={{ mb: 2 }}>
              {serverMessage}
            </Alert>
          )}
          <Box component="form" noValidate onSubmit={formik.handleSubmit}>
            <TextField
              label="Título"
              name="titulo"
              fullWidth
              margin="normal"
              value={formik.values.titulo}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.titulo && Boolean(formik.errors.titulo)}
              helperText={formik.touched.titulo && formik.errors.titulo}
            />
            <TextField
              label="Descripción"
              name="descripcion"
              fullWidth
              margin="normal"
              value={formik.values.descripcion}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.descripcion && Boolean(formik.errors.descripcion)}
              helperText={formik.touched.descripcion && formik.errors.descripcion}
              multiline
              minRows={2}
            />
            <TextField
              label="Archivo actual"
              name="nombreArchivo"
              fullWidth
              margin="normal"
              value={formik.values.nombreArchivo || 'Sin archivo seleccionado'}
              InputProps={{ readOnly: true }}
            />
            <Button variant="outlined" component="label" sx={{ mt: 1 }}>
              {formik.values.archivo ? 'Cambiar archivo' : id ? 'Reemplazar archivo' : 'Seleccionar archivo'}
              <input
                hidden
                type="file"
                onChange={(event) => {
                  const file = event.currentTarget.files?.[0] || null
                  formik.setFieldValue('archivo', file)
                  formik.setFieldValue('nombreArchivo', file?.name || '')
                }}
              />
            </Button>
            <TextField
              label="Estado"
              name="estado"
              select
              fullWidth
              margin="normal"
              value={formik.values.estado}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.estado && Boolean(formik.errors.estado)}
              helperText={formik.touched.estado && formik.errors.estado}
              disabled={!id}
            >
              {states.map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </TextField>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mt: 3 }}>
              <Button variant="contained" type="submit">
                Guardar
              </Button>
              <Button variant="outlined" onClick={() => navigate('/documentos')}>
                Cancelar
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Container>
  )
}

export default DocumentFormPage
