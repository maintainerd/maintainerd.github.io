# Logs

Auth keeps two logs. In the console, open **Monitoring**.

| Log | Answers | Example |
|---|---|---|
| Sign-in logs | Who got in, or tried to? | A sign-in failed, an account was locked, a new device was used. |
| Audit log | Who changed something? | Jane gave Tom the role "support". |

Nobody can change or delete an entry, also not the owner. Every tenant sees only its own.

## Sign-in logs

Search by event, email or internet address, and filter by category, severity and result.

| Category | What is in it |
|---|---|
| Authentication | Signing in and out, second factors, passwords, lockouts, tokens |
| Authorization | Refused access, changed roles and policies, consents |
| Session | Sessions that ended or ran out |
| User | Accounts that were created, changed, closed or erased |
| System | Exports of the log, maintenance |

An entry shows who did it, to whom, when, from which address and device, and why it failed.

These deserve a look:

| Entry | What it may mean |
|---|---|
| Account locked after failed sign-ins | Somebody is guessing a password. |
| Old token used again | A token may have been stolen. Auth has ended the session. |
| Sign-in from a far place too soon | Two places that nobody can reach in that time. |
| App failed to prove who it is | A wrong secret, or somebody trying one. |

**Export** saves up to 10,000 entries as CSV or JSON. The export itself is logged.

## Audit log

Every change by a person, an application or the system is here, also one that was refused. An entry says in plain words what happened, and shows each changed value before and after. Secrets are never shown.

Open **Technical details** for the ID of the request, to find it in your server logs.

## How long they are kept

90 days, unless you change it. In the console, open **Settings** and then **Audit**.

| Setting | Starts as |
|---|---|
| Record sign-in events | On |
| Retention | 90 days, from 1 to 3,650 |
| Hide personal data in the texts | On |

To keep the logs longer or search them together with others, send them to another system: [webhooks](#events-webhooks) report changes as they happen, and [OpenTelemetry](#observability) carries the server logs.

## Who can read them

| Permission | Log |
|---|---|
| `auth_event:read` | Sign-in logs |
| `audit:read` | Audit log |

## Read them with software

Both logs are in the API: [`/auth-events` and `/management-audit-log`](/services/auth/api/events-webhooks/).
