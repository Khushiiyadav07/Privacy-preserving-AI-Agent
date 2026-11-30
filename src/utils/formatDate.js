import { format } from 'date-fns'

/**
 * Formats an ISO date string or Date object into a concise human-readable timestamp.
 */
export function formatTimestamp(value) {
  const date = typeof value === 'string' ? new Date(value) : value
  return format(date, 'MMM d, yyyy · h:mm a')
}
