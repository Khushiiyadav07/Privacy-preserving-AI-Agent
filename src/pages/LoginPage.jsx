import { Footer } from '@/components/common/Footer'
import { Navbar } from '@/components/common/Navbar'
import { LoginPlaceholderCard } from '@/features/auth/LoginPlaceholderCard'

export function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-secondary)] text-[var(--text-primary)] transition-colors duration-250">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-14 sm:px-6">
        <LoginPlaceholderCard />
      </main>
      <Footer />
    </div>
  )
}
