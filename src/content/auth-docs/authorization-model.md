# Authorization model

Signing in says who somebody is. Authorization says what they may do. Auth answers that with roles for people, and policies where roles are not enough.

## Roles

A role is a named list of permissions, such as "support" or "warehouse". People get roles in three ways: an administrator gives them one, an invitation carries one, or a [registration flow](#registration-flows) gives one to everybody who signs up through it.

Every tenant starts with two:

| Role | What it is for |
|---|---|
| `registered` | Everybody gets it. It lets people manage their own account and nothing else. |
| `super-admin` | Everything in this tenant. The owner and the admins have it. |

In the console, the page of a role shows one table with what it can read, create, update and delete.

You can only give away what you have yourself. An administrator without a permission cannot put it in a role, or hand out a role that has it.

## Permissions

A permission is written as `resource:action`, such as `orders:read`. Auth brings its own for the console and its API. You add yours to [your APIs](#resources).

## Policies

A [policy](#policies) is a list of rules that allow or deny actions on resources. Attach one to a role, and everybody with that role follows it. Attach one to a service, and the service follows it when it calls others.

## How Auth decides

1. Nothing is allowed unless something allows it.
2. A role allows its permissions, inside its own tenant.
3. A policy can allow more.
4. A policy that denies wins over everything.

If a rule cannot be read, or the database cannot be asked, the answer is no.

## Where your app asks

| Way | Use it when |
|---|---|
| Read `permissions` in the access token | You need a quick yes or no in your own API. The usual choice. |
| Ask `POST /authorize` | You want Auth to decide with all rules, for a user or a service. |
| Fetch the policies of your service | You decide very often and want no extra call. |

[Protect an API](#protect-api) and [Service authorization](#service-auth) show each of them.

## When a change takes effect

A change to a role, a policy or a member counts at once inside Auth. An access token that your app already has keeps its permissions until it expires, 15 minutes by default. Where that is too long, ask Auth with [introspection](#protect-api).

Changing who may do what asks for your second factor, and every change is in the audit log.
