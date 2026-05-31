import { useState, useEffect } from 'react'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'
import { supabase } from '../supabase/client'
import type { Game } from '../types'

interface GameWithStats extends Game {
  avgScore: number
  totalVotes: number
}

export const GamesExplorer = () => {
  const [games, setGames] = useState<GameWithStats[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filterGenre, setFilterGenre] = useState('')
  const [filterPlatform, setFilterPlatform] = useState('')

  useEffect(() => {
    fetchGames()
  }, [])

  const fetchGames = async () => {
    const { data } = await supabase
      .from('games')
      .select('*')
      .not('score', 'is', null)

    if (!data) return

    const grouped: Record<string, GameWithStats> = {}

    data.forEach(game => {
      const key = game.title.toLowerCase()
      if (!grouped[key]) {
        grouped[key] = { ...game, avgScore: game.score, totalVotes: 1 }
      } else {
        grouped[key].totalVotes += 1
        grouped[key].avgScore += game.score
      }
    })

    const result = Object.values(grouped).map(g => ({
      ...g,
      avgScore: Math.round((g.avgScore / g.totalVotes) * 10) / 10
    }))

    result.sort((a, b) => b.avgScore - a.avgScore)

    setGames(result)
    setLoading(false)
  }

  const filtered = games.filter(game => {
    const matchSearch = game.title.toLowerCase().includes(search.toLowerCase())
    const matchGenre = filterGenre ? game.genre === filterGenre : true
    const matchPlatform = filterPlatform ? game.platform === filterPlatform : true
    return matchSearch && matchGenre && matchPlatform
  })

  return (
    <div className="min-h-screen bg-app text-app flex flex-col">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-6 w-full flex-1">

        <div className="mb-8">
          <h1 className="text-2xl font-medium text-app mb-2">Explorar juegos</h1>
          <p className="text-sm text-muted">
            Juegos añadidos por la comunidad, ordenados por puntuación media
          </p>
        </div>

        {/* Filtros */}
        <div className="flex flex-wrap gap-3 mb-6">
          <input
            type="text"
            placeholder="Buscar juego..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="input-app w-full sm:w-56"
          />
          <select
            value={filterGenre}
            onChange={e => setFilterGenre(e.target.value)}
            className="input-app w-full sm:w-auto"
          >
            <option value="">Todos los géneros</option>
            <option value="RPG">RPG</option>
            <option value="Acción">Acción</option>
            <option value="Aventura">Aventura</option>
            <option value="Estrategia">Estrategia</option>
            <option value="Deportes">Deportes</option>
            <option value="Indie">Indie</option>
            <option value="Terror">Terror</option>
            <option value="Simulación">Simulación</option>
          </select>
          <select
            value={filterPlatform}
            onChange={e => setFilterPlatform(e.target.value)}
            className="input-app w-full sm:w-auto"
          >
            <option value="">Todas las plataformas</option>
            <option value="PC">PC</option>
            <option value="PS5">PS5</option>
            <option value="PS4">PS4</option>
            <option value="Xbox">Xbox</option>
            <option value="Nintendo Switch">Nintendo Switch</option>
            <option value="Mobile">Mobile</option>
          </select>
        </div>

        {/* Lista de juegos */}
        {loading ? (
          <p className="text-muted text-sm">Cargando...</p>
        ) : filtered.length === 0 ? (
          <p className="text-muted text-sm">No hay juegos todavía.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {filtered.map((game, index) => (
              <div key={game.id} className="card-app p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">

                {/* Posición */}
                <span className="text-2xl font-medium text-faint w-8 text-center shrink-0">
                  {index + 1}
                </span>

                {/* Portada */}
                <div className="w-14 h-14 rounded-lg bg-app flex items-center justify-center overflow-hidden shrink-0">
                  {game.cover_url ? (
                    <img src={game.cover_url} alt={game.title} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-2xl">🎮</span>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-app truncate">{game.title}</p>
                  <p className="text-xs text-muted">{game.platform} · {game.genre}</p>
                </div>

                {/* Stats */}
                <div className="text-right shrink-0">
                  <p className="text-lg font-medium" style={{ color: 'var(--purple-text)' }}>
                    {game.avgScore}/10
                  </p>
                  <p className="text-xs text-faint">
                    {game.totalVotes} {game.totalVotes === 1 ? 'voto' : 'votos'}
                  </p>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}