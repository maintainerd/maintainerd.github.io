# Policies

A role says what somebody may do. A policy says it with more detail: which actions, on which resources, and what is never allowed.

You need policies when services call each other, or when a role alone is too coarse. For many apps, [roles and permissions](#authorization-model) are enough.

## What a policy looks like

```json
{
  "version": "v1",
  "statement": [
    {
      "sid": "read-orders",
      "effect": "allow",
      "action": ["orders:read"],
      "resource": ["mrn:orders:acme:*:*"]
    },
    {
      "sid": "never-delete",
      "effect": "deny",
      "action": ["orders:delete"],
      "resource": ["*"]
    }
  ]
}
```

- Without a matching `allow`, the answer is no.
- A matching `deny` always wins.
- `*` stands for anything.
- A resource is written as `mrn:<service>:<tenant>:<project>:<resource>`.
- `sid` is optional. The answer names the statements that decided, so give them a name.

## Attach it

A policy does nothing until it is attached.

| Attach it to | It applies to |
|---|---|
| A service | The service itself, when it calls others. |
| A role | Everybody who has the role. |

You can only attach what you are allowed to do yourself. The page of a policy shows the services and roles that use it, so you see who is affected before you change it.

## Changes and history

Every change keeps the version before it, with who changed it and when. Changing, switching off, attaching and detaching ask for your second factor.

A change works at once: Auth forgets the old rules everywhere. Services that keep a copy of their rules hear about it by a [webhook](#events-webhooks), or fetch the new ones within 30 seconds. [Service authorization](#service-auth) explains both.
