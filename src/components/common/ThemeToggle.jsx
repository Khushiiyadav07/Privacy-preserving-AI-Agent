import { Moon, Sun } from 'lucide-react'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { setTheme } from '@/app/uiSlice'
import { cn } from '@/utils/cn'

export function ThemeToggle({ className }) {
  const dispatch = useAppDispatch()
  const theme = useAppSelector((state) => state.ui.theme)

  return (
    <div
      role="group"
      aria-label="Color theme selector"
      className={cn(
        'inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-0.5 transition-colors duration-200',
        className,
      )}
    >
      <button
        type="button"
        onClick={() => dispatch(setTheme('light'))}
        aria-pressed={theme === 'light'}
        aria-label="Switch to Light Mode"
        className={cn(
          'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-all duration-200 cursor-pointer',
          theme === 'light'
            ? 'bg-[#FFFFFF] text-[#14213D] shadow-xs ring-1 ring-[#E2E8F0]'
            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
        )}
      >
        <Sun
          className={cn(
            'h-3.5 w-3.5 transition-colors',
            theme === 'light' ? 'text-[#009FCB]' : 'text-current',
          )}
          aria-hidden="true"
        />
        <span className="hidden sm:inline">Light</span>
      </button>

      <button
        type="button"
        onClick={() => dispatch(setTheme('dark'))}
        aria-pressed={theme === 'dark'}
        aria-label="Switch to Dark Mode"
        className={cn(
          'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-all duration-200 cursor-pointer',
          theme === 'dark'
            ? 'bg-[#17234A] text-white shadow-xs ring-1 ring-[#00B8E8]/40'
            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
        )}
      >
        <Moon
          className={cn(
            'h-3.5 w-3.5 transition-colors',
            theme === 'dark' ? 'text-[#00B8E8]' : 'text-current',
          )}
          aria-hidden="true"
        />
        <span className="hidden sm:inline">Dark</span>
      </button>
    </div>
  )
}
