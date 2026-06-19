import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useFormik } from 'formik'
import * as yup from 'yup'
import { Box, Button, Container, Paper, TextField, Typography, Alert } from '@mui/material'
import { authService } from '../services/authService.js'
import '../styles/auth.css'

const schema = yup.object({
  nombre: yup.string().required('El nombre es obligatorio'),
  apellido: yup.string().required('El apellido es obligatorio'),
  email: yup.string().email('Email inválido').required('El correo es obligatorio'),
  password: yup.string().required('La contraseña es obligatoria'),
  passwordConfirm: yup.string().oneOf([yup.ref('password')], 'Las contraseñas no coinciden').required('Confirma tu contraseña'),
  departamento: yup.string().required('El departamento es obligatorio'),
  cargo: yup.string().required('El cargo es obligatorio'),
})

const RegisterPage = () => {
  const navigate = useNavigate()
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

  const formik = useFormik({
    initialValues: { nombre: '', apellido: '', email: '', password: '', passwordConfirm: '', departamento: '', cargo: '' },
    validationSchema: schema,
    onSubmit: async (values) => {
      setError(null)
      try {
        await authService.register(values)
        setSuccess('Registro exitoso, ahora puedes iniciar sesión')
        setTimeout(() => navigate('/login'), 2000)
      } catch (err) {
        setError(err?.response?.data?.mensaje || 'No se pudo registrar el usuario')
      }
    },
  })

  return (
    <Container maxWidth={false} className="auth-container">
      <Paper elevation={4} className="auth-card">
        <Typography className="auth-title">Registro de usuario</Typography>
        <Typography className="auth-subtitle">
          Completa tus datos para crear una cuenta en GestDoc UFPS.
        </Typography>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
        <Box component="form" noValidate onSubmit={formik.handleSubmit}>
          {['nombre','apellido','email','password','passwordConfirm','departamento','cargo'].map((field) => (
            <TextField key={field} label={field.charAt(0).toUpperCase() + field.slice(1)} name={field}
              type={field.includes('password') ? 'password' : 'text'} fullWidth margin="normal"
              value={formik.values[field]} onChange={formik.handleChange} onBlur={formik.handleBlur}
              error={formik.touched[field] && Boolean(formik.errors[field])}
              helperText={formik.touched[field] && formik.errors[field]}
            />
          ))}
          <Button type="submit" className="auth-button" fullWidth size="large">
            Registrarse
          </Button>
          <div className="auth-link" onClick={() => navigate('/login')}>
            ¿Ya tienes cuenta? Inicia sesión
          </div>
        </Box>
      </Paper>
    </Container>
  )
}

export default RegisterPage
