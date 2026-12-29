# OAuth and OpenID Connect

The standards behind signing in. Your library does most of this for you. Read this page to choose a flow, or to find out why something was refused.

Auth is an OAuth 2.0 authorization server and an OpenID Connect provider. Both follow the current security advice (RFC 9700). The official test suite of the OpenID Foundation runs against it [every night](https://github.com/maintainerd/maintainerd-auth/blob/main/docs/operations/conformance.md).

## The issuer

Your app needs one address, the issuer. It is the value of `APP_PUBLIC_HOSTNAME`:

```text
https://identity-api.auth.example.com
```

Everything else is published there:

| What | Address |
|---|---|
| All settings | `/.well-known/openid-configuration` |
| Public keys | `/.well-known/jwks.json` |

The sign-in page has another address, `https://identity.auth.example.com`. It is never the issuer.

## Choose a flow

| You have | Flow | Grant type |
|---|---|---|
| A person with a browser | Authorization code with PKCE | `authorization_code` |
| A person who is already signed in | Refresh | `refresh_token` |
| A service or job, nobody there | Client credentials | `client_credentials` |
| A television or a command line | Device code | `urn:ietf:params:oauth:grant-type:device_code` |
| A person who approves on another device | CIBA, by polling | `urn:openid:params:grant-type:ciba` |
| A token that you want to exchange for another | Token exchange | `urn:ietf:params:oauth:grant-type:token-exchange` |

An application can only use the flows you allowed for it. The old implicit and password flows do not exist here.

## The sign-in request

| Parameter | What it does |
|---|---|
| `client_id`, `redirect_uri`, `response_type=code` | Required. The return address must match exactly. |
| `scope` | Contains `openid`. Add `profile`, `email`, `phone`, `address` or `offline_access`. |
| `state` | Required. Your app checks that the same value comes back. |
| `nonce` | Comes back in the ID token. |
| `code_challenge`, `code_challenge_method=S256` | PKCE. Required unless the tenant switched it off, and always for apps without a secret. |
| `audience` or `resource` | The API that the access token is for. |
| `prompt` | `none` for a silent check, `login` to sign in again, `consent` to ask again. |
| `max_age` | Sign in again if the last time is longer ago, in seconds. |
| `acr_values=2` | Ask for a second factor. |
| `login_hint` | Fills in the email. |
| `idp_hint` | Goes straight to one [provider](#identity-providers). |
| `screen_hint` | Opens the sign-up page first. |
| `registration_flow` | Uses one [registration flow](#registration-flows). |
| `ui_locales` | The language of the page. |
| `dpop_jkt` | Binds the code to a key. |

With PAR, your server sends these values to Auth first and gets a short `request_uri` for the browser. Signed request objects (`request`) are not supported.

## The tokens

| Token | Who reads it | What is in it |
|---|---|---|
| ID token | Your app | Who signed in, when and how |
| Access token | Your API | Who it is, for which API, and their permissions |
| Refresh token | Only Auth | Nothing you can read |

Codes live for 10 minutes and work once. The rest is under [Tokens and sessions](#tokens-sessions).

### What is in an access token

| Claim | Meaning |
|---|---|
| `iss` | The issuer |
| `aud` | The API, or the application itself when no API was asked for |
| `sub` | The person, or the service |
| `client_id` | The application |
| `tenant_id` | The tenant |
| `permissions` | What they may do in this API |
| `sid` | The session |
| `acr`, `amr`, `auth_time` | How strong the sign-in was, how it was done, and when |
| `svc` | The service, for a machine that acts as one |
| `act` | The service that acts for the person, after a token exchange |

The person's `sub` is different for every application, so two apps cannot compare their users.

## Which personal data an app gets

| Scope | Claims |
|---|---|
| `profile` | `name`, `given_name`, `family_name`, `middle_name`, `preferred_username`, `picture`, `birthdate`, `gender`, `zoneinfo`, `locale`, `updated_at` |
| `email` | `email`, `email_verified` |
| `phone` | `phone_number`, `phone_number_verified` |
| `address` | `address` |

They are in the ID token and at the userinfo address.

## Device sign-in

1. The device asks for a code and shows it, with the address of the page.
2. The person opens the page on a phone, signs in and types the code.
3. The page shows which app wants what. The person approves.
4. The device, which kept asking, gets its tokens.

The code works for 15 minutes.

## Exchange a token

| You want to | Send |
|---|---|
| Act for a person in another service | The token of the person as `subject_token`, and the token of your service as `actor_token` |
| Use the token of a connected provider | That token as `subject_token`, and the identifier of the provider as `subject_issuer`. The provider must allow it. |
| Sign in a program without a secret | Its platform token. See [Workload identity](#workload-identity). |

The new token never lasts longer than the old one and never allows more.

## Prove that the app is real

| Method | How |
|---|---|
| `client_secret_basic`, `client_secret_post` | The app sends its secret. |
| `private_key_jwt` | The app signs with its own key. Nothing secret is sent. |
| `client_secret_jwt` | The app signs with its secret. |
| `none` | For apps without a secret. PKCE protects them. |

Certificates (`tls_client_auth`) are not supported for signing in an app.

## Sign out

- **From your app:** send the browser to the end-session address with `id_token_hint` and `post_logout_redirect_uri`.
- **Told by Auth:** register a back-channel logout address. Auth calls it when the session ends, also when an administrator closes the account.
- **In the browser:** a front-channel logout address is loaded in the background.

## If something is refused

| Error | Why |
|---|---|
| `invalid_request` | A value is missing or wrong. The text says which one. |
| `invalid_client` | The app is unknown, or its proof is wrong. |
| `unauthorized_client` | The app may not use this flow. |
| `invalid_grant` | The code or refresh token is used, too old, or belongs to another app. |
| `invalid_scope` | The app may not ask for this scope. |
| `invalid_target` | The app is not connected to that API. |
| `login_required`, `consent_required`, `interaction_required` | A silent check found that somebody has to do something. Send the person to the page. |
| `use_dpop_nonce` | Try again with the nonce from the answer. |

The exact requests and answers are in the [API reference](/services/auth/api/oauth-oidc/).
