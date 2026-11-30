import { useEffect, useState } from 'react'
import { SectionHeader } from '@/components/common/SectionHeader'
import { WORKFLOW_STEPS } from '@/features/landing/landingData'
import { cn } from '@/utils/cn'

export function HowItWorksSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) {
      return undefined
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReducedMotion) {
      return undefined
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % WORKFLOW_STEPS.length)
    }, 3800)

    return () => window.clearInterval(intervalId)
  }, [isPaused])

  const activeStep = WORKFLOW_STEPS[activeIndex]
  const progressPercent = ((activeIndex + 1) / WORKFLOW_STEPS.length) * 100

  return (
    <section
      id="how-it-works"
      className="bg-[var(--bg-primary)] py-20 transition-colors duration-250 sm:py-24"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Execution Pipeline"
          title="How It Works"
          description="Every task moves sequentially through six connected verification stages—protecting sensitive data before reasoning and confirming each browser action."
        />

        {/* Connected Process Track */}
        <div className="mt-14">
          <div className="relative">
            {/* Desktop Connecting Track Line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 right-0 top-5 hidden h-0.5 bg-[var(--border-subtle)] lg:block"
            >
              <div
                className="h-full bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-blue)] transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <ol className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
              {WORKFLOW_STEPS.map((step, index) => {
                const isActive = index === activeIndex
                const isCompleted = index < activeIndex

                return (
                  <li key={step.id} className="relative">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveIndex(index)
                        setIsPaused(true)
                      }}
                      aria-current={isActive ? 'step' : undefined}
                      className={cn(
                        'group flex w-full flex-col items-start rounded-xl border p-4 text-left transition-all duration-200 lg:border-0 lg:bg-transparent lg:p-0 cursor-pointer',
                        isActive
                          ? 'border-[var(--accent-cyan)] bg-[var(--bg-surface)] lg:bg-transparent'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 hover:border-[var(--accent-cyan)]/50 lg:bg-transparent',
                      )}
                    >
                      <span
                        className={cn(
                          'relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border font-mono text-xs font-semibold transition-all duration-250',
                          isActive
                            ? 'border-[var(--accent-cyan)] bg-[var(--accent-cyan)] text-[#0B102B] shadow-sm'
                            : isCompleted
                              ? 'border-[var(--accent-blue)] bg-[var(--bg-surface)] text-[var(--accent-blue)] dark:text-[var(--accent-cyan)]'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] group-hover:border-[var(--accent-cyan)]/60',
                        )}
                      >
                        {step.stepNumber}
                      </span>

                      <span
                        className={cn(
                          'mt-3.5 text-sm font-semibold transition-colors',
                          isActive
                            ? 'text-[var(--text-primary)]'
                            : 'text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]',
                        )}
                      >
                        {step.title}
                      </span>

                      <span className="mt-1 text-xs leading-snug text-[var(--text-secondary)]">
                        {step.summary}
                      </span>

                      {/* Bottom Progress Indicator Bar */}
                      <span
                        aria-hidden="true"
                        className={cn(
                          'mt-3 hidden h-0.5 w-full rounded-full transition-all duration-300 lg:block',
                          isActive
                            ? 'bg-[var(--accent-cyan)]'
                            : 'bg-transparent group-hover:bg-[var(--border-subtle)]',
                        )}
                      />
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>

          {/* Active Stage Detail Panel */}
          <div className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:p-8 transition-colors duration-250">
            <div className="grid gap-6 md:grid-cols-12 md:items-center">
              <div className="md:col-span-4 md:border-r md:border-[var(--border-subtle)] md:pr-6">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-cyan)]">
                  Stage {activeStep.stepNumber} of 06
                </p>
                <h3 className="mt-1.5 text-2xl font-bold text-[var(--text-primary)]">
                  {activeStep.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--accent-blue)] dark:text-[var(--accent-cyan)]">
                  {activeStep.summary}
                </p>
              </div>

              <div className="md:col-span-8 md:pl-2">
                <p className="text-sm leading-relaxed text-[var(--text-primary)] sm:text-base">
                  {activeStep.detail}
                </p>
                <p className="mt-3 font-mono text-xs text-[var(--text-secondary)]">
                  Security boundary: {activeStep.boundaryNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
