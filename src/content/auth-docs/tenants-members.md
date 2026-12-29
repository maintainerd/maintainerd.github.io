# Tenants and members

A tenant is a company or product with its own people, applications, look and rules. Members are the people who run it.

## Create a tenant

Only administrators of the first tenant can create others. In the console, open **Tenants** and create one. The form has two steps.

**About.** The display name is what people see. The name is part of the addresses, so it can have only lowercase letters, numbers and `-`. The form fills it in for you. For `acme`, the addresses become:

| What | Address |
|---|---|
| Console | `https://acme.console.auth.example.com` |
| Sign-in page | `https://acme.identity.auth.example.com` |

These addresses need [DNS and certificates](#surfaces-hostnames) with a wildcard.

**First owner.** Invite somebody by email, choose somebody who has an account, or decide later. A tenant without an owner stays pending, and nobody can sign in. It becomes active when the owner accepts the invitation.

A new tenant is ready to use: it has its roles, a sign-in page, message templates, a theme and safe security settings. [System defaults](#system-defaults) lists them.

## Who may do what

| | Owner | Admin | Member |
|---|:---:|:---:|:---:|
| Use the console for users, applications and settings | Yes | Yes | What their roles allow |
| Invite and remove members | Yes | Yes | No |
| Invite an admin, or change what somebody is | Yes | No | No |
| Rename or deactivate the tenant | Yes | No | No |
| Give the tenant to another owner | Yes | No | No |
| Delete the tenant | Yes | No | No |

A tenant has exactly one owner.

## Bring somebody in

Open the tenant and its **Members** tab.

- **Invite** sends an email. The person makes an account in this tenant and becomes a member when they accept.
- **Add Member** makes an existing user of the tenant a member.

Removing a member closes their account in this tenant and ends its sessions. To let them back in as a normal user, activate the account on the **Users** page.

## Give the tenant to somebody else

The owner chooses another active member under **Transfer Ownership**. The old owner becomes a normal member.

If the owner is gone, an administrator of the first tenant can choose a new one. They have to give a reason, which is kept, and the old owner is told.

## Status

| Status | What it means | Who sets it |
|---|---|---|
| Pending | Waiting for its first owner. | Auth |
| Active | Works normally. | The owner, or the first tenant |
| Inactive | Closed. Nobody can sign in, and all sessions end. | The owner, or the first tenant |
| Suspended | Closed by the people who run the installation. The tenant cannot open itself again. | Only the first tenant |

The first tenant can never be closed.

## Delete a tenant

The owner types the name of the tenant to confirm. It stops working at once. Its data is erased after 30 days, and nobody else can use the name before that.

## Settings of a tenant

Open **Settings** in the console.

| Setting | What it does |
|---|---|
| Rate limits | How many requests the tenant may send. |
| Audit | What is recorded, and how long it is kept. |
| Maintenance | Closes the sign-in for a while and says so. People who may change this setting still get into the console. |

Security rules are under **Security**, and messages under **Messaging**.

Most changes on this page ask for your [second factor](#mfa) first, and all of them are in the audit log.

## If something goes wrong

| What you see | Why |
|---|---|
| The addresses of a new tenant do not open | The wildcard for DNS or the certificate is missing. |
| "This tenant name is reserved" | It is used by the platform, or it was released less than 30 days ago. |
| The invitation did not arrive | Email is not set up for this tenant or the first one. |
| A member sees an empty console | They are a member without roles. Give them a role, or make them an admin. |
