// Login.tsx
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

export const Login = () => {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      setError('Email o contraseña incorrectos')
      setLoading(false)
    } else {
      navigate('/dashboard')
    }
  }

  return (
    <div className="min-h-screen bg-app flex items-center justify-center p-4">
      <div className="w-full max-w-sm">

        <div className="text-center mb-8">
          <h1 className="text-2xl font-medium mb-1" style={{ color: 'var(--purple-text)' }}>
            GameShelf
          </h1>
          <p className="text-muted text-sm">Bienvenido de vuelta</p>
        </div>

        <Card className="bg-card border-app">
          <CardHeader>
            <CardTitle className="text-app text-lg">Iniciar sesión</CardTitle>
            <CardDescription className="text-muted">Introduce tus credenciales</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="flex flex-col gap-4">

              {error && (
                <div className="bg-red-950 border border-red-800 text-red-400 text-sm rounded-lg px-4 py-2">
                  {error}
                </div>
              )}

              <div className="flex flex-col gap-1.5">
                <Label className="text-muted">Email</Label>
                <Input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="tu@email.com"
                  required
                  className="input-app"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label className="text-muted">Contraseña</Label>
                <Input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="input-app"
                />
              </div>

              <Button type="submit" disabled={loading} className="btn-purple w-full">
                {loading ? 'Entrando...' : 'Iniciar sesión'}
              </Button>

              <p className="text-center text-xs text-muted">
                ¿No tienes cuenta?{' '}
                <Link to="/register" style={{ color: 'var(--purple-text)' }}>
                  Regístrate
                </Link>
              </p>

            </form>
          </CardContent>
        </Card>

      </div>
    </div>
  )
}