import { AppBar, Box, Toolbar, Typography, Button } from '@mui/material'
import { useAuth } from '../contexts/AuthContext.jsx'

const Topbar = ({ drawerWidth }) => {
  const { user, logout } = useAuth()

  return (
    <AppBar
      position="fixed"
      elevation={1}
      color="inherit"
      sx={{
        width: { sm: `calc(100% - ${drawerWidth}px)` },
        ml: { sm: `${drawerWidth}px` },
        borderBottom: '1px solid rgba(0,0,0,0.08)',
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box>
          <Typography variant="h6" noWrap>
            GestDoc UFPS
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {user?.rol ? `Rol: ${user.rol}` : user?.role ? `Rol: ${user.role}` : 'Sesión activa'}
          </Typography>
        </Box>
        <Button color="secondary" variant="outlined" onClick={logout}>
          Cerrar sesión
        </Button>
      </Toolbar>
    </AppBar>
  )
}

export default Topbar
