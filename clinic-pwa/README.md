# Clinic appointment scheduling reviewer

This is a fictional scheduling workflow prototype, **not an authorized clinic site, appointment service, medical advisor or production PWA**. Newly authored fixed historical slots demonstrate selection, occupied slot conflict, missing evidence and repeat review. The current real time, real clinic availability and patient identity are not verified; even a selected illustrative open slot is only a preview. No actual appointment, reminder, payment or notification is created. No patient details, symptoms, contacts or provider credentials are requested.

## Run
Node 24:
```sh
cd clinic-pwa
npm ci
npm test
npm run build
npm run typecheck
npm start
```
No secrets, database, fonts, external services or medical content are needed. The existing source retained in legacy components and Prisma schema is not mounted by the reviewer, and is not approved for activation. All prior patient-facing public routes display explicit fictional/unavailable states. No service worker/offline installation behavior is claimed.

## Why the original flow is not ready
- Booking/contact forms simulated success and logged personal data; no server booking/contact service or authenticated user/admin routes were present.
- Clinic availability and notifications were displayed without an authoritative schedule or confirmed message. Clinic/start index in Prisma is not an interval conflict constraint.
- Payment status fields are not payment settlement verification. No provider charge or webhook is implemented.
- Historical clinical claims, provider credentials, prices, testimonials, and chatbot symptom suggestions are not verified and are not exposed in the reviewer.
- To release: verify the clinic's identity/authorization and clinical content; design authenticated patient/admin boundaries, role-specific access, consent and minimization; implement real server-side time zone validation, locking/exclusion or transactional concurrent booking, idempotency, cancellation and payment webhook verification; add auditing, retention/deletion, legal/privacy review, no diagnosis via chatbot, approved communication and human review; test actual workflow, accessibility, abuse, load and recovery in authorized staging before release. Nothing here confirms actual availability, medical efficacy or production readiness.

Original author: Janmejay Singh Rathore.
