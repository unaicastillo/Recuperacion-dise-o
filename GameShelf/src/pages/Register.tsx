// Register.tsx
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'

export const Register = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [form, setForm] = useState({
    email: '',
    password: '',
    username: '',
    pronouns: '',
    bio: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const { data, error } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: { data: { username: form.username } }
    })

    if (error) {
      if (error.message.includes('already registered')) {
        setError('Este email ya está registrado. ¿Quieres iniciar sesión?')
      } else {
        setError(error.message)
      }
      setLoading(false)
      return
    }

    if (data.user) {
      await supabase.from('profiles').update({
        pronouns: form.pronouns,
        bio: form.bio,
      }).eq('id', data.user.id)
    }

    setSuccess(true)
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-app flex items-center justify-center p-4">
      <div className="w-full max-w-sm">

        <div className="text-center mb-8">
          <h1 className="text-2xl font-medium mb-1" style={{ color: 'var(--purple-text)' }}>
            GameShelf
          </h1>
          <p className="text-muted text-sm">Crea tu cuenta</p>
        </div>

        <Card className="bg-card border-app">
          <CardHeader>
            <CardTitle className="text-app text-lg">Registro</CardTitle>
            <CardDescription className="text-muted">Rellena tus datos para empezar</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleRegister} className="flex flex-col gap-4">

              {error && (
                <div className="bg-red-950 border border-red-800 text-red-400 text-sm rounded-lg px-4 py-2">
                  {error}
                </div>
              )}
              {success && (
                <div className="bg-green-950 border border-green-800 text-green-400 text-sm rounded-lg px-4 py-2 text-center">
                  📧 Email de confirmación enviado a <span className="font-medium">{form.email}</span>. Revisa tu bandeja de entrada.
                </div>
              )}

              <div className="flex flex-col gap-1.5">
                <Label className="text-muted">Nombre de usuario</Label>
                <Input
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  placeholder="gamer123"
                  required
                  className="input-app"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label className="text-muted">Email</Label>
                <Input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="tu@email.com"
                  required
                  className="input-app"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label className="text-muted">Contraseña</Label>
                <Input
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                  className="input-app"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label className="text-muted">Pronombres</Label>
                <Select onValueChange={(v: string | null) => v && setForm({ ...form, pronouns: v })}>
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
                <Label className="text-muted">
                  Bio <span className="text-faint">(opcional)</span>
                </Label>
                <Textarea
                  name="bio"
                  value={form.bio}
                  onChange={handleChange}
                  placeholder="Cuéntanos algo sobre ti..."
                  rows={3}
                  className="input-app resize-none"
                />
              </div>

              <Button type="submit" disabled={loading} className="btn-purple w-full">
                {loading ? 'Creando cuenta...' : 'Crear cuenta'}
              </Button>

              <p className="text-center text-xs text-muted">
                ¿Ya tienes cuenta?{' '}
                <Link to="/login" style={{ color: 'var(--purple-text)' }}>
                  Inicia sesión
                </Link>
              </p>

            </form>
          </CardContent>
        </Card>

      </div>
    </div>
  )
}