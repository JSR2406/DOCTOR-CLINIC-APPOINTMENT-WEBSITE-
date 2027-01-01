import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
const folder='.next/server/app'
for(const name of ['index','book','contact','about','blog','services','_not-found']) {
 test('rendered '+name+' has offline boundary',()=>{
  const html=fs.readFileSync(path.join(folder,name+'.html'),'utf8')
  assert.match(html,/Offline fictional reviewer only/)
  assert.doesNotMatch(html,/Appointment Confirmed!|Booking submitted|side-effect free|tel:\+|mailto:|wa\.me/)
  assert.doesNotMatch(html,/<input[^>]+type="(?:text|email|tel|file|password)"/)
 })
}
test('rendered booking exposes exercise and no form action',()=>{
 const html=fs.readFileSync(path.join(folder,'book.html'),'utf8')
 assert.match(html,/Actual availability is unknown/)
 assert.match(html,/Illustrative conflict/)
 assert.match(html,/No evidence/)
 assert.doesNotMatch(html,/<form/)
})
