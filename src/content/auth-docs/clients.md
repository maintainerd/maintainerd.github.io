# Applications and clients

An application is anything that lets people sign in with Auth, or that signs in by itself: a website, a mobile app, a job that runs at night. The protocol calls it a client.

Create one for every app. Two apps with one entry share their addresses, look and secret, and you cannot close one without the other.

## Create an application

In the console, open **Applications** and create one. The form goes step by step:

1. **What are you building?** This decides the safe settings.
2. **Name** and, if you like, a logo.
3. **Where do people return to** after signing in and after signing out?
4. **How do they sign in?** Choose the providers this app may use.
5. At the end, you get the lines to paste into your app. The secret is shown only here.

| You are building | Type | Has a secret |
|---|---|:---:|
| A website with its own server | Traditional web | Yes |
| An app that runs in the browser | Single page app | No |
| An app for a phone or computer | Native mobile | No |
| A service or job that nobody signs in to | Machine to machine | Yes |

An app in a browser or on a phone cannot keep a secret, because everybody can look into it. It uses PKCE instead, which every current library does by itself.

[Connect your app](#external-app-setup) continues from here, with code for each type.

## The page of an application

| Tab | What you find there |
|---|---|
| Overview | Name, look, status, and the lines to paste into your app |
| Identity Providers | The ways to sign in to this app |
| Credentials | Client ID and secret |
| OAuth & Tokens | What the app may ask for, and how long tokens live |
| URIs & Origins | Where people return to |
| API Permissions | The APIs that the app may call |
| Roles | What the app itself may do, when it works without a person |
| Metadata | Your own data about the app |

## Addresses

| Address | What it is for |
|---|---|
| Redirect URI | Where people return to after signing in. It must match exactly, up to the last `/`. |
| Allowed logout URL | Where they may return to after signing out. |
| Allowed web origin | Only for a page on another address that calls Auth from the browser. The addresses of the redirect URIs are allowed already. |

Wildcards are not possible. A code that lands on a wrong address could let somebody else in.

## The secret

Auth keeps only a fingerprint of the secret, so nobody can look it up later. If you lost it, or it may have leaked, use **Rotate Secret** on the **Credentials** tab. The old one keeps working for 24 hours, so you can change your app without a break.

Instead of a secret, an app can prove itself with a key of its own (`private_key_jwt`). Then nothing secret ever travels to Auth. Enter the public key, or the address where your app publishes it.

## Tokens and sessions

Leave these fields empty to follow the rules of the tenant. Fill them in when this app needs something else, for example shorter sessions for an admin tool.

You can also require a second factor for this app alone, with **Required Auth Level**.

[Tokens and sessions](#tokens-sessions) explains the defaults.

## Consent

By default, people see what an app wants to know about them, and agree once. Switch it off for your own apps, where the question makes no sense. Keep it on for apps of other companies.

People see and withdraw what they agreed to on their account page.

## Call an API

On the **API Permissions** tab, add the APIs that this app may call. Without it, a request for a token of that API fails with `invalid_target`.

## Its own look

Choose a theme for the application, and upload its logo. The logo is shown when people sign in to this app and when they agree to share data with it. See [Branding](#branding).

## Apps that register themselves

Some tools, such as AI assistants, register by themselves (RFC 7591). They are marked **Self-registered** in the list. Look at them now and then, and remove what you do not know.

## Close an application

Set it to inactive to stop all sign-ins at once and keep its settings. Deleting cannot be undone.

Every change asks for your second factor and is in the audit log.

## If something goes wrong

| What you see | Why |
|---|---|
| The return address is refused | It differs from the registered one, often only by `/` at the end or `http` instead of `https`. |
| A provider has no button | It is not connected on the **Identity Providers** tab, or not active. |
| The browser blocks a request (CORS) | The page runs on an address that is not registered. |
| The app asks for a secret but there is none | The type is single page app or native mobile. These have no secret. |
| `invalid_client` | The secret is wrong, or the app sends it in another way than the one chosen under **OAuth & Tokens**. |
