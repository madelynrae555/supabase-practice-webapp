// Where the todos are kept.
//
// They live in the `todos` table of the Supabase project. Each row has a
// `user_id` that the database fills in by itself, so the app never has to say
// who is asking. The database's row level security rules then only ever hand
// back the rows that belong to the signed-in person.

import { supabase } from './supabase.js'

export async function listTodos() {
  const { data, error } = await supabase
    .from('todos')
    .select('*')
    .order('created_at', { ascending: true })
  if (error) throw error
  return data
}

export async function addTodo(title) {
  const { data, error } = await supabase.from('todos').insert({ title }).select().single()
  if (error) throw error
  return data
}

export async function updateTodo(id, changes) {
  const { error } = await supabase.from('todos').update(changes).eq('id', id)
  if (error) throw error
}

export async function deleteTodo(id) {
  const { error } = await supabase.from('todos').delete().eq('id', id)
  if (error) throw error
}
