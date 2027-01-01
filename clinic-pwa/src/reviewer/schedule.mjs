// Fixed historical training slots, not real appointment availability.
export const scenarioDate = '2026-02-02';
export const slots = Object.freeze([
  Object.freeze({id:'A-0900', clinic:'Demo clinic A', start:'2026-02-02T09:00:00+05:30', end:'2026-02-02T09:30:00+05:30', state:'open'}),
  Object.freeze({id:'A-0930', clinic:'Demo clinic A', start:'2026-02-02T09:30:00+05:30', end:'2026-02-02T10:00:00+05:30', state:'occupied'}),
  Object.freeze({id:'A-1000', clinic:'Demo clinic A', start:'2026-02-02T10:00:00+05:30', end:'2026-02-02T10:30:00+05:30', state:'unknown'}),
  Object.freeze({id:'B-0900', clinic:'Demo clinic B', start:'2026-02-02T09:00:00+05:30', end:'2026-02-02T09:30:00+05:30', state:'open'}),
]);
export const initialReview = Object.freeze({selected:null, result:null});
export function reviewSlot(id) {
  const slot = typeof id === 'string' ? slots.find(s=>s.id===id) : undefined;
  return Object.freeze({mode:'fictional_review', observedAt:null, actualAvailability:'unknown',
    reservationCreated:false, notificationSent:false, paymentCollected:false,
    result:slot?.state==='open'?'preview_only':slot?.state==='occupied'?'conflict':'unavailable',
    slotId:slot?.id??null});
}
export function reduceReview(state, action) {
  if(action.type==='reset') return initialReview;
  if(action.type==='select') return {selected:slots.some(s=>s.id===action.id)?action.id:null,result:null};
  if(action.type==='review') return state.result?state:{...state,result:reviewSlot(state.selected)};
  return state;
}
