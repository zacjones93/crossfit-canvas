import { formatInTimeZone, fromZonedTime } from "date-fns-tz"

// Gym timezone — anchors monthly review cycles so boundaries
// are consistent regardless of where the viewer browses from.
export const GYM_TIMEZONE = "America/Denver"

/** First instant of the gym-local month containing `now`. */
export function getReviewMonthStart(now: Date) {
  return fromZonedTime(`${formatInTimeZone(now, GYM_TIMEZONE, "yyyy-MM")}-01T00:00:00`, GYM_TIMEZONE)
}
