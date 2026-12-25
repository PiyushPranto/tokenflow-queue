<<<<<<< HEAD
# TokenFlow: token queue for a clinic or salon
## Queue rules
1. Only checked-in customers can be called. A service is never interrupted.
2. An appointment is due from 5 minutes before its time; due appointments go first, earliest first.
3. Otherwise walk-ins are served in arrival order.
4. Fairness: after 2 appointments in a row one walk-in is served, unless the due appointment is already 10+ minutes late.
5. An appointment arriving more than 15 minutes late is treated as a walk-in.
## Waiting time
The app simulates the queue with the same rules used by "Call next". Each service takes the average duration (default 15 minutes; after 3 completed services, the average of the last 5 lasting 2+ minutes). Appointments not yet checked in are assumed to arrive on time.
## Assumptions and trade-offs
- One service provider, one day, one queue.
- Exact appointment times cannot be guaranteed without interrupting walk-ins or idling staff.
- The fairness rule may delay an appointment by one service.
## Shared data and access
State is kept in Upstash Redis through `/api/state`. All devices refresh every 5 seconds. Writes need the staff PIN, and a revision check stops one device overwriting another. Customer responses do not include names.
## Deploy on Vercel
1. Import this repository (framework: Other).
2. Project > Storage: create an Upstash Redis database and connect it (adds the REST URL and token).
3. Settings > Environment Variables: add STAFF_PIN.
4. Redeploy.
## Limitations
Single shared PIN without rate limiting, updates by polling, one queue and one service provider. Use fictional data only.
=======
# tokenflow-queue
>>>>>>> 747845005d39bb8f1af79967e034b3425f9c0040
