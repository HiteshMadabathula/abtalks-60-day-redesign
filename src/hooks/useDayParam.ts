import { useParams } from 'react-router-dom'
import type { DayParams } from '@/types'

/**
 * useDayParam
 * Reads and parses the `:day` route param.
 * Returns `undefined` if the param is missing or not a valid number.
 *
 * Extended in future prompts to validate range, format dates, etc.
 */
export function useDayParam(): number | undefined {
  const { day } = useParams<DayParams>()
  if (!day) return undefined

  const parsed = parseInt(day, 10)
  return isNaN(parsed) ? undefined : parsed
}
