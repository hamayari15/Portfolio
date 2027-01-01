import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'

/**
 * Returns to the previous page if we arrived from within the app, otherwise
 * falls back to the home route (handles opening a detail URL directly).
 */
export function useBack(): (e?: { preventDefault(): void }) => void {
  const navigate = useNavigate()
  return useCallback(
    (e) => {
      e?.preventDefault()
      if (window.history.length > 1) navigate(-1)
      else navigate('/')
    },
    [navigate],
  )
}
