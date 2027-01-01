'use client'
import { useReducer } from 'react'
import { initialReview, reduceReview, slots, scenarioDate } from './schedule.mjs'
const labels = { open: 'Illustrative open slot', occupied: 'Illustrative conflict', unknown: 'No evidence' }
export default function AppointmentReview() {
  const [state, dispatch] = useReducer(reduceReview, initialReview)
  const result = state.result
  return <section className="panel">
    <h2>Practice the appointment selection workflow</h2>
    <p>Fixed historical training date: {scenarioDate}, India Standard Time (UTC+05:30). Actual availability is unknown. No personal or medical information is requested.</p>
    <fieldset><legend>Choose a fictional slot</legend>{slots.map(slot=><label key={slot.id} className="slot">
      <input type="radio" name="slot" checked={state.selected===slot.id} onChange={()=>dispatch({type:'select',id:slot.id})}/>
      <span>{slot.clinic}: {slot.start.slice(11,16)}–{slot.end.slice(11,16)} · {labels[slot.state as keyof typeof labels]}</span>
    </label>)}</fieldset>
    <button type="button" disabled={!state.selected||!!result} onClick={()=>dispatch({type:'review'})}>Review fictional selection</button>
    <button className="secondary" type="button" onClick={()=>dispatch({type:'reset'})}>Reset practice</button>
    {result&&<div role="status" className="result">
      <strong>{result.result==='preview_only'?'Selection preview only':result.result==='conflict'?'Illustrative conflict: choose another slot':'Unavailable: insufficient evidence'}</strong>
      <p>Actual availability unknown. No reservation, confirmation, notification or payment was created. This is not an appointment.</p>
    </div>}
  </section>
}
