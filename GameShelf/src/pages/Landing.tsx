import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/Authcontext'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'

export const Landing = () => {
  const navigate = useNavigate()
  const { session } = useAuth()

  const goToExplore = () => {
    if (session) navigate('/games')
    else navigate('/login')
  }

  const goToAdd = () => {
    if (session) navigate('/dashboard')
    else navigate('/login')
  }

  return (
    <div className="min-h-screen bg-app text-app flex flex-col">
      <Navbar />

      {/* Hero */}
      <div className="max-w-4xl mx-auto px-4 py-16 text-center sm:px-6 sm:py-24">
        <div
          className="inline-block text-xs rounded-full px-4 py-1.5 mb-6"
          style={{
            background: 'var(--purple-bg)',
            border: '1px solid var(--purple-border)',
            color: 'var(--purple-text)'
          }}
        >
          Tu biblioteca personal de videojuegos
        </div>
        <h1 className="text-4xl sm:text-5xl font-medium text-app mb-6 leading-tight">
          Organiza tu colección de<br />
          <span style={{ color: 'var(--purple-text)' }}>videojuegos</span>
        </h1>
        <p className="text-muted text-base sm:text-lg mb-10 max-w-xl mx-auto">
          Guarda, clasifica y puntúa todos tus juegos en un solo lugar.
          Nunca pierdas la pista de lo que juegas.
        </p>
        <div className="flex flex-col gap-3 items-center justify-center sm:flex-row sm:gap-4">
          <button
            onClick={goToExplore}
            className="btn-purple w-full sm:w-auto px-6 py-3"
          >
            Explorar
          </button>
          <button
            onClick={goToAdd}
            className="border border-app text-muted hover:text-app rounded-lg w-full sm:w-auto px-6 py-3 text-sm transition-colors"
          >
            Añadir juego
          </button>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-4xl mx-auto px-4 pb-24 w-full sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="card-app p-4 sm:p-6">
            <div className="text-3xl mb-4">🎮</div>
            <h3 className="text-sm font-medium text-app mb-2">Gestiona tu colección</h3>
            <p className="text-xs text-muted leading-relaxed">
              Añade, edita y organiza todos tus juegos con información detallada de cada uno.
            </p>
          </div>
          <div className="card-app p-4 sm:p-6">
            <div className="text-3xl mb-4">🔍</div>
            <h3 className="text-sm font-medium text-app mb-2">Filtra y busca</h3>
            <p className="text-xs text-muted leading-relaxed">
              Encuentra cualquier juego al instante filtrando por plataforma, género o estado.
            </p>
          </div>
          <div className="card-app p-4 sm:p-6">
            <div className="text-3xl mb-4">⭐</div>
            <h3 className="text-sm font-medium text-app mb-2">Puntúa tus juegos</h3>
            <p className="text-xs text-muted leading-relaxed">
              Dale una puntuación a cada juego y lleva un registro de tus favoritos de todos los tiempos.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}