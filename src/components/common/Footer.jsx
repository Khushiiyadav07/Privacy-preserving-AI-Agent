import { Link } from 'react-router-dom'
import { BrandLogo } from '@/components/common/BrandLogo'
import { useScrollToSection } from '@/hooks/useScrollToSection'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const scrollToSection = useScrollToSection()

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] transition-colors duration-250">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-md">
            <BrandLogo compact />
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              Privacy-Preserving AI Browser Agent detects and redacts sensitive
              user data locally before AI reasoning and validates every browser
              action prior to execution.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-12 gap-y-6">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-primary)]">
                Navigation
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('home')}
                    className="hover:text-[var(--accent-cyan)] transition-colors cursor-pointer"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('features')}
                    className="hover:text-[var(--accent-cyan)] transition-colors cursor-pointer"
                  >
                    Features
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('how-it-works')}
                    className="hover:text-[var(--accent-cyan)] transition-colors cursor-pointer"
                  >
                    How It Works
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-primary)]">
                Access
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                <li>
                  <Link
                    to="/login"
                    className="hover:text-[var(--accent-cyan)] transition-colors"
                  >
                    Login
                  </Link>
                </li>
                <li>
                  <Link
                    to="/login?mode=get-started"
                    className="hover:text-[var(--accent-cyan)] transition-colors"
                  >
                    Get Started
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-secondary)] sm:flex-row sm:items-center">
          <p>&copy; {CURRENT_YEAR} Privacy-Preserving AI Browser Agent.</p>
          <p>Frontend preview — backend services pending integration.</p>
        </div>
      </div>
    </footer>
  )
}
