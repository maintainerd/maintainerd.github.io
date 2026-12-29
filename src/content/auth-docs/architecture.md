# Architecture

How Auth is built, and which part answers what. You do not need this to use Auth. It helps when you plan a network, or want to know what happens inside.

## One program, several doors

Auth is one program in one container. Everybody who uses it comes in through their own door:

| Who | Door | Port | Public |
|---|---|---|---|
| Your users | The sign-in and account pages | 3001 | Yes |
| Your apps | The public API | 8081 | Yes |
| Your team | The console | 3000 | No |
| The console and your tools | The management API | 8080 | No |
| Your monitoring | Health and metrics | 8082 | No |
| Your services | gRPC, if you turn it on | 50051 | No |

A door only opens what belongs there. The management API does not exist on the public port, so no mistake in a proxy rule can reach it from there.

The pages call their API on the same address they came from. So the session cookie never leaves that address, and scripts cannot read it.

## Around it

```text
 users and apps            your team
       |                       |
       v                       v
 +-------------------------------------+
 |     proxy or load balancer (HTTPS)  |
 +-------------------------------------+
       |                       |
       v                       v
 +-------------------------------------+
 |               Auth                  |  as many copies as you like
 +-------------------------------------+
       |            |             |
       v            v             v
  PostgreSQL      Redis     mail, SMS, webhooks,
                            other sign-in providers
```

PostgreSQL holds the truth. Redis holds what is needed for minutes. A copy of Auth holds nothing that others need, so you can add and remove copies at any time. See [Database and Redis](#database-redis).

## Tenants

Everything belongs to a [tenant](#tenants-members): people, applications, roles, rules, look and logs. Auth reads the tenant from the address of the page, or from the application that makes the request. What the caller claims does not count.

The first tenant is special in one way: its administrators can manage the others.

## What is inside

| Part | Does |
|---|---|
| Sign-in | Passwords, second factors, links and codes, lockout |
| OAuth and OpenID Connect | Codes, tokens, keys, consent, signing out |
| Providers | Google, Microsoft and others, SAML, workload identity |
| People | Accounts, profiles, invitations, sessions |
| Permissions | Roles, policies, services, and the answer to "may they?" |
| Tenants | Members, owners, settings |
| Messages and look | Email, SMS, templates, themes |
| Logs and events | Sign-in log, audit log, webhooks |

Each part has its own code and its own tables. They talk to each other inside the program, so there is no network in between that can fail.

## The way of a request

1. The proxy adds HTTPS and passes on the address of the visitor.
2. Auth checks limits, blocked addresses, and whether the tenant is open.
3. It finds out who is asking, from the cookie or the token.
4. It checks the permission, and the second factor if the action needs one.
5. The right part does the work and saves it.
6. The change, its log entry and its event are saved **together**. So there is no change without a log entry, and no event for something that did not happen.
7. Afterwards, the event goes out to webhooks and RabbitMQ, and is repeated until it arrives.

## If a part fails

| Fails | What happens |
|---|---|
| One copy of Auth | The others go on. |
| Redis | Tokens still work, and signing in with a password waits. |
| PostgreSQL | Nothing works until it is back. Apps can still check tokens they already have, because they have the public keys. |
| Your mail service | Signing in works. Invitations and resets do not arrive. |
| Google or another provider | People who use it cannot sign in. The others can. |

## Built with

Go for the server, and React with TypeScript for the pages. The [code](https://github.com/maintainerd/maintainerd-auth) is open source, and its [architecture guide](https://github.com/maintainerd/maintainerd-auth/blob/main/docs/contributing/architecture.md) is for people who want to work on it.

## Read on

- [Deployment](#deployment)
- [Hostnames and tenant addresses](#surfaces-hostnames)
- [Security controls](#security)
- [Background work](#lifecycle-runners)
