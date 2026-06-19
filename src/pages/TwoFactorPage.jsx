import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useFormik } from 'formik'
import * as yup from 'yup'
import { Box, Button, Container, Paper, TextField, Typography, Alert } from '@mui/material'
import { useAuth } from '../contexts/AuthContext.jsx'

const schema = yup.object({
  code: yup.string().required('El código es obligatorio').length(6, 'El código debe tener 6 dígitos'),
})

const TwoFactorPage = () => {
  const navigate = useNavigate()
  const { verifyTwoFactor, pending2fa, user, authError } = useAuth()
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!pending2fa) {
      navigate('/login')
    }
  }, [pending2fa, navigate])

  const formik = useFormik({
    initialValues: { code: '' },
    validationSchema: schema,
    onSubmit: async (values) => {
      setSubmitting(true)
      const success = await verifyTwoFactor(values.code)
      setSubmitting(false)
      if (success) {
        navigate('/documentos')
      }
    },
  })

  return (
    <Container maxWidth="sm" sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <Paper elevation={4} sx={{ p: 4, width: '100%' }}>
        <Typography variant="h4" mb={1}>
          Verificación en dos pasos
        </Typography>
        <Typography variant="body1" color="text.secondary" mb={3}>
          Ingresa el código enviado a tu correo para acceder a tu cuenta.
          <br />
          Usuario: {user?.email}
        </Typography>
        {authError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {authError}
          </Alert>
        )}
        <Box component="form" noValidate onSubmit={formik.handleSubmit}>
          <TextField
            label="Código 2FA"
            name="code"
            fullWidth
            margin="normal"
            value={formik.values.code}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.code && Boolean(formik.errors.code)}
            helperText={formik.touched.code && formik.errors.code}
          />
          <Button type="submit" variant="contained" fullWidth size="large" sx={{ mt: 3 }} disabled={submitting}>
            {submitting ? 'Verificando...' : 'Confirmar código'}
          </Button>
        </Box>
      </Paper>
    </Container>
  )
}

export default TwoFactorPage
