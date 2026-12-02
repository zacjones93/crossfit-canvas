/**
 * A submission's items answering `question`, in order. Items saved before answers carried a
 * questionId match on category instead.
 */
export function getItemsForQuestion<T extends { questionId: string | null; category: string; sortOrder: number }>({
  items,
  question,
}: {
  items: T[]
  question: { id: string; category: string }
}) {
  return items
    .filter((item) => item.questionId ? item.questionId === question.id : item.category === question.category)
    .sort((a, b) => a.sortOrder - b.sortOrder)
}
