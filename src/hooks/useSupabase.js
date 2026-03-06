import { supabase } from '../lib/supabase'

export function useSupabase() {
  const getBoards = async () => {
    try {
      const { data, error } = await supabase
        .from('boards')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (error) throw error
      return data
    } catch (error) {
      console.error('Error fetching boards:', error)
      return []
    }
  }

  const getBoard = async (id) => {
    try {
      const { data, error } = await supabase
        .from('boards')
        .select('*')
        .eq('id', id)
        .single()
      
      if (error) throw error
      return data
    } catch (error) {
      console.error('Error fetching board:', error)
      return null
    }
  }

  const createBoard = async (name) => {
    try {
      const { data, error } = await supabase
        .from('boards')
        .insert([
          {
            name,
            images: [],
            created_at: new Date().toISOString(),
          },
        ])
        .select()
        .single()
      
      if (error) throw error
      return data
    } catch (error) {
      console.error('Error creating board:', error)
      throw error
    }
  }

  const updateBoard = async (id, updates) => {
    try {
      const { data, error } = await supabase
        .from('boards')
        .update(updates)
        .eq('id', id)
        .select()
        .single()
      
      if (error) throw error
      return data
    } catch (error) {
      console.error('Error updating board:', error)
      throw error
    }
  }

  const deleteBoard = async (id) => {
    try {
      const { error } = await supabase
        .from('boards')
        .delete()
        .eq('id', id)
      
      if (error) throw error
    } catch (error) {
      console.error('Error deleting board:', error)
      throw error
    }
  }

  return {
    getBoards,
    getBoard,
    createBoard,
    updateBoard,
    deleteBoard,
  }
}
