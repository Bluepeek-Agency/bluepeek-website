import test from 'node:test'
import assert from 'node:assert/strict'
import { previewJob, cars } from '../lib/job-preview.mjs'

test('fixed jobs reflect the package, vehicle size and conditions', () => {
  for (const [i, price] of [120,150,180].entries()) {
    assert.equal(previewJob('detailing',i,0,false).label, 'A$'+price)
    assert.equal(previewJob('detailing',i,1,true).label, 'A$'+(price+165))
  }
})
test('paint correction always needs human assessment', () => {
  for (const i of cars.keys()) for (const extra of [true,false]) {
    assert.equal(previewJob('detailing',i,2,extra).label, 'Inspection first')
  }
})
test('routine bookings stay provisional and faults switch to callbacks', () => {
  assert.match(previewJob('workshop',1,0,true).fields, /noise/ )
  for (const i of cars.keys()) for (const service of [0,1,2]) {
    assert.equal(previewJob('workshop',i,service,false).label, service === 2 ? 'Callback first' : 'Request a time')
    assert.equal(previewJob('workshop',i,service,true).label, 'Callback first')
  }
})
