import { Outlet } from 'react-router-dom'
import { Box, CssBaseline, Toolbar } from '@mui/material'
import Sidebar from './Sidebar.jsx'
import Topbar from './Topbar.jsx'

const drawerWidth = 280

const AppShell = () => {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <CssBaseline />
      <Topbar drawerWidth={drawerWidth} />
      <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }} aria-label="navigation">
        <Box
          sx={{
            width: drawerWidth,
            position: 'fixed',
            top: 0,
            bottom: 0,
            left: 0,
            borderRight: '1px solid rgba(0,0,0,0.08)',
            bgcolor: 'background.paper',
          }}
        >
          <Toolbar />
          <Sidebar />
        </Box>
      </Box>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          p: 3,
          bgcolor: '#f6f7fb',
        }}
      >
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  )
}

export default AppShell
