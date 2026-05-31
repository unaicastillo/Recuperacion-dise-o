import { useState, useEffect } from 'react'
import { supabase } from '../supabase/client'
import type { Game } from '../types'

export const useGames = (userId: string) => {
  const [games, setGames] = useState<Game[]>([])
  const [loading, setLoading] = useState(true)

  const fetchGames = async () => {
    const { data } = await supabase
      .from('games')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    setGames(data || [])
    setLoading(false)
  }

  const addGame = async (game: Omit<Game, 'id' | 'user_id' | 'created_at'>) => {
    const { data } = await supabase
      .from('games')
      .insert({ ...game, user_id: userId })
      .select()
      .single()

    if (data) setGames(prev => [data, ...prev])
  }

  const updateGame = async (id: string, updates: Partial<Game>) => {
    const { data } = await supabase
      .from('games')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (data) setGames(prev => prev.map(g => g.id === id ? data : g))
  }

  const deleteGame = async (id: string) => {
    await supabase.from('games').delete().eq('id', id)
    setGames(prev => prev.filter(g => g.id !== id))
  }

  useEffect(() => {
    if (userId) fetchGames()
  }, [userId])

  return { games, loading, addGame, updateGame, deleteGame }
}