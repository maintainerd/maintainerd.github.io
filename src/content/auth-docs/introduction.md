# Auth documentation

Maintainerd Auth gives your apps one place for users, sign-in and permissions. You run it on your own server, in one container, and it is free and open source.

These guides are for version 0.2.2.

## Where to start

| You want to | Read |
|---|---|
| Try it on your computer | [Quick start](#quickstart) |
| Let people sign in to your app | [Connect your app](#external-app-setup) |
| Protect your own API | [Protect an API](#protect-api) |
| Run it for real users | [Deployment](#deployment) |
| Know what it can do | [Features](#feature-inventory) |
| Understand the words | [The words we use](#identity-types) |

## What you get

**The console** is where you and your team set things up: applications, people, roles, sign-in providers, security rules, and the look of it all.

**The sign-in pages** are what your users see. They cover signing in and up, second factors, forgotten passwords, and the account pages where people look after themselves.

**The API** does everything the console does, and speaks OAuth 2.0 and OpenID Connect to your apps. The [API reference](/services/auth/api/) has every endpoint.

## How your app uses it

1. Somebody opens your app and chooses to sign in.
2. Your app sends the browser to the sign-in page of Auth.
3. Auth checks who it is: password, passkey, Google, a second factor, whatever you allow.
4. The browser returns to your app with tokens that say who it is and what they may do.

Your app never sees a password.

## The first hour

1. Run the [quick start](#quickstart) and create your company.
2. Set up [email delivery](#messaging), so invitations and password resets arrive.
3. [Connect your app](#external-app-setup).
4. Give it your [logo and colors](#branding).
5. Connect [Google or another provider](#identity-providers), if you want one.
6. Look through the [security rules](#security). They start with safe values.
7. Invite a colleague and give them a [role](#authorization-model).

## Not there yet

SCIM, LDAP, being the SAML provider for other apps, FAPI 2.0, and an audit by an independent company. The [release notes](https://github.com/maintainerd/maintainerd-auth/releases) list the known limits of each version.

## Help

Something is wrong or missing? [Open an issue](https://github.com/maintainerd/maintainerd-auth/issues). For a security problem, use the [private form](https://github.com/maintainerd/maintainerd-auth/blob/main/SECURITY.md) instead.
