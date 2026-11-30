import { Menu, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { setMobileMenuOpen, toggleMobileMenu } from '@/app/uiSlice'
import { BrandLogo } from '@/components/common/BrandLogo'
import { ThemeToggle } from '@/components/common/ThemeToggle'
import { Button } from '@/components/ui/button'
import { useScrollToSection } from '@/hooks/useScrollToSection'

const NAV_LINKS = [
  { label: 'Home', sectionId: 'home' },
  { label: 'Features', sectionId: 'features' },
  { label: 'How It Works', sectionId: 'how-it-works' },
]

export function Navbar() {
  const dispatch = useAppDispatch()
  const mobileMenuOpen = useAppSelector((state) => state.ui.mobileMenuOpen)
  const scrollToSection = useScrollToSection()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 backdrop-blur-md transition-colors duration-250">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <BrandLogo />

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <button
              key={item.sectionId}
              type="button"
              onClick={() => scrollToSection(item.sectionId)}
              className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-cyan)] cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <Button variant="ghost" asChild>
            <Link to="/login">Login</Link>
          </Button>
          <Button
            asChild
            className="rounded-full bg-[var(--accent-blue)] text-white hover:brightness-110 dark:bg-[#00B8E8] dark:text-[#0B102B] dark:font-semibold"
          >
            <Link to="/login?mode=get-started">Get Started</Link>
          </Button>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => dispatch(toggleMobileMenu())}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] cursor-pointer"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Tablet Nav Strip (md only) */}
      <div className="hidden border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 px-6 py-2 md:flex lg:hidden">
        <nav
          aria-label="Tablet navigation"
          className="mx-auto flex w-full max-w-6xl items-center justify-center gap-8"
        >
          {NAV_LINKS.map((item) => (
            <button
              key={item.sectionId}
              type="button"
              onClick={() => scrollToSection(item.sectionId)}
              className="text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-cyan)] cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 pb-5 pt-3 md:hidden">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col space-y-1"
          >
            {NAV_LINKS.map((item) => (
              <button
                key={item.sectionId}
                type="button"
                onClick={() => scrollToSection(item.sectionId)}
                className="rounded-lg px-3 py-2 text-left text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2 border-t border-[var(--border-subtle)] pt-4">
            <Button
              variant="outline"
              asChild
              className="w-full"
              onClick={() => dispatch(setMobileMenuOpen(false))}
            >
              <Link to="/login">Login</Link>
            </Button>
            <Button
              asChild
              className="w-full rounded-full bg-[var(--accent-blue)] text-white dark:bg-[#00B8E8] dark:text-[#0B102B] dark:font-semibold"
              onClick={() => dispatch(setMobileMenuOpen(false))}
            >
              <Link to="/login?mode=get-started">Get Started</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
