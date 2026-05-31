import { useState } from 'react'
import { useAuth } from '../context/Authcontext'
import { supabase } from '../supabase/client'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export const Settings = () => {
  const { profile, updateTheme } = useAuth()

  const [form, setForm] = useState({
    username: profile?.username || '',
    pronouns: profile?.pronouns || '',
    bio: profile?.bio || '',
  })

  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess(false)

    const { error } = await supabase
      .from('profiles')
      .update(form)
      .eq('id', profile?.id)

    if (error) {
      setError('Error al guardar los cambios')
    } else {
      setSuccess(true)
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-app text-app flex flex-col">
      <Navbar />

      <div className="max-w-lg mx-auto px-4 py-6 w-full flex-1">

        <h1 className="text-xl font-medium text-app mb-6">Ajustes de perfil</h1>

        {/* Avatar preview */}
        <div className="flex flex-col items-start gap-4 mb-6 sm:flex-row sm:items-center">
          <div className="w-16 h-16 rounded-full overflow-hidden flex items-center justify-center"
            style={{ background: 'var(--purple-bg)', border: '1px solid var(--purple-border)' }}>
            {profile?.avatar_url ? (
              <img src={profile.avatar_url} alt="avatar" className="w-full h-full object-cover" />
            ) : (
              <span className="text-2xl">👤</span>
            )}
          </div>
          <div>
            <p className="text-sm font-medium text-app">{form.username}</p>
            <p className="text-xs text-muted">{profile?.role}</p>
          </div>
        </div>

        <Card className="bg-card border-app">
          <CardHeader>
            <CardTitle className="text-app text-base">Información personal</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">

              {error && (
                <div className="bg-red-950 border border-red-800 text-red-400 text-sm rounded-lg px-4 py-2">
                  {error}
                </div>
              )}

              {success && (
                <div className="bg-green-950 border border-green-800 text-green-400 text-sm rounded-lg px-4 py-2">
                  ¡Cambios guardados correctamente!
                </div>
              )}

              <div className="flex flex-col gap-1.5">
                <Label className="text-muted">Nombre de usuario</Label>
                <Input
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  className="input-app"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                {/* Avatar URL field removed — avatars are read-only */}
              </div>

              <div className="flex flex-col gap-1.5">
                <Label className="text-muted">Pronombres</Label>
                <Select
                  value={form.pronouns}
                  onValueChange={v => setForm({ ...form, pronouns: v ?? '' })}
                >
                  <SelectTrigger className="input-app">
                    <SelectValue placeholder="Prefiero no decirlo" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-app text-app">
                    <SelectItem value="none">Prefiero no decirlo</SelectItem>
                    <SelectItem value="él/him">él / him</SelectItem>
                    <SelectItem value="ella/her">ella / her</SelectItem>
                    <SelectItem value="elle/them">elle / them</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label className="text-muted">Bio</Label>
                <Textarea
                  name="bio"
                  value={form.bio}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Cuéntanos algo sobre ti..."
                  className="input-app resize-none"
                />
              </div>

              {/* Toggle tema */}
              <div className="flex items-center justify-between card-app px-4 py-3">
                <div>
                  <p className="text-sm text-app">Tema</p>
                  <p className="text-xs text-muted">Cambia entre modo oscuro y claro</p>
                </div>
                <button
                  type="button"
                  onClick={() => profile && updateTheme(profile.theme === 'dark' ? 'light' : 'dark')}
                  className={`w-12 h-6 rounded-full transition-colors relative ${
                    profile?.theme === 'light' ? 'bg-purple-600' : 'bg-zinc-700'
                  }`}
                >
                  <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-all ${
                    profile?.theme === 'light' ? 'left-6' : 'left-0.5'
                  }`} />
                </button>
              </div>

              <Button type="submit" disabled={loading} className="btn-purple w-full">
                {loading ? 'Guardando...' : 'Guardar cambios'}
              </Button>

            </form>
          </CardContent>
        </Card>

      </div>

      <Footer />
    </div>
  )
}