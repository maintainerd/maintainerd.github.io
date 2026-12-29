# The words we use

A few words come back on every page. Knowing them makes the rest easy.

| Word | What it is | Example |
|---|---|---|
| Tenant | A company or product with its own people, applications, look and rules. Nothing is shared between two tenants. | Acme |
| User | A person with an account in one tenant. | Jane at Acme |
| Member | A user who helps to run the tenant. | Jane, who is an admin of Acme |
| Application, or client | An app that lets people sign in with Auth, or a service that signs in by itself. | The web shop |
| Identity provider | A place where people prove who they are: Auth itself, or Google, Microsoft or your company's own system. | Sign in with Google |
| Role | A list of permissions with a name. | Support |
| Session | One sign-in on one device. | Jane's laptop, since this morning |

## The first tenant is special

Setup creates the first tenant. It owns the installation: its administrators can create other tenants and choose their owners. It cannot be renamed or deleted, and nobody can sign up for it by default.

Every other tenant is on its own. Its owner and admins see nothing of the others.

One tenant is enough for one company. Use more when you run Auth for several customers, or when two products should not share their people.

## A user belongs to one tenant

The same email can have an account in two tenants. These are two different people for Auth, with two passwords and two sets of roles.

In your own database, remember people by the `sub` in the token. Emails and usernames can change, and are not the same in every tenant.

## A member is a user with a task

Everybody who uses your app is a user. Only the few who run the tenant are members: one owner, any number of admins, and members who can do what their roles allow. See [Tenants and members](#tenants-members).

## One person, several ways to sign in

A user can have a password, a passkey and a connected Google account at the same time. All of them lead to the same account, with the same roles.
