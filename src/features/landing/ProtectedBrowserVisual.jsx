import { Lock, ShieldCheck } from 'lucide-react'
import { PROTECTED_TOKENS } from '@/features/landing/landingData'

export function ProtectedBrowserVisual() {
  return (
    <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
      {/* Subtle Circuit-Inspired SVG Background */}
      <svg
        aria-hidden="true"
        viewBox="0 0 520 420"
        fill="none"
        className="pointer-events-none absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)] opacity-90"
      >
        {/* Circuit Traces */}
        <path
          d="M28 72 H120 L152 104 H210"
          stroke="var(--circuit-line)"
          strokeWidth="1.5"
        />
        <path
          d="M28 72 H120 L152 104 H210"
          stroke="var(--accent-cyan)"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          className="animate-flow-trace"
        />
        <path
          d="M492 92 H410 L376 126 H310"
          stroke="var(--circuit-line)"
          strokeWidth="1.5"
        />
        <path
          d="M492 220 H430 L398 188 H340"
          stroke="var(--circuit-line)"
          strokeWidth="1.5"
        />
        <path
          d="M492 340 H392 L354 302 H280"
          stroke="var(--circuit-line)"
          strokeWidth="1.5"
        />
        <path
          d="M492 340 H392 L354 302 H280"
          stroke="var(--accent-blue)"
          strokeOpacity="0.4"
          strokeWidth="1.5"
          className="animate-flow-trace"
        />
        <path
          d="M36 332 H130 L166 296 H230"
          stroke="var(--circuit-line)"
          strokeWidth="1.5"
        />

        {/* Circuit Nodes */}
        <circle
          cx="28"
          cy="72"
          r="4"
          fill="var(--circuit-node)"
          className="animate-pulse-node"
        />
        <circle cx="492" cy="92" r="3.5" fill="var(--accent-blue)" />
        <circle
          cx="492"
          cy="220"
          r="4"
          fill="var(--circuit-node)"
          className="animate-pulse-node"
        />
        <circle cx="492" cy="340" r="3.5" fill="var(--accent-blue)" />
        <circle cx="36" cy="332" r="3.5" fill="var(--circuit-node)" />
      </svg>

      {/* Cohesive Protected Browser Frame */}
      <div className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-xl shadow-slate-900/5 dark:shadow-black/35 sm:p-6">
        {/* Browser Header Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-subtle)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-subtle)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-subtle)]" />
            <span className="ml-2 font-mono text-[11px] text-[var(--text-secondary)]">
              protected-session://local-boundary
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-cyan)]/35 bg-[var(--accent-cyan)]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-cyan)]">
            <Lock className="h-3 w-3" aria-hidden="true" />
            Isolated
          </span>
        </div>

        {/* Central Privacy Shield Core */}
        <div className="my-5 flex items-center gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
          <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-cyan)]/40 bg-[#14213D] text-[#00B8E8] dark:bg-[#0B102B]">
            <ShieldCheck className="h-7 w-7" aria-hidden="true" />
            <span
              aria-hidden="true"
              className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[var(--accent-cyan)] animate-pulse-node"
            />
          </div>
          <div className="min-w-0">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--accent-cyan)]">
              Local Privacy Shield
            </p>
            <p className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
              Sensitive data masked before AI reasoning
            </p>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
              Conceptual preview of token redaction boundary
            </p>
          </div>
        </div>

        {/* Masked Data Tokens */}
        <div className="space-y-2.5">
          {PROTECTED_TOKENS.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3.5 py-2.5 transition-colors hover:border-[var(--accent-cyan)]/50"
            >
              <div className="min-w-0">
                <p className="text-xs font-medium text-[var(--text-primary)]">
                  {item.field}
                </p>
                <p className="truncate font-mono text-[11px] text-[var(--text-secondary)]">
                  {item.masked}
                </p>
              </div>
              <span className="shrink-0 rounded-md border border-[var(--accent-blue)]/30 bg-[var(--accent-blue)]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--accent-blue)] dark:border-[#00B8E8]/30 dark:bg-[#00B8E8]/10 dark:text-[#00B8E8]">
                {item.token}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
