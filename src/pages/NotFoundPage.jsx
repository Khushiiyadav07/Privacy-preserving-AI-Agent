import { Link } from 'react-router-dom'
import { Navbar } from '@/components/common/Navbar'
import { Button } from '@/components/ui/button'

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-250">
      <Navbar />
      <main className="flex flex-1 flex-col items-center justify-center px-4 text-center">
        <p className="font-mono text-sm font-semibold text-[var(--accent-cyan)]">
          404
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)]">
          Page not found
        </h1>
        <p className="mt-2 max-w-md text-sm text-[var(--text-secondary)]">
          The route you requested does not exist in this frontend preview.
        </p>
        <Button asChild className="mt-6">
          <Link to="/">Return Home</Link>
        </Button>
      </main>
    </div>
  )
}
