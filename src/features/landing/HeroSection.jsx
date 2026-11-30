import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { ProtectedBrowserVisual } from '@/features/landing/ProtectedBrowserVisual'
import { useScrollToSection } from '@/hooks/useScrollToSection'

export function HeroSection() {
  const scrollToSection = useScrollToSection()

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[var(--bg-primary)] transition-colors duration-250"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[var(--accent-cyan)]" />
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-cyan)]">
                PRIVACY-FIRST AI AUTOMATION
              </p>
            </div>

            <h1 className="mt-4 text-4xl font-bold tracking-[-0.025em] leading-[1.12] text-[var(--text-primary)] sm:text-5xl">
              Automate Your Browser. Protect What Matters.
            </h1>

            <div className="mt-4 h-0.5 w-14 rounded-full bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-blue)]" />

            <p className="mt-5 max-w-xl text-base leading-[1.68] text-[var(--text-secondary)] sm:text-lg">
              Privacy-Preserving AI Browser Agent detects and redacts sensitive
              data locally before AI reasoning, then validates every proposed
              browser action prior to execution.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button
                size="lg"
                asChild
                className="rounded-full bg-[var(--accent-blue)] text-white hover:brightness-110 dark:bg-[#00B8E8] dark:text-[#0B102B] dark:font-semibold"
              >
                <Link to="/login?mode=get-started">Get Started</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                type="button"
                onClick={() => scrollToSection('features')}
              >
                Explore Features
              </Button>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-6">
            <ProtectedBrowserVisual />
          </div>
        </div>
      </div>
    </section>
  )
}
