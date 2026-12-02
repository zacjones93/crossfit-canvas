import { describe, expect, it } from "vitest"
import { getItemsForQuestion } from "./items-for-question"

const observation = { id: "fq_obs", category: "Coaching" }
const correction = { id: "fq_cor", category: "Coaching" }

describe("getItemsForQuestion", () => {
  it("keeps answers to questions that share a category apart", () => {
    const items = [
      { questionId: "fq_cor", category: "Coaching", sortOrder: 0, content: "fixed squat depth" },
      { questionId: "fq_obs", category: "Coaching", sortOrder: 1, content: "walked the room" },
      { questionId: "fq_obs", category: "Coaching", sortOrder: 0, content: "watched every heat" },
    ]

    expect(getItemsForQuestion({ items, question: observation }).map((i) => i.content))
      .toEqual(["watched every heat", "walked the room"])
    expect(getItemsForQuestion({ items, question: correction }).map((i) => i.content))
      .toEqual(["fixed squat depth"])
  })

  it("matches items saved before questionId existed by category", () => {
    const items = [
      { questionId: null, category: "liked", sortOrder: 0, content: "great energy" },
      { questionId: null, category: "improvement", sortOrder: 0, content: "more scaling" },
    ]

    expect(getItemsForQuestion({ items, question: { id: "fq_liked", category: "liked" } }).map((i) => i.content))
      .toEqual(["great energy"])
  })
})
