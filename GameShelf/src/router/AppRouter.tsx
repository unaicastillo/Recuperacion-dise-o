import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '../context/Authcontext'
import { GamesExplorer } from '../pages/GamesExplorer'
import { Landing } from '../pages/Landing'
import { Login } from '../pages/Login'
import { Register } from '../pages/Register'
import { Dashboard } from '../pages/Dashboard'
import { Settings } from '../pages/Settings'
import { AdminPanel } from '../pages/AdminPanel'

const ProtectedRoute = ({ children, requiredRole }: {
  children: React.ReactNode
  requiredRole?: 'admin' | 'client'
}) => {
  const { session, profile, loading } = useAuth()

  if (loading) return <div>Cargando...</div>
  if (!session) return <Navigate to="/login" />
  if (requiredRole && profile?.role !== requiredRole) return <Navigate to="/dashboard" />

  return <>{children}</>
}

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rutas públicas */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Rutas protegidas - cliente */}
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/settings" element={
          <ProtectedRoute>
            <Settings />
          </ProtectedRoute>
        } />
        <Route path="/games" element={
            <GamesExplorer />
          } />

        {/* Rutas protegidas - admin */}
        <Route path="/admin" element={
          <ProtectedRoute requiredRole="admin">
            <AdminPanel />
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  )
}