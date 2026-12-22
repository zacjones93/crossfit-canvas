import "server-only"
import { getDB } from "@/db"
import { coachFeedbackTable } from "@/db/schema"
import { count, gte } from "drizzle-orm"
import { getReviewMonthStart } from "@/lib/feedback/review-month"

/** Reviews received this month, keyed by coach id. Totals only, so it is safe to show publicly. */
export async function getReviewCountsThisMonth() {
  const rows = await getDB()
    .select({ coachId: coachFeedbackTable.reviewedCoachId, reviews: count() })
    .from(coachFeedbackTable)
    .where(gte(coachFeedbackTable.createdAt, getReviewMonthStart(new Date())))
    .groupBy(coachFeedbackTable.reviewedCoachId)

  return new Map(rows.map((row) => [row.coachId, row.reviews]))
}
