// A self-contained illustration of the two orders in the recording.
function previewBatch(applied, firstQuantity) {
  const due = 100
  const perOrder = 3
  if (!Number.isInteger(applied) || applied < 0 || applied > due ||
      !Number.isInteger(firstQuantity) || firstQuantity < 1 || firstQuantity > perOrder) {
    throw new RangeError('Invalid receipt or quantity')
  }
  return {
    shortfall: due - applied,
    canDispatch: applied === due,
    firstBatch: firstQuantity + perOrder,
    secondBatch: perOrder - firstQuantity
  }
}
if (typeof module !== 'undefined') module.exports = previewBatch
