# Background work

Auth does some work by itself, next to answering requests. You do not have to schedule anything.

| Work | How often |
|---|---|
| Delete old log entries, as long as [each tenant wants](#audit) | Daily |
| Prepare the log tables for the next month | Daily |
| Erase closed accounts when their waiting time is over | Every 15 minutes |
| Remove expired codes, tokens and sign-ins that were not finished | Every 5 minutes |
| Deliver events and webhooks, and repeat failed ones | All the time |
| Delete old deliveries | Every 5 minutes |
| Change the signing key, if you [turned that on](#secrets) | When it is due |
| Load signing keys that another copy created | Every minute |
| Read secrets again from the store | Every 5 minutes |

## With several copies

Every copy starts these jobs. Where only one may do the work, such as changing a key, the copies agree on it in the database. If a copy stops, another one goes on.

## At the start

1. Read the settings and secrets. If one is missing, stop and say which.
2. Connect to PostgreSQL and Redis, with some patience.
3. [Update the tables](#database-redis), if needed.
4. Load the signing keys.
5. Start the background work, the pages and the APIs.

`/readyz` answers `200` when all of this is done.

## At the stop

Auth finishes the requests it is working on. With `SHUTDOWN_DELAY_SECONDS`, it first reports that it is not ready and waits, so the load balancer has time to send new requests elsewhere.

## If a job fails

It writes the error to the log and tries again the next time. See [Observability](#observability).
