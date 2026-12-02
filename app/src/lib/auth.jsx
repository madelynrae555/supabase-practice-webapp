// Signing in and out.
//
// Supabase does the checking: it knows which emails have accounts, whether a
// password is right, and who is signed in. The rest of the app only uses the
// functions below and `useUser`, so the pages never talk to Supabase directly.

import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from './supabase.js'

// `undefined` means "still checking", `null` means "nobody is signed in",
// and a user object means "this person is signed in".
const UserContext = createContext(undefined)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(undefined)

  useEffect(() => {
    // Ask Supabase once, as soon as the page opens...
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null)
    })

    // ...and then listen, so signing in or out updates every page at once.
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => listener.subscription.unsubscribe()
  }, [])

  return <UserContext.Provider value={user}>{children}</UserContext.Provider>
}

export function useUser() {
  return useContext(UserContext)
}

export async function signUp(email, password) {
  const { data, error } = await supabase.auth.signUp({ email, password })
  if (error) throw error
  // `data.session` is empty when the project asks people to confirm their
  // email first. The page uses that to tell them to check their inbox.
  return data
}

export async function signIn(email, password) {
  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

// Supabase's messages are written for programmers. These say the same thing
// in words a visitor can act on.
export function authErrorMessage(error) {
  const message = error?.message ?? ''

  if (/invalid login credentials/i.test(message)) {
    return "That email and password don't match an account. Check them and try again."
  }
  if (/user already registered|already been registered/i.test(message)) {
    return 'There is already an account with this email. Try signing in instead.'
  }
  if (/password should be at least/i.test(message)) {
    return 'Please use a password with at least 6 characters.'
  }
  if (/email not confirmed/i.test(message)) {
    return 'This account still needs confirming. Check your email for the link, then sign in.'
  }
  if (/rate limit|too many requests/i.test(message)) {
    return 'Too many emails were sent just now. Wait a minute and try again.'
  }
  if (/invalid email|unable to validate email/i.test(message)) {
    return "That email address doesn't look right. Check it and try again."
  }
  if (/failed to fetch|network/i.test(message)) {
    return 'The app could not reach the database. Check your internet connection and try again.'
  }
  if (/row-level security|permission denied/i.test(message)) {
    return "The database didn't allow that. Try signing out and in again."
  }

  return 'Something went wrong. Please try again.'
}
