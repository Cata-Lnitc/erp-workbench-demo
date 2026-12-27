const { test } = require('node:test')
const assert = require('node:assert/strict')
const preview = require('./workflow.js')

test('applying the remainder releases the same four panels', () => {
  const blocked = preview(40,1)
  assert.deepEqual(blocked,{shortfall:60,canDispatch:false,firstBatch:4,secondBatch:2})
  assert.deepEqual(preview(100,1),{...blocked,shortfall:0,canDispatch:true})
})
test('splitting an order conserves all six panels and rejects excess quantities', () => {
  for (const quantity of [1,2,3]) {
    const plan = preview(100,quantity)
    assert.equal(plan.firstBatch + plan.secondBatch,6)
  }
  for (const invalid of [0,4,1.5]) assert.throws(() => preview(100,invalid),RangeError)
  for (const invalid of [-1,101,NaN]) assert.throws(() => preview(invalid,1),RangeError)
})
