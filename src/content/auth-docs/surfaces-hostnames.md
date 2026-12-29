# Hostnames and tenant addresses

Auth has four addresses. Choose them well, because apps, cookies and passkeys depend on them.

## The four addresses

| Setting | Example | What is there | Port |
|---|---|---|---|
| `APP_FRONTEND_IDENTITY_HOSTNAME` | `https://identity.auth.example.com` | The sign-in and account pages | 3001 |
| `APP_PUBLIC_HOSTNAME` | `https://identity-api.auth.example.com` | The public API. This is the issuer. | 8081 |
| `APP_FRONTEND_CONSOLE_HOSTNAME` | `https://console.auth.example.com` | The console | 3000 |
| `APP_PRIVATE_HOSTNAME` | `https://console-api.auth.example.com` | The management API | 8080 |

Write them with `https://` and without a path. The first two are for everybody, and the others for your team.

Port 8082, with health and metrics, has no public address.

## Addresses of tenants

The first tenant uses the addresses above. Every other one gets its short name in front:

| Tenant | Sign-in page | Console |
|---|---|---|
| The first | `identity.auth.example.com` | `console.auth.example.com` |
| `acme` | `acme.identity.auth.example.com` | `acme.console.auth.example.com` |

Auth finds the tenant from this address. So your proxy must pass the original host name, and never replace it.

Only one name can stand in front. `dev.acme.identity.auth.example.com` does not work.

For this you need DNS records and certificates for `*.identity.auth.example.com` and `*.console.auth.example.com`. See [Deployment](#deployment).

The public API has only one address for all tenants. There, the application in the request tells which tenant it is.

## The issuer

`APP_PUBLIC_HOSTNAME` is written into every token as `iss`, and every app compares it. So:

- Choose it once. If you change it, every app must be changed on the same day.
- It is never the address of the sign-in page.
- It does not change when you connect a new app.

## Addresses of your apps

Your apps have their own domains. They belong to the [application](#clients) in the console, not here.

| Entry | Example | For |
|---|---|---|
| Return address | `https://shop.example.com/callback` | Where people come back after signing in. It must match exactly. |
| Address after signing out | `https://shop.example.com` | Where they go then |
| Allowed web address | `https://shop.example.com` | Browser apps that call the API directly (CORS) |

## Cookies

A session belongs to one address. If somebody signs in at `identity.auth.example.com`, the console does not see it and sends them there once.

With `COOKIE_DOMAIN=auth.example.com`, all addresses under it share one session. Do this only when every address under that domain is yours. Your apps never share this cookie. They get tokens.

## Passkeys

A passkey belongs to a domain and works only there. Set the shared part of your addresses before the first person creates one:

```env
WEBAUTHN_RP_ID=auth.example.com
```

Then a passkey works on the sign-in page, in the console and for every tenant.

- **You cannot change it later** without losing all passkeys.
- Passkeys need a real domain or `localhost`. With an IP address or a name without a dot, they are off. Everything else works.

## If something goes wrong

| What you see | What to do |
|---|---|
| "Tenant not found" | The proxy must pass the original host name. Check the spelling of the tenant. |
| A warning about the certificate for a tenant | The certificate does not cover `*.identity.auth.example.com`. |
| An app says the issuer is wrong | Use the value of `APP_PUBLIC_HOSTNAME`, not the sign-in page. |
| Passkeys are not offered | Check `WEBAUTHN_RP_ID`, and that you do not use an IP address. |
| Signed in, but asked again in the console | That is normal without `COOKIE_DOMAIN`. |
