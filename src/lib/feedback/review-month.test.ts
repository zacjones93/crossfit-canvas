import { describe, expect, it } from "vitest"
import { getReviewMonthStart } from "./review-month"

describe("getReviewMonthStart", () => {
  it("stays in the gym's month after UTC has rolled over", () => {
    expect(getReviewMonthStart(new Date("2026-12-01T05:00:00Z")).toISOString()).toBe("2026-11-01T06:00:00.000Z")
  })

  it("starts the new month at gym-local midnight", () => {
    expect(getReviewMonthStart(new Date("2026-12-01T07:00:00Z")).toISOString()).toBe("2026-12-01T07:00:00.000Z")
  })
})
