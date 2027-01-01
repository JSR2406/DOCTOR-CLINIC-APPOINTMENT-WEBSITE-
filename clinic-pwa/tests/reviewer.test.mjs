import test from 'node:test'
import assert from 'node:assert/strict'
import {slots,reviewSlot,initialReview,reduceReview} from '../src/reviewer/schedule.mjs'
for(const slot of slots) test('fixture '+slot.id,()=>{
  const r=reviewSlot(slot.id)
  assert.equal(r.result,slot.state==='open'?'preview_only':slot.state==='occupied'?'conflict':'unavailable')
  assert.equal(r.actualAvailability,'unknown')
  assert.equal(r.observedAt,null)
  assert.equal(r.reservationCreated,false)
  assert.equal(r.notificationSent,false)
  assert.equal(r.paymentCollected,false)
  assert.ok(Date.parse(slot.start)<Date.parse(slot.end))
})
for(const id of ['fake',null,123,{id:'A-0900'}])test('invalid slot '+String(id),()=>{
  const r=reviewSlot(id);assert.equal(r.result,'unavailable');assert.equal(r.slotId,null)
})
test('repeated review is idempotent and no fake reservation',()=>{
  const selected=reduceReview(initialReview,{type:'select',id:'A-0900'})
  const reviewed=reduceReview(selected,{type:'review'})
  assert.strictEqual(reduceReview(reviewed,{type:'review'}),reviewed)
  assert.equal(reviewed.result.reservationCreated,false)
})
test('new selection clears previous evidence',()=>{
  const a=reduceReview(reduceReview(initialReview,{type:'select',id:'A-0900'}),{type:'review'})
  const b=reduceReview(a,{type:'select',id:'A-0930'})
  assert.equal(b.result,null);assert.equal(reduceReview(b,{type:'review'}).result.result,'conflict')
})
test('reset and forged selection',()=>{
  assert.strictEqual(reduceReview({selected:'x',result:{}},{type:'reset'}),initialReview)
  assert.equal(reduceReview(initialReview,{type:'select',id:'private patient'}).selected,null)
})
