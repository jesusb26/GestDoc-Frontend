import { Box, CircularProgress, Typography } from '@mui/material'

const LoadingIndicator = ({ message = 'Cargando...' }) => (
  <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" height="65vh" gap={2}>
    <CircularProgress />
    <Typography variant="body1" color="text.secondary">
      {message}
    </Typography>
  </Box>
)

export default LoadingIndicator
