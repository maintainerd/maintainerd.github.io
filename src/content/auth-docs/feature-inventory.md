# Features

Everything that Auth can do in version 0.2.3.

## Signing in

- Email and password
- Passkeys and security keys
- A link by email, or a code by SMS
- Google, Microsoft, GitHub, GitLab, LinkedIn, Facebook, X, Auth0 and Amazon Cognito
- Any provider that speaks SAML 2.0, and other installations of Maintainerd Auth
- The right company login by email domain
- One sign-in for all your apps, and signing out of all of them

[Signing in and signing up](#login-registration), [Sign-in providers](#identity-providers)

## Second factor

- Authenticator app, passkey, email code, SMS code and backup codes
- Optional or required, for the tenant or for one application
- Devices that are trusted for some days
- A second check before sensitive actions
- Reset by an administrator

[Second factor and step-up](#mfa)

## Signing up

- Open, by invitation, or closed
- Sign-up links that give certain roles
- Confirming the email or phone number
- Allowed and blocked email domains
- The same answer for a known and an unknown email

[Registration flows](#registration-flows), [Users and invitations](#users-invites)

## Accounts

- Profile with picture, email, username, phone and password
- Several profiles for one account
- Sessions and trusted devices, with sign-out everywhere
- Connected accounts
- Consents, and a download of all personal data
- Deleting the account, with some days to change your mind

[Account pages](#account)

## OAuth 2.0 and OpenID Connect

- Authorization code with PKCE, refresh tokens that change every time, client credentials
- Device sign-in for televisions and command lines
- Token exchange, also to act for a user, and for the tokens of a connected provider
- Approval on another device (CIBA)
- Pushed requests (PAR) and tokens bound to a key (DPoP)
- Client secret, private key JWT and client secret JWT
- Introspection, revocation, discovery and public keys
- Sign-out from the app, back-channel and front-channel
- Apps that register themselves (RFC 7591)

[OAuth and OpenID Connect](#oauth-oidc)

## Permissions

- Roles and permissions, also for your own APIs
- Policies for people and services, with a history of every change
- One question that answers "may they do this?"
- Services with their own identity, also without a secret
- Nobody can give away what they do not have

[Authorization model](#authorization-model), [Policies](#policies)

## Many companies

- Any number of tenants, each with its own people, apps, rules, look and addresses
- One owner, and admins and members beside them
- Changing the owner, and recovering a tenant without one
- Suspending and deleting a tenant

[Tenants and members](#tenants-members)

## Your look

- Themes with a live preview, for the sign-in pages, the account pages and the console
- Your logo for light and dark, tab icon and pictures
- A theme and logo for one application
- Your own texts for emails and SMS

[Branding and templates](#branding)

## Protection

- Rules for passwords, with a check against known leaks
- Lockout after wrong tries, and limits for each address
- Allowed and blocked internet addresses
- An email to the person when a new device signs in, and warnings about impossible journeys
- Secrets encrypted in the database, and signing keys that change by themselves
- Closing an account ends all its sessions at once

[Security controls](#security)

## Knowing what happened

- A sign-in log, with export
- An audit log of every change, with the value before and after
- Signed webhooks with retries, and events over RabbitMQ
- Metrics for Prometheus, and traces and logs over OpenTelemetry

[Logs](#audit), [Events and webhooks](#events-webhooks), [Observability](#observability)

## Running it

- One container with the server, the console and the sign-in pages
- PostgreSQL and Redis, nothing else
- Secrets from files, AWS, Azure, Google Cloud or Vault
- Several copies at the same time, and updates without a break
- A REST API for everything, and gRPC for services
- A light and a dark console, usable with the keyboard alone and on a phone

[Deployment](#deployment), [Architecture](#architecture)
