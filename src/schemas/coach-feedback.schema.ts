import { z } from "zod"

export interface FeedbackQuestionConfig {
  id: string
  category: string
  label: string
  description: string
  placeholder: string
  itemCount: number
}

// Answers are keyed by question id, never category: admins use `category` as a shared
// section name, so several questions can carry the same one.
export function createCoachFeedbackSchema({ coachIds, questions }: { coachIds: string[]; questions: FeedbackQuestionConfig[] }) {
  const answerFields: Record<string, z.ZodArray<z.ZodString>> = {}
  for (const q of questions) {
    answerFields[q.id] = z.array(z.string().trim().min(1, "This field is required")).length(q.itemCount)
  }

  return z.object({
    reviewerCoachId: z.string().refine((val) => coachIds.includes(val), {
      message: "Please select a valid coach",
    }),
    reviewedCoachId: z.string().refine((val) => coachIds.includes(val), {
      message: "Please select a valid coach",
    }),
    answers: z.object(answerFields),
  }).refine((data) => data.reviewerCoachId !== data.reviewedCoachId, {
    message: "You cannot review yourself",
    path: ["reviewedCoachId"],
  })
}

// Question ids come from the DB at runtime, so answers can't be typed per question.
export interface CoachFeedbackFormData {
  reviewerCoachId: string
  reviewedCoachId: string
  answers: Record<string, string[]>
}
