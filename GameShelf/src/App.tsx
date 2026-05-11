import { useEffect } from 'react'
import { supabase } from './supabase/client'

export const App = () => {
  useEffect(() => {
    const testConnection = async () => {
      const { data, error } = await supabase.from('profiles').select('*')
      if (error) {
        console.error('Error conectando con Supabase:', error.message)
      } else {
        console.log('Conexión exitosa:', data)
      }
    }
    testConnection()
  }, [])

  return (
    <div className="bg-blue-500 text-white p-4 text-2xl">
      GameShelf funciona 🎮
    </div>
  )
}