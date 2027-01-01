import { useEffect } from 'react'
import { profile } from '../content'

/** Sets the browser tab title. Without a page name it is the home title. */
export function useTitle(page?: string) {
  useEffect(() => {
    document.title = page
      ? `${page} · ${profile.name}`
      : `${profile.name} · ${profile.role}`
  }, [page])
}
