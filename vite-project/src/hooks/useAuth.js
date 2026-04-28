// hooks/useAuth.js
import { useState, useEffect } from 'react'
import  supabase  from '../utils/supabase'
import { useNavigate, useLocation } from 'react-router-dom'

export function useAuth() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    // Check initial session on load
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setLoading(false)

      // Auto-redirect logic
      if (session?.user && location.pathname === '/login') {
        navigate('/dashboard', { replace: true })
      } else if (!session?.user && location.pathname === '/dashboard') {
        navigate('/login', { replace: true })
      }
    })

    // Listen for real-time changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user ?? null)
        setLoading(false)

        if (event === 'SIGNED_IN' && location.pathname === '/login') {
          navigate('/dashboard', { replace: true })
        }
        if (event === 'SIGNED_OUT' && location.pathname.startsWith('/dashboard')) {
          navigate('/login', { replace: true })
        }
      }
    )

    return () => subscription.unsubscribe()
  }, [navigate, location.pathname])

  return { user, loading }
}
