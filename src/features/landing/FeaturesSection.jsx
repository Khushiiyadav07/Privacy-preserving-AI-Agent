import { SectionHeader } from '@/components/common/SectionHeader'
import { FEATURES_LIST } from '@/features/landing/landingData'

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 transition-colors duration-250 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Intro Column */}
          <div className="lg:col-span-4">
            <SectionHeader
              eyebrow="Core Capabilities"
              title="Built for Safe, Auditable Browser Automation"
              description="Six privacy and control layers designed to isolate sensitive user data from AI reasoning while enforcing transparent action boundaries."
            />
          </div>

          {/* Editorial Hairline Matrix */}
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              <div className="grid sm:grid-cols-2">
                {FEATURES_LIST.map((feature, index) => {
                  const Icon = feature.icon
                  const isLeftCol = index % 2 === 0
                  const isTopRow = index < 2
                  const isBottomRow = index >= 4

                  return (
                    <article
                      key={feature.id}
                      className={[
                        'group relative p-6 sm:p-7 transition-colors duration-200 hover:bg-[var(--bg-secondary)]/55',
                        isLeftCol ? 'sm:border-r sm:border-[var(--border-subtle)]' : '',
                        !isBottomRow ? 'border-b border-[var(--border-subtle)]' : '',
                        isBottomRow && isLeftCol ? 'border-b sm:border-b-0 border-[var(--border-subtle)]' : '',
                        isTopRow ? '' : '',
                      ].join(' ')}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-xs font-semibold tracking-wider text-[var(--accent-cyan)]">
                          {feature.number}
                        </span>
                        <Icon
                          className="h-4 w-4 text-[var(--text-secondary)] transition-colors group-hover:text-[var(--accent-cyan)]"
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="mt-4 text-base font-semibold tracking-tight text-[var(--text-primary)]">
                        {feature.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {feature.description}
                      </p>
                    </article>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
