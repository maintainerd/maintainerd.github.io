# Tokens and sessions

A session is one sign-in on one device. Tokens are what an app gets from it. When the session ends, its tokens cannot be renewed.

## The tokens

| Token | What it is for | Lives for |
|---|---|---|
| Access token | Your app sends it to an API. | 15 minutes |
| ID token | Tells your app who signed in. Never send it to an API. | Used once, right after signing in |
| Refresh token | Gets new tokens without asking the person again. Only with the scope `offline_access`. | 30 days, while the session lives |

These are the defaults. Change them for the tenant in the console under **Security**, in **Token Configuration** and **Session Management**, or for one application on its own page.

## Refresh tokens change every time

Each refresh returns a new refresh token, and the old one is done. If your app uses an old one again within 10 seconds, for example from a second tab, it gets `invalid_grant` and nothing else happens. After that, Auth takes it for a stolen token and ends the session with every token of it. So let only one part of your app refresh at a time.

So keep the newest token, and let only one part of your app refresh at a time.

## Sessions

| Rule | Default |
|---|---|
| Ends after no activity for | 30 minutes |
| Ends in any case after | 24 hours |
| Sessions at the same time for one person | 5; the oldest one ends when a sixth begins |

People see their sessions on the account page and can end one, all others, or all. Administrators do the same on the **Sessions** tab of a user.

A session also ends when the password changes or is reset, and when the person signs out.

## Closing an account

When an administrator suspends, deactivates or deletes an account, its sessions and refresh tokens end at once, and the account cannot be used to get new tokens in any way. Apps that registered a back-channel logout address are told.

An access token that is already out is a signed document. An API that only checks the signature accepts it until it expires. Where minutes matter, use [introspection](#protect-api).

## Signing keys

Tokens are signed with RS256, or PS256 if you choose it. The public keys are at `/.well-known/jwks.json`, and every token names its key in `kid`.

You can change keys by hand in the console under **Security** and **Signing Keys**, or let Auth do it every so many days with `SIGNING_KEY_ROTATION_DAYS`. A new key is published an hour before it signs, and an old one stays until no token needs it. [Secrets and keys](#secrets) has the details.

## Bind a token to one app

With DPoP (RFC 9449), a stolen token is worthless without the key of the app that asked for it. An application can require it. See [Transport security](#transport-security).
