"use server"

import { createServerAction, ZSAError } from "zsa"
import { getDB } from "@/db"
import { coachFeedbackTable, feedbackItemTable } from "@/db/schema"
import { withRateLimit, RATE_LIMITS } from "@/utils/with-rate-limit"
import { getAllCoaches } from "@/server/coaches"
import { getAllActiveFeedbackQuestions } from "@/server/feedback-questions"
import { createCoachFeedbackSchema } from "@/schemas/coach-feedback.schema"
import { z } from "zod"
import { chunk, rowsPerInsert } from "@/lib/open/chunk"

// Use a loose schema for ZSA input since we validate dynamically with DB questions inside the handler
const looseInputSchema = z.object({
  reviewerCoachId: z.string().min(1),
  reviewedCoachId: z.string().min(1),
  answers: z.record(z.string(), z.array(z.string())),
})

export const submitCoachFeedbackAction = createServerAction()
  .input(looseInputSchema)
  .handler(async ({ input }) => {
    return withRateLimit(
      async () => {
        try {
          const [coaches, questions] = await Promise.all([
            getAllCoaches(),
            getAllActiveFeedbackQuestions(),
          ])
          const coachIds = coaches.map((c) => c.id)

          // Validate against actual DB coaches and dynamic questions
          const schema = createCoachFeedbackSchema({
            coachIds,
            questions: questions.map(q => ({
              id: q.id,
              category: q.category,
              label: q.label,
              description: q.description ?? "",
              placeholder: q.placeholder ?? "",
              itemCount: q.itemCount,
            })),
          })
          const result = schema.safeParse(input)
          if (!result.success) {
            throw new ZSAError("INPUT_PARSE_ERROR", result.error.errors[0]?.message || "Invalid input")
          }

          const db = getDB()

          // Insert the feedback submission
          const [feedback] = await db
            .insert(coachFeedbackTable)
            .values({
              reviewerCoachId: result.data.reviewerCoachId,
              reviewedCoachId: result.data.reviewedCoachId,
            })
            .returning({ id: coachFeedbackTable.id })

          // One item per answer, tied to its question (categories are shared between questions)
          const allItems = questions.flatMap((q) => {
            const values = result.data.answers[q.id] ?? []
            return values.map((content, index) => ({
              feedbackId: feedback.id,
              questionId: q.id,
              category: q.category,
              content,
              sortOrder: index,
            }))
          })

          // D1 caps bound params per statement; one row binds 8 (with timestamps), so split.
          const [firstInsert, ...restInserts] = chunk({ items: allItems, size: rowsPerInsert(8) })
            .map((rows) => db.insert(feedbackItemTable).values(rows))
          if (firstInsert) await db.batch([firstInsert, ...restInserts])

          return { success: true }
        } catch (error) {
          if (error instanceof ZSAError) {
            throw error
          }

          throw new ZSAError(
            "INTERNAL_SERVER_ERROR",
            "Failed to submit feedback. Please try again later."
          )
        }
      },
      RATE_LIMITS.COACH_FEEDBACK
    )
  })
