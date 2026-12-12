import { createContext, useContext, useEffect, useMemo, useState } from "react"
import { supabase, hasSupabase } from "../lib/supabaseClient"

const AuthContext = createContext(null)

/** Sesión de Supabase + rol admin de app_metadata (nunca user_metadata). */
export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!hasSupabase) {
      setReady(true)
      return undefined
    }
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setReady(true)
    })
    const { data: subscription } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession)
    })
    return () => subscription.subscription.unsubscribe()
  }, [])

  const value = useMemo(() => {
    const user = session?.user || null
    const isAdmin = Boolean(user && user.app_metadata?.role === "admin")
    return {
      session,
      user,
      isAdmin,
      ready,
      signIn: (email, password) => {
        if (!hasSupabase) return Promise.reject(new Error("SUPABASE_OFF"))
        return supabase.auth.signInWithPassword({ email, password })
      },
      signOut: () => {
        if (!hasSupabase) return Promise.resolve()
        return supabase.auth.signOut()
      },
    }
  }, [session, ready])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth debe usarse dentro de AuthProvider")
  return ctx
}
