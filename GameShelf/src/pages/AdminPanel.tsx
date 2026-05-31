import { useState, useEffect } from 'react'
import { supabase } from '../supabase/client'
import type { Profile } from '../types'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'

export const AdminPanel = () => {
  const [users, setUsers] = useState<Profile[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  const fetchUsers = async () => {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false })

    setUsers(data || [])
    setLoading(false)
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const filteredUsers = users.filter(u =>
    u.username?.toLowerCase().includes(search.toLowerCase())
  )

  const roleColors: Record<string, string> = {
    admin: 'bg-purple-950 text-purple-400',
    client: 'bg-blue-950 text-blue-400',
  }

  return (
    <div className="min-h-screen bg-app text-app flex flex-col">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 py-6 w-full flex-1">

        <h1 className="text-xl font-medium text-app mb-6">Panel de administrador</h1>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          <div className="card-app p-4">
            <p className="text-xs text-muted mb-1">Usuarios totales</p>
            <p className="text-2xl font-medium" style={{ color: 'var(--purple-text)' }}>
              {users.length}
            </p>
          </div>
          <div className="card-app p-4">
            <p className="text-xs text-muted mb-1">Clientes</p>
            <p className="text-2xl font-medium" style={{ color: 'var(--purple-text)' }}>
              {users.filter(u => u.role === 'client').length}
            </p>
          </div>
          <div className="card-app p-4">
            <p className="text-xs text-muted mb-1">Admins</p>
            <p className="text-2xl font-medium" style={{ color: 'var(--purple-text)' }}>
              {users.filter(u => u.role === 'admin').length}
            </p>
          </div>
        </div>

        {/* Buscador */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Buscar usuario..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="input-app w-full sm:w-64"
          />
        </div>

        {/* Tabla */}
        {loading ? (
          <p className="text-muted text-sm">Cargando...</p>
        ) : (
          <div className="card-app overflow-hidden overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-app">
                  <th className="text-left text-xs text-muted font-normal px-4 py-3">Usuario</th>
                  <th className="text-left text-xs text-muted font-normal px-4 py-3">Pronombres</th>
                  <th className="text-left text-xs text-muted font-normal px-4 py-3">Rol</th>
                  <th className="text-left text-xs text-muted font-normal px-4 py-3">Registro</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map(user => (
                  <tr key={user.id} className="border-b border-app hover:bg-app transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center shrink-0"
                          style={{ background: 'var(--purple-bg)', border: '1px solid var(--purple-border)' }}
                        >
                          {user.avatar_url ? (
                            <img src={user.avatar_url} alt={user.username} className="w-full h-full object-cover" />
                          ) : (
                            <span className="text-xs" style={{ color: 'var(--purple-text)' }}>
                              {user.username?.charAt(0).toUpperCase()}
                            </span>
                          )}
                        </div>
                        <div>
                          <p className="text-sm text-app">{user.username}</p>
                          {user.bio && <p className="text-xs text-muted truncate max-w-xs">{user.bio}</p>}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-muted">
                      {user.pronouns || '—'}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-1 rounded-full ${roleColors[user.role]}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-muted">
                      {new Date(user.created_at).toLocaleDateString('es-ES')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}