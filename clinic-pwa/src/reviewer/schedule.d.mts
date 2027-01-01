export const scenarioDate:string
export type Slot={readonly id:string;readonly clinic:string;readonly start:string;readonly end:string;readonly state:'open'|'occupied'|'unknown'}
export const slots:readonly Slot[]
export type Result={readonly mode:'fictional_review';readonly observedAt:null;readonly actualAvailability:'unknown';readonly reservationCreated:false;readonly notificationSent:false;readonly paymentCollected:false;readonly result:'preview_only'|'conflict'|'unavailable';readonly slotId:string|null}
export type State={selected:string|null;result:Result|null}
export const initialReview:State
export function reviewSlot(id:unknown):Result
export function reduceReview(state:State,action:{type:'select';id:string}|{type:'reset'|'review'}):State
