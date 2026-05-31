import { useState } from 'react'
import type { Game } from '../types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

type GameFormData = Omit<Game, 'id' | 'user_id' | 'created_at'>

interface GameFormProps {
  onSubmit: (game: GameFormData) => void
  onCancel: () => void
  initialData?: GameFormData
}

const defaultForm: GameFormData = {
  title: '',
  platform: '',
  genre: '',
  status: 'pendiente',
  score: null,
  cover_url: '',
}

export const GameForm = ({ onSubmit, onCancel, initialData }: GameFormProps) => {
  const [form, setForm] = useState<GameFormData>(initialData || defaultForm)
  const [errors, setErrors] = useState<Partial<Record<keyof GameFormData, string>>>({})

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const target = e.target as HTMLInputElement
    const name = target.name
    let value: any = target.value
    if (target.type === 'number') {
      value = value === '' ? null : Number(value)
    }
    setForm({ ...form, [name]: value })
  }

  const handleSelect = (name: string, value: string | null) => {
    if (value !== null) {
      setForm({ ...form, [name]: value })
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})
    const newErrors: Partial<Record<keyof GameFormData, string>> = {}
    if (!form.title || !form.title.toString().trim()) newErrors.title = 'Título obligatorio'
    if (!form.platform) newErrors.platform = 'Plataforma obligatoria'
    if (!form.genre) newErrors.genre = 'Género obligatorio'

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    // score may be 0 and is allowed
    onSubmit(form)
  }

  return (
    <Dialog open onOpenChange={onCancel}>
      <DialogContent className="bg-card border-app text-app max-w-md">
        <DialogHeader>
          <DialogTitle className="text-app">
            {initialData ? 'Editar juego' : 'Añadir juego'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-2">

          <div className="flex flex-col gap-1.5">
            <Label className="text-muted">Título</Label>
            <Input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Elden Ring"
              required
              className="input-app"
            />
            {errors.title && (
              <div className="text-sm text-red-400 mt-1">{errors.title}</div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <Label className="text-muted">Plataforma</Label>
              <Select
                value={form.platform}
                onValueChange={v => handleSelect('platform', v)}
              >
                <SelectTrigger className="input-app">
                  <SelectValue placeholder="Seleccionar" />
                </SelectTrigger>
                <SelectContent className="bg-card border-app text-app">
                  {['PC', 'PS5', 'PS4', 'Xbox', 'Nintendo Switch', 'Mobile'].map(p => (
                    <SelectItem key={p} value={p}>{p}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.platform && (
                <div className="text-sm text-red-400 mt-1">{errors.platform}</div>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <Label className="text-muted">Género</Label>
              <Select
                value={form.genre}
                onValueChange={v => handleSelect('genre', v)}
              >
                <SelectTrigger className="input-app">
                  <SelectValue placeholder="Seleccionar" />
                </SelectTrigger>
                <SelectContent className="bg-card border-app text-app">
                  {['RPG', 'Acción', 'Aventura', 'Estrategia', 'Deportes', 'Indie', 'Terror', 'Simulación'].map(g => (
                    <SelectItem key={g} value={g}>{g}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.genre && (
                <div className="text-sm text-red-400 mt-1">{errors.genre}</div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <Label className="text-muted">Estado</Label>
              <Select
                value={form.status}
                onValueChange={v => handleSelect('status', v)}
              >
                <SelectTrigger className="input-app">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-card border-app text-app">
                  <SelectItem value="pendiente">Pendiente</SelectItem>
                  <SelectItem value="jugando">Jugando</SelectItem>
                  <SelectItem value="completado">Completado</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-1.5">
              <Label className="text-muted">Puntuación</Label>
              <Input
                name="score"
                type="number"
                min="0"
                max="10"
                value={form.score ?? ''}
                onChange={handleChange}
                placeholder="1-10"
                className="input-app"
              />
            </div>
          </div>

          {/* Cover URL removed — cover images are read-only and provided externally */}

          <div className="flex gap-3 mt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              className="flex-1 border-app text-muted hover:bg-app"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              className="flex-1 btn-purple"
            >
              {initialData ? 'Guardar cambios' : 'Añadir juego'}
            </Button>
          </div>

        </form>
      </DialogContent>
    </Dialog>
  )
}