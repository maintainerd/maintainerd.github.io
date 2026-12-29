# Protect an API

Your API receives an access token with every request. This guide shows how to check it, and how to decide what the caller may do.

## 1. Tell Auth about your API

In the console, under **APIs & Resources**:

1. Create the service, then the [API](#resources) under it. Its **identifier** is an `https://` address you own, such as `https://orders.example.com`, or one that Auth makes for you.
2. Add its permissions, for example `orders:read` and `orders:write`. Name what people do, not how it is built: `invoice:approve` is better than `button:click`.
3. Give the permissions to people through [roles](#authorization-model), or directly to an application that works without a user.
4. Connect every application that calls the API, on its **APIs** tab.

You need four values:

| Value | Where it comes from |
|---|---|
| Issuer | `APP_PUBLIC_HOSTNAME`, for example `https://identity-api.auth.example.com` |
| Public keys | `<issuer>/.well-known/jwks.json` |
| Audience | The identifier of your API |
| Tenant | The UUID of your tenant, as in the `tenant_id` of any of its tokens |

## 2. Check every token

A token is only good when all of this is true:

| Check | Must be |
|---|---|
| Signature | Valid with the key that `kid` names. Accept RS256 and PS256 only. |
| `typ` in the header | `at+jwt`. This keeps ID tokens and refresh tokens out. |
| `iss` | Exactly the issuer. |
| `aud` | The identifier of your API. |
| `tenant_id` | Your tenant. All tenants share one issuer and its keys, so this check keeps the others out. |
| `exp` and `nbf` | Now is between them, with about 30 seconds of tolerance. |

Use a library for it. Reading a token without checking the signature is not a check.

### Node

With [jose](https://github.com/panva/jose):

```ts
import { createRemoteJWKSet, jwtVerify } from 'jose'

const issuer = 'https://identity-api.auth.example.com'
const jwks = createRemoteJWKSet(new URL(`${issuer}/.well-known/jwks.json`))

export async function authenticate(authorization: string | undefined) {
  const token = authorization?.match(/^Bearer (.+)$/)?.[1]
  if (!token) throw new Error('missing bearer token')
  const { payload } = await jwtVerify(token, jwks, {
    issuer,
    audience: '<api identifier>',
    typ: 'at+jwt',
    algorithms: ['RS256', 'PS256'],
    clockTolerance: 30,
  })
  if (payload.tenant_id !== '<tenant uuid>') throw new Error('wrong tenant')
  if (payload.cnf) throw new Error('DPoP-bound token sent as Bearer')
  return payload // decide with payload.permissions
}
```

### Go

With [maintainerd-sdk](https://github.com/maintainerd/maintainerd-sdk):

```go
v, err := auth.NewVerifier(ctx, issuer+"/.well-known/jwks.json", issuer, "<api identifier>")
if err != nil { return err }
v.ExpectedTenant = "<tenant uuid>"

mux.Handle("/orders", v.Middleware(auth.RequirePermission("orders:read", ordersHandler)))
```

## 3. Decide what the caller may do

Look at the `permissions` in the token. Then check that the record belongs to the caller; only your API knows that.

```text
valid token + the permission + the record belongs to this tenant or person = allowed
```

- `sub` is the person. For a service, it is the name of the service or its client ID.
- `client_id` is the app that made the call.
- `scope` is not a list of permissions. Do not decide with it.
- Take the tenant from the token, never from the address or the body of the request.

If a decision needs more than a permission, ask Auth with `POST /authorize` or use the [policies](#policies) of your service. [Service authorization](#service-auth) shows both. When Auth cannot be reached, answer no.

## 4. Answer 401 or 403

| Answer | When | What the app should do |
|---|---|---|
| `401 Unauthorized` | The token is missing, too old, or not for this API. | Refresh, or sign in again. |
| `403 Forbidden` | The token is good, but the caller may not do this. | Say so. Signing in again does not help. |

## 5. When a closed account must stop at once

A token stays valid until it expires, 15 minutes by default, even if the account was closed a minute ago. For most APIs that is fine. Where it is not, ask Auth:

```bash
curl -u "$CLIENT_ID:$CLIENT_SECRET" -d token="$TOKEN" \
  https://identity-api.auth.example.com/api/v1/oauth/introspect
```

The answer is `{"active": false}` for a token that is revoked, too old, or belongs to a closed account. The caller must be an application with a secret, in the same tenant as the token. Create one of the type machine-to-machine for your API.

## Write it down

Log who asked, what for, and what you answered: the tenant, `sub`, `client_id`, the permission and the record. Never log the token itself.

## If something goes wrong

| What you see | Why |
|---|---|
| The audience does not match | The app sent no `audience`, so the token is for the app itself; or it is not connected to this API. |
| The issuer does not match | The check was given the address of the sign-in page. |
| `typ` is refused | The app sent an ID token or a refresh token. |
| The token is good but has no `permissions` | The roles of the person have none for this API; or the app asks for consent and did not ask for the permissions as scopes. |
| An unknown `kid` right after a key change | Your copy of the public keys is old. Fetch them again, at most every few seconds. |
| A changed role does not show | The token was made before the change. It counts from the next refresh on. |
