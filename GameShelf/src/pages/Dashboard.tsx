import { useState } from 'react'
import { useAuth } from '../context/Authcontext'
import { useGames } from '../hooks/useGames'
import { GameForm } from '../components/GameForm'
import type { Game } from '../types'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

type GameFormData = Omit<Game, 'id' | 'user_id' | 'created_at'>

const statusColors: Record<string, string> = {
  completado: 'bg-green-950 text-green-400 hover:bg-green-950',
  jugando: 'bg-yellow-950 text-yellow-400 hover:bg-yellow-950',
  pendiente: 'bg-indigo-950 text-indigo-400 hover:bg-indigo-950',
}

export const Dashboard = () => {
  const { profile } = useAuth()
  const { games, loading, addGame, updateGame, deleteGame } = useGames(profile?.id || '')

  const [showForm, setShowForm] = useState(false)
  const [editingGame, setEditingGame] = useState<Game | null>(null)
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const [filterPlatform, setFilterPlatform] = useState('')

  const handleAdd = async (data: GameFormData) => {
    await addGame(data)
    setShowForm(false)
  }

  const handleEdit = async (data: GameFormData) => {
    if (!editingGame) return
    await updateGame(editingGame.id, data)
    setEditingGame(null)
  }

  const handleDelete = async (id: string) => {
    if (confirm('¿Seguro que quieres eliminar este juego?')) {
      await deleteGame(id)
    }
  }

  const filteredGames = games.filter(game => {
    const matchSearch = game.title.toLowerCase().includes(search.toLowerCase())
    const matchStatus = filterStatus ? game.status === filterStatus : true
    const matchPlatform = filterPlatform ? game.platform === filterPlatform : true
    return matchSearch && matchStatus && matchPlatform
  })

  return (
    <div className="min-h-screen bg-app text-app flex flex-col">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-6 w-full flex-1">

        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-6">
          <h1 className="text-xl font-medium text-app">Mi colección</h1>
          <Button onClick={() => setShowForm(true)} className="btn-purple">
            + Añadir juego
          </Button>
        </div>

        {/* Filtros */}
        <div className="flex flex-wrap gap-3 mb-6">
          <Input
            type="text"
            placeholder="Buscar por nombre..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="input-app w-full sm:w-56"
          />
          <Select value={filterStatus} onValueChange={value => value !== null && setFilterStatus(value)}>
            <SelectTrigger className="input-app w-full sm:w-44">
              <SelectValue placeholder="Todos los estados" />
            </SelectTrigger>
            <SelectContent className="bg-card border-app text-app">
              <SelectItem value="">Todos los estados</SelectItem>
              <SelectItem value="pendiente">Pendiente</SelectItem>
              <SelectItem value="jugando">Jugando</SelectItem>
              <SelectItem value="completado">Completado</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterPlatform} onValueChange={value => value !== null && setFilterPlatform(value)}>
            <SelectTrigger className="input-app w-full sm:w-48">
              <SelectValue placeholder="Todas las plataformas" />
            </SelectTrigger>
            <SelectContent className="bg-card border-app text-app">
              <SelectItem value="">Todas las plataformas</SelectItem>
              {['PC', 'PS5', 'PS4', 'Xbox', 'Nintendo Switch', 'Mobile'].map(p => (
                <SelectItem key={p} value={p}>{p}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Grid de juegos */}
        {loading ? (
          <p className="text-muted text-sm">Cargando...</p>
        ) : filteredGames.length === 0 ? (
          <p className="text-muted text-sm">No hay juegos. ¡Añade el primero!</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredGames.map(game => (
              <Card key={game.id} className="bg-card border-app overflow-hidden p-0">
                <div className="h-36 bg-app flex items-center justify-center overflow-hidden">
                  {game.cover_url ? (
                    <img src={game.cover_url} alt={game.title} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-4xl">🎮</span>
                  )}
                </div>
                <CardContent className="p-3">
                  <p className="text-sm font-medium text-app truncate mb-1">{game.title}</p>
                  <p className="text-xs text-muted mb-2">{game.platform} · {game.genre}</p>
                  <div className="flex items-center justify-between">
                    <Badge className={`text-xs ${statusColors[game.status]}`}>
                      {game.status}
                    </Badge>
                    {game.score && (
                      <span className="text-xs" style={{ color: 'var(--purple-text)' }}>
                        {game.score}/10
                      </span>
                    )}
                  </div>
                  <div className="flex gap-2 mt-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setEditingGame(game)}
                      className="flex-1 text-xs border-app text-muted hover:text-app"
                    >
                      Editar
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(game.id)}
                      className="flex-1 text-xs text-red-400 hover:text-red-300 border-red-900"
                    >
                      Borrar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {showForm && (
        <GameForm onSubmit={handleAdd} onCancel={() => setShowForm(false)} />
      )}

      {editingGame && (
        <GameForm
          initialData={editingGame}
          onSubmit={handleEdit}
          onCancel={() => setEditingGame(null)}
        />
      )}

      <Footer />
    </div>
  )
}