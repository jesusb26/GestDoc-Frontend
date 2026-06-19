import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useFormik } from 'formik'
import * as yup from 'yup'
import { Box, Button, Container, Paper, TextField, Typography, Alert } from '@mui/material'
import { useAuth } from '../contexts/AuthContext.jsx'
import '../styles/auth.css'

const schema = yup.object({
  email: yup.string().email('Email inválido').required('El correo es obligatorio'),
  password: yup.string().required('La contraseña es obligatoria'),
})

const LoginPage = () => {
  const navigate = useNavigate()
  const { login, authError } = useAuth()
  const [submitting, setSubmitting] = useState(false)

  const formik = useFormik({
    initialValues: { email: '', password: '' },
    validationSchema: schema,
    onSubmit: async (values) => {
      setSubmitting(true)
      const result = await login(values)
      setSubmitting(false)
      if (!result?.error) navigate('/documentos')
    },
  })

  return (
    <Container maxWidth={false} className="auth-container">
      <Paper elevation={4} className="auth-card">
        <Typography className="auth-title">Iniciar sesión</Typography>
        <Typography className="auth-subtitle">
          Accede al sistema de gestión documental con tu cuenta.
        </Typography>
        {authError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {authError === 'Bad credentials' ? 'Credenciales incorrectas' : authError}
          </Alert>
        )}
        <Box component="form" noValidate onSubmit={formik.handleSubmit}>
          <TextField label="Correo electrónico" name="email" type="email" fullWidth margin="normal"
            value={formik.values.email} onChange={formik.handleChange} onBlur={formik.handleBlur}
            error={formik.touched.email && Boolean(formik.errors.email)}
            helperText={formik.touched.email && formik.errors.email}
          />
          <TextField label="Contraseña" name="password" type="password" fullWidth margin="normal"
            value={formik.values.password} onChange={formik.handleChange} onBlur={formik.handleBlur}
            error={formik.touched.password && Boolean(formik.errors.password)}
            helperText={formik.touched.password && formik.errors.password}
          />
          <Button type="submit" className="auth-button" fullWidth size="large" disabled={submitting}>
            {submitting ? 'Validando...' : 'Entrar'}
          </Button>
          <div className="auth-link" onClick={() => navigate('/registro')}>
            ¿No tienes cuenta? Regístrate aquí
          </div>
        </Box>
      </Paper>
    </Container>
  )
}

export default LoginPage
