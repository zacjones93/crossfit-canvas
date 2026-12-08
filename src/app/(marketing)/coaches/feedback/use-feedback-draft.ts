"use client"

import { useEffect, useState } from "react"
import type { UseFormReturn } from "react-hook-form"
import type {
  CoachFeedbackFormData,
  FeedbackQuestionConfig,
} from "@/schemas/coach-feedback.schema"

const DRAFT_KEY = "coach-feedback-draft:v1"

interface StoredDraft {
  savedAt: number
  values: CoachFeedbackFormData
}

export function emptyFeedbackValues(questions: FeedbackQuestionConfig[]): CoachFeedbackFormData {
  return {
    reviewerCoachId: "",
    reviewedCoachId: "",
    answers: Object.fromEntries(questions.map(q => [q.id, Array(q.itemCount).fill("")])),
  }
}

/**
 * Persists the in-progress form to localStorage so a refresh, crash, or the mobile OS
 * killing a backgrounded tab doesn't lose a long answer set. Writes on every change
 * (localStorage is synchronous, so nothing is pending when the page dies) and again on
 * visibilitychange/pagehide, the last events mobile browsers reliably fire before a kill.
 */
export function useFeedbackDraft({
  form,
  coachIds,
  questions,
}: {
  form: UseFormReturn<CoachFeedbackFormData>
  coachIds: string[]
  questions: FeedbackQuestionConfig[]
}) {
  const [savedAt, setSavedAt] = useState<number | null>(null)
  const [isRestored, setIsRestored] = useState(false)

  // Restore after mount, not in defaultValues, so SSR and first client render match.
  useEffect(() => {
    const draft = readDraft()
    if (draft) {
      const values = mergeDraft({ draft: draft.values, coachIds, questions })
      if (hasContent(values)) {
        form.reset(values)
        setSavedAt(draft.savedAt)
        setIsRestored(true)
      }
    }

    function save() {
      const values = form.getValues()
      if (!hasContent(values)) return
      const now = Date.now()
      writeDraft({ savedAt: now, values })
      setSavedAt(now)
    }

    const subscription = form.watch(() => save())
    const onVisibility = () => document.visibilityState === "hidden" && save()
    document.addEventListener("visibilitychange", onVisibility)
    window.addEventListener("pagehide", save)

    return () => {
      subscription.unsubscribe()
      document.removeEventListener("visibilitychange", onVisibility)
      window.removeEventListener("pagehide", save)
    }
    // Run once: question/coach lists come from the server and don't change client-side.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function clearDraft() {
    try {
      localStorage.removeItem(DRAFT_KEY)
    } catch {}
    setSavedAt(null)
    setIsRestored(false)
  }

  return { savedAt, isRestored, clearDraft }
}

function readDraft(): StoredDraft | null {
  try {
    const raw = localStorage.getItem(DRAFT_KEY)
    return raw ? (JSON.parse(raw) as StoredDraft) : null
  } catch {
    return null
  }
}

function writeDraft(draft: StoredDraft) {
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft))
  } catch {}
}

// Questions can be edited by admins between visits: keep answers only for questions that
// still exist, sized to their current item count, and drop coaches no longer listed.
function mergeDraft({
  draft,
  coachIds,
  questions,
}: {
  draft: CoachFeedbackFormData
  coachIds: string[]
  questions: FeedbackQuestionConfig[]
}): CoachFeedbackFormData {
  const validCoach = (id: unknown) => (typeof id === "string" && coachIds.includes(id) ? id : "")
  return {
    reviewerCoachId: validCoach(draft?.reviewerCoachId),
    reviewedCoachId: validCoach(draft?.reviewedCoachId),
    answers: Object.fromEntries(
      questions.map(q => {
        const saved = draft?.answers?.[q.id]
        return [
          q.id,
          Array.from({ length: q.itemCount }, (_, i) =>
            Array.isArray(saved) && typeof saved[i] === "string" ? saved[i] : ""
          ),
        ]
      })
    ),
  }
}

function hasContent(values: CoachFeedbackFormData) {
  return Boolean(
    values.reviewerCoachId ||
      values.reviewedCoachId ||
      Object.values(values.answers ?? {}).some(items => items?.some(v => v?.trim()))
  )
}
