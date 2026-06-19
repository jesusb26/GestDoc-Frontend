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
  List,
  ListItem,
  ListItemText,
  Paper,
  TextField,
  Typography,
  Alert,
  MenuItem,
} from '@mui/material'
import { signatureService } from '../services/signatureService.js'
import { userService } from '../services/userService.js'
import { useAuth } from '../contexts/AuthContext.jsx'
import LoadingIndicator from '../components/LoadingIndicator.jsx'

const validationSchema = yup.object({
  documentoId: yup.string().required('El ID del documento es obligatorio'),
  usuarioId: yup.string().required('El ID del usuario es obligatorio'),
  mensaje: yup.string().optional(),
})

const SignaturesPage = () => {
  const { user } = useAuth()
  const [signatures, setSignatures] = useState([])
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [feedback, setFeedback] = useState(null)
  const [problem, setProblem] = useState(null)

  const formik = useFormik({
    initialValues: {
      documentoId: '',
      usuarioId: '',
      mensaje: '',
    },
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        setProblem(null)
        await signatureService.create(values)
        setFeedback('Solicitud de firma registrada correctamente')
        resetForm()
        loadSignatures()
      } catch (err) {
        setProblem(err?.response?.data?.message || 'No se pudo crear la solicitud de firma')
      }
    },
  })

  const loadSignatures = async () => {
    try {
      setLoading(true)
      const response = await signatureService.listByUser(user?.usuarioId || user?.id)
      setSignatures(response.data || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const loadData = async () => {
      try {
        const usersResponse = await userService.list()
        setUsers(usersResponse.data || [])
      } catch (err) {
        console.error(err)
      }
      loadSignatures()
    }

    if (user?.usuarioId || user?.id) {
      loadData()
    }
  }, [user?.usuarioId, user?.id])

  return (
    <Container maxWidth="xl" sx={{ py: 2 }}>
      <Typography variant="h4" gutterBottom>
        Firmas digitales
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Monitorea solicitudes de firma, estado de tokens y registros de auditoría.
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} lg={5}>
          <Card>
            <CardContent>
              {feedback && (
                <Alert severity="success" sx={{ mb: 2 }}>
                  {feedback}
                </Alert>
              )}
              {problem && (
                <Alert severity="error" sx={{ mb: 2 }}>
                  {problem}
                </Alert>
              )}
              <Box component="form" noValidate onSubmit={formik.handleSubmit}>
                <TextField
                  label="ID del documento"
                  name="documentoId"
                  fullWidth
                  margin="normal"
                  value={formik.values.documentoId}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.documentoId && Boolean(formik.errors.documentoId)}
                  helperText={formik.touched.documentoId && formik.errors.documentoId}
                />
                <TextField
                  label="ID del usuario"
                  name="usuarioId"
                  select
                  fullWidth
                  margin="normal"
                  value={formik.values.usuarioId}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.usuarioId && Boolean(formik.errors.usuarioId)}
                  helperText={formik.touched.usuarioId && formik.errors.usuarioId}
                >
                  {users.map((item) => (
                    <MenuItem key={item.id} value={item.id}>
                      {item.nombre} {item.apellido} - {item.rol}
                    </MenuItem>
                  ))}
                </TextField>
                <TextField
                  label="Mensaje opcional"
                  name="mensaje"
                  fullWidth
                  margin="normal"
                  value={formik.values.mensaje}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  multiline
                  minRows={3}
                />
                <Button type="submit" variant="contained" sx={{ mt: 2 }}>
                  Solicitar firma
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} lg={7}>
          <Paper sx={{ p: 2, minHeight: 420 }}>
            <Typography variant="h6" mb={2}>
              Solicitudes de firma
            </Typography>
            {loading ? (
              <LoadingIndicator message="Cargando solicitudes..." />
            ) : signatures.length === 0 ? (
              <Typography>No hay solicitudes de firma registradas.</Typography>
            ) : (
              <List>
                {signatures.map((item) => (
                  <Box key={item.id || item.token} mb={1}>
                    <ListItem alignItems="flex-start">
                      <ListItemText
                        primary={`Documento ${item.documentoId || item.documentId || 'N/A'} · Usuario ${item.usuarioId || item.userId || 'N/A'}`}
                        secondary={
                          <>
                            <Typography component="span" variant="body2" color="text.primary">
                              Estado: {item.estado || 'PENDIENTE'}
                            </Typography>
                            <br />
                            Documento: {item.documento?.titulo || item.documento?.id || 'N/A'}
                            <br />
                            Token: {item.tokenFirma || 'N/A'}
                          </>
                        }
                      />
                    </ListItem>
                    <Divider />
                  </Box>
                ))}
              </List>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Container>
  )
}

export default SignaturesPage
