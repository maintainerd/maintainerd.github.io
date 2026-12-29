# Troubleshooting

Find what you see, and what to do about it. Most guides also have such a table at their end.

## Look here first

1. **The [sign-in log](#audit)** in the console says why a sign-in failed. The person only sees a general message, so that nobody can find out who has an account.
2. **The server log:** `docker logs auth --since 30m`, or `kubectl logs deployment/maintainerd-auth --since=30m`
3. **The health:** `curl https://identity-api.auth.example.com/readyz`. Anything but `200` means that PostgreSQL, Redis or the keys are missing.

Every answer has a request ID in the header `X-Request-ID`. Search the server log for it.

## Auth does not start

The last lines of the log name the reason.

| The log says something about | What to do |
|---|---|
| A missing variable | Set it. The required ones are under [Environment variables](#environment). |
| `APP_ENCRYPTION_KEY` | It must be 32 bytes. In production, use the form `base64:...`. See [Secrets and keys](#secrets). |
| `DB_SSLMODE` | Production needs an encrypted connection. Use `verify-full`. |
| `TRUST_ALL_PROXIES` | Not allowed in production. Set `TRUSTED_PROXY_CIDRS`. |
| `JWT_PRIVATE_KEY` or the key ID | The two parts must belong together, and a new key needs a new `JWT_KEY_ID`. |
| "Permission denied" for a file | User 65532 must be able to read it. |
| "requires a fresh database" | The database is from version 0.1.0. Start with an empty one. |
| "applied but this build does not know it" | A newer version was here before. Use that version, or set `MIGRATE_ON_BOOT=false` to go back. |
| "applied with different SQL" | The database was changed by a build that is not a release. Use the right version, or restore a backup. |

## Signing in

| What you see | What to do |
|---|---|
| "502 Bad Gateway" right after signing in | The proxy must allow response headers of 16 KB. See [Deployment](#deployment). |
| Back at the sign-in page again and again | The browser drops the cookie. Use HTTPS, and let the proxy send `X-Forwarded-Proto: https`. |
| "Tenant not found" | Check the address. The proxy must pass the original host name. |
| "This tenant is not available" | It is suspended, or the [setup](#setup) was not finished. |
| "Too many requests" for everybody | Without `TRUSTED_PROXY_CIDRS`, all visitors look like one. |
| "Too many requests" for a school or office | They share one address. Raise the [limits](#environment). |
| The account is locked | Wait, or open the person in the console and choose **Unlock**. |
| The code from the authenticator app is wrong | The clock of the phone or the server is off. |
| "Temporarily unavailable" | Redis does not answer. |
| Google or another provider ends with an error | See the table under [Sign-in providers](#identity-providers). |
| Passkeys are not offered | Check `WEBAUTHN_RP_ID`. They do not work with an IP address. |

## Nobody gets in any more

An administrator can always reach maintenance mode and limits, and cannot block their own address. If it happened anyway, turn both off in the database. Replace `acme` with the short name of the tenant:

```sql
UPDATE tenant_settings
   SET maintenance_config = maintenance_config || '{"enabled": false}',
       rate_limit_config  = rate_limit_config  || '{"enabled": false}'
 WHERE tenant_id = (SELECT tenant_id FROM tenants WHERE name = 'acme');

UPDATE ip_restriction_rules SET status = 'inactive'
 WHERE tenant_id = (SELECT tenant_id FROM tenants WHERE name = 'acme');
```

**The owner lost the second factor:** a backup code gets them in. Without one, an administrator of the first tenant can [make another member the owner](#tenants-members). For the first tenant itself, the [operator runbook](https://github.com/maintainerd/maintainerd-auth/blob/main/docs/operations/operator-runbook.md) has the steps.

## Signing up and messages

| What you see | What to do |
|---|---|
| No link to sign up | It is off for the tenant or for the application. |
| The email address is refused | Look at the allowed and blocked domains under [Security](#security). |
| No email arrives | Look into the spam folder, then into the server log. It has the answer of the mail service. |
| A mail server in your own network is refused | Allow it with `OUTBOUND_ALLOWED_HOSTS`. |
| No text message arrives | Check the number with country code, the credit at the SMS service, and the daily limit. |

## Your app

| What you see | What to do |
|---|---|
| "Redirect URI mismatch" | The address must be the same to the last sign, also the `/` at the end. |
| `invalid_client` | Wrong client ID or secret, or the app sends the secret in another way than you set. |
| `invalid_grant` | The code is used or older than 10 minutes, or the refresh token was used twice. |
| The issuer is wrong | Use `APP_PUBLIC_HOSTNAME`, not the address of the sign-in page. |
| The browser says CORS | Add the address of your app to the [application](#clients). |
| Your API refuses every token | Compare `iss` and `aud`. Ask for a token for your API with `audience`. See [Protect an API](#protect-api). |
| A new role has no effect | The old token is still in use. It ends after 15 minutes. |

## The console

| What you see | What to do |
|---|---|
| A page is missing in the menu | Your role does not allow it. |
| "You do not have access" | You have no role in this tenant. Somebody has to invite you. |
| It keeps asking for your second factor | That is meant for sensitive changes. It is good for 5 minutes. |
| You cannot give somebody a role | It contains more than you may do yourself. |

## Events and webhooks

| What you see | What to do |
|---|---|
| Nothing arrives | Open the webhook and look at **Deliveries**. It shows each try and its answer. |
| The same event arrives twice | That can happen. Remember the ID of the event, and ignore it the second time. |
| The signature is wrong | Check it against the exact text you received, before you read it as JSON. |
| The webhook was turned off | It failed too often. Repair it and turn it on again. |
| An address in your own network is refused | Allow it with `OUTBOUND_ALLOWED_HOSTS`. |

## What the numbers mean

| Status | Meaning |
|---|---|
| `400` | Something in the request is wrong. The answer names the field. |
| `401` | Not signed in, or the token is too old or wrong |
| `403` | Signed in, but not allowed. With `step_up_required`, confirm with the second factor. |
| `404` | It does not exist, or not in your tenant |
| `409` | It exists already, or its state does not allow this |
| `413` | Too big |
| `429` | Too many requests. Wait as long as `Retry-After` says. |
| `503` | PostgreSQL or Redis is missing, or the tenant is in maintenance |

## Ask for help

[Open an issue](https://github.com/maintainerd/maintainerd-auth/issues) with the version, what you did, what you expected, what happened, and the log lines around it.

**Leave out** passwords, tokens, codes, secrets and keys. If it is about security, use the [private form](https://github.com/maintainerd/maintainerd-auth/blob/main/SECURITY.md).
