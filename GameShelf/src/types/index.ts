export type UserRole = 'admin' | 'client'

export interface Profile {
  id: string
  username: string
  avatar_url: string
  pronouns: string
  bio: string
  role: UserRole
  theme: 'dark' | 'light'
  created_at: string
}

export interface Game {
  id: string
  user_id: string
  title: string
  platform: string
  genre: string
  status: 'pendiente' | 'jugando' | 'completado'
  score: number | null
  cover_url: string
  created_at: string
}