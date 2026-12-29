# Connect your app

Let people sign in to your app with Auth, and give your API tokens it can trust. Any library that speaks OpenID Connect works, so you write little code and no passwords ever pass through your app.

## Choose your guide

| You are building | Guide |
|---|---|
| An app that runs in the browser: React, Vue, Svelte | [Single-page app](#spa) |
| A website with its own server: Next.js, Rails, Django, Spring | [Web app with a server](#web-app) |
| An app for iOS, Android or the desktop | [Mobile and desktop app](#native) |
| A service or job that nobody signs in to | [Service or job without a user](#m2m) |
| An API that receives the tokens | [Protect an API](#protect-api) |

This page explains what they have in common.

## 1. Create the application

In the console, open **Applications** and create one. The first step asks what you are building. Auth fills in the safe settings for it, asks where people return to after signing in, and ends with the lines to paste into your app.

You need to know three of the values:

| Value | What it is |
|---|---|
| Issuer | The address of your Auth installation, from `APP_PUBLIC_HOSTNAME`. For example `https://identity-api.auth.example.com`. It is **not** the address of the sign-in page. |
| Client ID | The public name of your app. It may be seen by anybody. |
| Client secret | The password of your app. Only apps with a server have one. It is shown once. |

Your library finds everything else at `<issuer>/.well-known/openid-configuration`.

## 2. Say where people return to

Add every return address (redirect URI) exactly as your app sends it. `https://app.example.com/callback` and `https://app.example.com/callback/` are two different addresses. The only exception is `http://127.0.0.1` for desktop apps, where any port is fine.

A browser app may call Auth from the address of its return addresses, so you do not have to set up CORS. Add a CORS origin only for another address that has no return address.

Add the address people see after signing out, too.

## 3. Sign somebody in

Your library sends the browser to the sign-in page and gets a code back, which it exchanges for tokens. The request looks like this:

```text
https://identity.auth.example.com/oauth/authorize
  ?response_type=code
  &client_id=…
  &redirect_uri=https://app.example.com/callback
  &scope=openid profile email offline_access
  &code_challenge=…&code_challenge_method=S256
  &state=…&nonce=…
```

- `profile`, `email`, `phone` and `address` decide what your app learns about the person.
- `offline_access` gives you a refresh token, so people stay signed in.
- The code challenge (PKCE) is required. Every current library adds it for you.

## 4. Call your own API

Without more information, the access token is only good for your app itself. To call your API:

1. [Create the API](#resources) and its permissions, and give the permissions to people through roles.
2. Connect the application to the API, on the **APIs** tab of the application.
3. Add `audience=<identifier of the API>` to the sign-in request.

The access token then names your API in `aud`, and the permissions of the person in `permissions`.

If the application asks people for their consent, which is the default, also ask for the permissions as scopes, for example `scope=openid orders:read`, and allow these scopes in the application. The token then holds only what the person agreed to.

## 5. Refresh and sign out

Each refresh returns a new refresh token and uses up the old one. Always keep the newest, and refresh from one place only. Using an old one again ends the session, because it looks like a stolen token.

To sign out, send the browser to the end-session address with `id_token_hint` and `post_logout_redirect_uri`. Your library has a function for it. Your app can also be told when somebody signs out elsewhere: register a back-channel logout address in the application.

## Apps of another tenant

Your first tenant signs in at `https://identity.auth.example.com`. A further tenant, such as `acme`, has its own page at `https://acme.identity.auth.example.com`. The issuer and all other addresses stay the same.

Auth sends the browser on to the right page by itself. Only silent sign-in (`prompt=none`) and pushed requests (PAR) cannot be sent on; for these, set the address of the tenant in your library. The guides above show how.

## If something goes wrong

| What you see | Why |
|---|---|
| The issuer does not match | Your library was given the address of the sign-in page. Use the issuer. |
| The return address is refused | It is not registered in exactly the same way. |
| The browser blocks the token request (CORS) | The page runs on an address that is not a return address or CORS origin of the application. |
| `client_id is not registered for the tenant of this login host` | A silent or pushed request went to the page of another tenant. |
| `invalid_target` | The application is not connected to that API, or the API is switched off. |
| `invalid_grant` while refreshing | The refresh token was used before, or the session ended. |
| Your API answers 401 right after signing in | No `audience` was sent. |
