import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Merges Tailwind CSS classes safely while resolving class conflicts.
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
