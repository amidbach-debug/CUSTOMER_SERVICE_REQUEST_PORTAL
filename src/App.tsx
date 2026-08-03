import { Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { ProtectedRoute } from './routes/ProtectedRoute'
import { AppRoutes } from './routes/AppRoutes'
import { RequestsProvider } from './contexts/RequestsContext'
import { MainLayout } from './components/layout/MainLayout'
import { CreateRequestPage } from './pages/CreateRequestPage'
import { RequestDetailsPage } from './pages/RequestDetailsPage'
import './index.css'

function App() {
  return (
    <AuthProvider>
      <RequestsProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<AppRoutes.Login />} />
          <Route path="/register" element={<AppRoutes.Register />} />
          
          <Route
            path="/requests"
            element={
              <ProtectedRoute>
                <MainLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AppRoutes.Requests />} />
            <Route path="new" element={<CreateRequestPage />} />
            <Route path=":id" element={<RequestDetailsPage />} />
          </Route>
          
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </RequestsProvider>
    </AuthProvider>
  )
}

export default App
