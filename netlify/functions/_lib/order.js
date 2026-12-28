// Coodley — fractional ordering. Reordering a sibling only needs to
// rewrite the ONE node that moved (its `order` becomes a number between
// its new neighbors), not the whole sibling list — cheap on the Spark
// write quota even for a list of 100 lessons.
const GAP = 1024;

/** Order value for a node inserted at the very start of a (possibly empty) list. */
export function firstOrder(siblingOrders) {
  if (!siblingOrders.length) return GAP;
  return Math.min(...siblingOrders) / 2;
}

/** Order value for a node appended at the end. */
export function lastOrder(siblingOrders) {
  if (!siblingOrders.length) return GAP;
  return Math.max(...siblingOrders) + GAP;
}

/** Order value for a node inserted between two neighbors (either may be null/undefined at a list edge). */
export function betweenOrder(beforeOrder, afterOrder) {
  if (beforeOrder == null && afterOrder == null) return GAP;
  if (beforeOrder == null) return afterOrder - GAP;
  if (afterOrder == null) return beforeOrder + GAP;
  return (beforeOrder + afterOrder) / 2;
}
