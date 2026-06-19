import { Routes, Route, Navigate } from 'react-router-dom'
import AppShell from './components/AppShell.jsx'
import ProtectedRoute from './routes/ProtectedRoute.jsx'
import LoginPage from './pages/LoginPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import DocumentDetailPage from './pages/DocumentDetailPage.jsx'
import DocumentsPage from './pages/DocumentsPage.jsx'
import DocumentFormPage from './pages/DocumentFormPage.jsx'
import DocumentHistoryPage from './pages/DocumentHistoryPage.jsx'
import FlowsPage from './pages/FlowsPage.jsx'
import VerificationPage from './pages/VerificationPage.jsx'
import SignaturesPage from './pages/SignaturesPage.jsx'
import ChatPage from './pages/ChatPage.jsx'
import { useAuth } from './contexts/AuthContext.jsx'
import RegisterPage from './pages/RegisterPage.jsx'

function App() {
  const { user } = useAuth()

  return (
    <Routes>
      <Route path="/registro" element={<RegisterPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<AppShell />}>
          <Route index element={<Navigate to="/documentos" replace />} />
          <Route path="/perfil" element={<ProfilePage />} />
          <Route path="/documentos" element={<DocumentsPage />} />
          <Route path="/documentos/:id" element={<DocumentDetailPage />} />
          <Route path="/documentos/nuevo" element={<DocumentFormPage />} />
          <Route path="/documentos/:id/editar" element={<DocumentFormPage />} />
          <Route path="/documentos/:id/historial" element={<DocumentHistoryPage />} />
          <Route path="/flujos" element={<FlowsPage />} />
          <Route path="/verificacion" element={<VerificationPage />} />
          <Route path="/firmas" element={<SignaturesPage />} />
          <Route path="/asistente" element={<ChatPage />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to={user ? '/documentos' : '/login'} replace />} />
    </Routes>
  )
}

export default App
