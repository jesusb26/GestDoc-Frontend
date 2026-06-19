import { useState } from 'react'
import { useFormik } from 'formik'
import * as yup from 'yup'
import { Box, Button, Card, CardContent, Container, Divider, TextField, Typography, Alert } from '@mui/material'
import { useAuth } from '../contexts/AuthContext.jsx'

const schema = yup.object({
  nombre: yup.string().required('El nombre es obligatorio'),
  email: yup.string().email('Email inválido').required('El correo es obligatorio'),
})

const ProfilePage = () => {
  const { user, updateProfile } = useAuth()
  const [success, setSuccess] = useState(null)
  const [error, setError] = useState(null)

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      nombre: user?.nombre || '',
      apellido: user?.apellido || '',
      email: user?.email || '',
      telefono: user?.telefono || '',
      departamento: user?.departamento || '',
      cargo: user?.cargo || '',
      hashFirma: user?.hashFirma || '',
    },
    validationSchema: schema,
    onSubmit: async (values) => {
      setError(null)
      try {
        await updateProfile(values)
        setSuccess('Perfil actualizado correctamente')
      } catch (err) {
        setError(err?.response?.data?.message || 'No se pudieron guardar los cambios')
      }
    },
  })

  return (
    <Container maxWidth="md" sx={{ py: 2 }}>
      <Typography variant="h4" gutterBottom>
        Perfil de usuario
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Administra tu información personal, firma digital y datos de auditoría.
      </Typography>
      <Card>
        <CardContent>
          <Box component="form" noValidate onSubmit={formik.handleSubmit}>
            {success && (
              <Alert severity="success" sx={{ mb: 2 }}>
                {success}
              </Alert>
            )}
            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}
            <TextField
              label="Nombre"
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
              label="Apellido"
              name="apellido"
              fullWidth
              margin="normal"
              value={formik.values.apellido}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            <TextField
              label="Correo"
              name="email"
              type="email"
              fullWidth
              margin="normal"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.email && Boolean(formik.errors.email)}
              helperText={formik.touched.email && formik.errors.email}
              InputProps={{ readOnly: true }}
            />
            <TextField
              label="Teléfono"
              name="telefono"
              fullWidth
              margin="normal"
              value={formik.values.telefono}
              onChange={formik.handleChange}
            />
            <TextField
              label="Departamento"
              name="departamento"
              fullWidth
              margin="normal"
              value={formik.values.departamento}
              onChange={formik.handleChange}
            />
            <TextField
              label="Cargo"
              name="cargo"
              fullWidth
              margin="normal"
              value={formik.values.cargo}
              onChange={formik.handleChange}
            />
            <TextField
              label="Hash de firma"
              name="hashFirma"
              fullWidth
              margin="normal"
              value={formik.values.hashFirma}
              InputProps={{ readOnly: true }}
              multiline
              minRows={2}
              helperText="Dato de solo lectura asociado a la firma digital"
            />
            <Divider sx={{ my: 3 }} />
            <Button type="submit" variant="contained" size="large">
              Guardar cambios
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Container>
  )
}

export default ProfilePage
