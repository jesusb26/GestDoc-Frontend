import { NavLink } from 'react-router-dom'
import { Box, Divider, List, ListItemButton, ListItemText, Typography } from '@mui/material'
import { useAuth } from '../contexts/AuthContext.jsx'

const pages = [
  { label: 'Documentos', path: '/documentos' },
  { label: 'Flujos', path: '/flujos' },
  { label: 'Verificación', path: '/verificacion' },
  { label: 'Firmas digitales', path: '/firmas' },
  { label: 'Asistente IA', path: '/asistente' },
  { label: 'Perfil', path: '/perfil' },
]

const Sidebar = () => {
  const { user } = useAuth()
  const role = user?.rol || 'RECEPCIONISTA'

  const filteredPages = pages.filter((page) => {
    if (page.path === '/verificacion' && role === 'RECEPCIONISTA') {
      return false
    }
    if (page.path === '/firmas' && !['VERIFICADOR', 'ADMINISTRADOR'].includes(role)) {
      return false
    }
    return true
  })

  return (
    <Box sx={{ width: 260, p: 2 }}>
      <Typography variant="h6" gutterBottom>
        GestDoc UFPS
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={2}>
        {user?.nombre ?? user?.email}
      </Typography>
      <Divider />
      <List>
        {filteredPages.map((page) => (
          <ListItemButton
            key={page.path}
            component={NavLink}
            to={page.path}
            sx={{ mb: 0.5, borderRadius: 1 }}
            style={({ isActive }) => ({
              backgroundColor: isActive ? '#f3f0ff' : 'transparent',
            })}
          >
            <ListItemText primary={page.label} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  )
}

export default Sidebar
