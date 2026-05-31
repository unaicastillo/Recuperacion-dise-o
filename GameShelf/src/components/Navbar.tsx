import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/Authcontext'
import { supabase } from '../supabase/client'

export const Navbar = () => {
  const { session, profile } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    navigate('/')
  }

  return (
    <nav className="bg-card border-b border-app px-4 py-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <Link to="/" className="text-app font-medium text-lg" style={{ color: 'var(--purple-text)' }}>
        GameShelf
      </Link>

      <div className="flex flex-wrap items-center justify-end gap-2">
        <Link
          to="/games"
          className="text-sm text-muted hover:text-app px-3 py-1.5 rounded-lg hover:bg-app transition-colors"
        >
          Explorar
        </Link>

        {session ? (
          <>
            <Link
              to="/dashboard"
              className="text-sm text-muted hover:text-app px-3 py-1.5 rounded-lg hover:bg-app transition-colors"
            >
              Mi colección
            </Link>

            {profile?.role === 'admin' && (
              <Link
                to="/admin"
                className="text-sm text-muted hover:text-app px-3 py-1.5 rounded-lg hover:bg-app transition-colors"
              >
                Admin
              </Link>
            )}

            <Link
              to="/settings"
              className="text-sm text-muted hover:text-app px-3 py-1.5 rounded-lg hover:bg-app transition-colors"
            >
              Ajustes
            </Link>

            <button
              onClick={handleLogout}
              className="text-sm text-faint hover:text-app border border-app rounded-lg px-3 py-1.5 transition-colors"
            >
              Salir
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => navigate('/login')}
              className="text-sm text-muted hover:text-app border border-app rounded-lg px-3 py-1.5 transition-colors"
            >
              Iniciar sesión
            </button>
            <button
              onClick={() => navigate('/register')}
              className="btn-purple px-3 py-1.5"
            >
              Registrarse
            </button>
          </>
        )}
      </div>
    </nav>
  )
}