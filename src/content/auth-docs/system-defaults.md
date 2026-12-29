# What a new tenant starts with

A new [tenant](#tenants-members) works at once. Auth creates this for each one:

| Created | Notes |
|---|---|
| The role `super-admin` | Every permission. The owner has it. |
| The role `registered` | For everybody: look after your own account |
| The built-in sign-in | Email and password |
| Applications for the console and the account pages | You cannot delete them. |
| The service and API of Auth itself, with its permissions | What roles in the console are made of |
| A sign-up link for the owner | Used by the invitation |
| [Security rules](#security) | The safe values listed there |
| [Email and SMS texts](#branding) | Yours to change |
| A look | With a light and a dark side |
| [Events](#events-webhooks) | The list you can subscribe to |

Entries that Auth needs itself are marked as **System** in the console. You can look at them, but not delete them.

What is **not** there yet: [email delivery](#messaging), other sign-in providers and your applications. Without its own mail settings, a tenant uses those of the first tenant.
