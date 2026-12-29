# Database and Redis

PostgreSQL keeps everything that must last. Redis keeps what is needed for minutes. Auth needs both to start.

## What is where

| PostgreSQL | Redis |
|---|---|
| Tenants, users, applications, roles | Counters for limits and lockouts |
| Sessions and refresh tokens | Sign-ins that are in progress |
| Second factors, consents | Ended access tokens, for a quick check |
| Settings, templates, logs, events | Copies of things that are read often |

Losing PostgreSQL means losing your users. Losing Redis means a short disturbance.

## PostgreSQL

Use version 17. Create a user and an empty database, and Auth creates the tables itself.

```sql
CREATE USER maintainerd_auth WITH PASSWORD 'a-long-password';
CREATE DATABASE maintainerd_auth OWNER maintainerd_auth;
```

```env
DB_HOST=postgres.example.internal
DB_PORT=5432
DB_USER=maintainerd_auth
DB_PASSWORD=a-long-password
DB_NAME=maintainerd_auth
DB_SSLMODE=verify-full
```

### Encryption

| `DB_SSLMODE` | In production |
|---|---|
| `verify-full` | Use this. It encrypts, and checks that it is really your server. |
| `verify-ca` | Works. It does not check the name of the server. |
| `require` | Works with a warning. It encrypts, but does not check who answers. |
| `prefer`, `allow`, `disable` | Auth does not start. |

### Connections

Every copy of Auth opens up to `DB_MAX_OPEN_CONNS` connections, 25 at first. All copies together must stay below the limit of your database:

```text
(limit of the database - 10) / number of copies
```

A query that takes longer than 30 seconds is stopped. `DB_STATEMENT_TIMEOUT_MS` changes that.

### Updates of the tables

A new version of Auth may need to change the tables. It does that when it starts, before it answers anybody. With several copies, one does it and the others wait.

| `MIGRATE_ON_BOOT` | When |
|---|---|
| `true` | The normal case |
| `false` | You run `auth migrate` yourself before you replace the copies. They only check that it was done. |

Auth also checks that nobody changed what an earlier version did, and refuses to start if so. The message names the problem. See [Troubleshooting](#troubleshooting).

## Redis

Use version 7. All copies of Auth must use the same Redis.

```env
REDIS_ADDR=rediss://redis.example.internal:6379
REDIS_PASSWORD=a-long-password
```

An address with `rediss://` is encrypted. With only a host and port, set `REDIS_TLS=true`.

Give it enough memory and set `maxmemory-policy noeviction`. If Redis throws away entries to save space, it may forget a lockout.

### When Redis is down

| What | What happens |
|---|---|
| Checking tokens | Goes on. Ended tokens are still refused, because Auth then asks PostgreSQL. |
| Signing in with a password | Stops, until Redis is back. Otherwise nobody would count wrong passwords. |
| Tokens bound to a key, and apps that sign in with their own key | Stop as well |
| Limits | Do not count for that time |

When Redis is back, everything goes on by itself, also when it is empty.

## Health

Your load balancer should ask `/readyz` on port 8082. It answers `200` when PostgreSQL, Redis and the keys are fine, and `503` when one is not, with the name of it. `/livez` only says that Auth itself is running.

## Backups

Back up PostgreSQL together with the encryption key. Redis needs none. The steps are under [Deployment](#deployment).

## Keep them private

- Neither may be reachable from the internet.
- Do not share a database or Redis between test and production.
- Watch the free space, the number of connections and slow queries.
