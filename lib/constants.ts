/**
 * Timer configuration constants
 */
export const TIMER_CONFIG = {
  DEFAULT_TIME_SECONDS: 30,
  MAX_MINUTES: 59,
  MAX_SECONDS: 59,
  INTERVAL_MS: 1000,
} as const

/**
 * Time conversion utilities
 */
export const TIME_UTILS = {
  SECONDS_PER_MINUTE: 60,
  SECONDS_PER_HOUR: 3600,
  MINUTES_PER_HOUR: 60,
} as const
