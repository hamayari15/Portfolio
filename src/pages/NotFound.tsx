import { Link } from 'react-router-dom'
import { useTitle } from '../lib/useTitle'

export function NotFound() {
  useTitle('Page not found')
  return (
    <section className="mx-auto flex min-h-[80vh] max-w-2xl flex-col items-center justify-center px-6 text-center">
      <h1 className="text-4xl font-semibold text-ink">Page not found</h1>
      <p className="mt-3 text-muted">This page does not exist, or it has moved.</p>
      <Link to="/" className="btn btn-primary mt-7">
        Back to home
      </Link>
    </section>
  )
}
