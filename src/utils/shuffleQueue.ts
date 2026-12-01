/**
 * Generates a shuffled queue using Fisher-Yates, ensuring `avoidFirstId`
 * is not placed first when there are 2 or more items.
 */
export function buildNonRepeatingQueue(
  ids: string[],
  avoidFirstId?: string | null,
): string[] {
  if (ids.length <= 1) return [...ids]

  const copy = [...ids]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }

  if (avoidFirstId && copy[0] === avoidFirstId) {
    const swapIndex = Math.floor(Math.random() * (copy.length - 1)) + 1
    ;[copy[0], copy[swapIndex]] = [copy[swapIndex], copy[0]]
  }

  return copy
}
