import { supabase } from '../lib/supabase'

export function useSupabase() {
  const getBoards = async () => {
    try {
      // Get current user
      const { data: { user }, error: userError } = await supabase.auth.getUser()
      
      if (userError || !user) {
        throw new Error('Not authenticated')
      }

      // Fetch only boards created by the current user
      const { data, error } = await supabase
        .from('boards')
        .select('*')
        .eq('user_id', user.id)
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
      // Get current user
      const { data: { user }, error: userError } = await supabase.auth.getUser()
      
      if (userError || !user) {
        throw new Error('Not authenticated')
      }

      const { data, error } = await supabase
        .from('boards')
        .insert([
          {
            name,
            user_id: user.id,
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
