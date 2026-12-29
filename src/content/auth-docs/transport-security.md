# Transport security

What is encrypted on the way, and what you have to do for it.

## Browsers and apps

Auth itself speaks plain HTTP. Your proxy adds HTTPS in front, as shown under [Deployment](#deployment). It must send `X-Forwarded-Proto: https`, or cookies are not set.

In production, Auth also tells browsers to use only HTTPS from then on (HSTS), and `COOKIE_SECURE=false` is refused.

## To the database and others

| Connection | Setting |
|---|---|
| PostgreSQL | `DB_SSLMODE=verify-full` |
| Redis | An address with `rediss://` |
| RabbitMQ | An address with `amqps://` |
| Vault | HTTPS, required in production |
| Mail server | TLS or SSL, in the console |

## gRPC

| Setting | What it does |
|---|---|
| `GRPC_TLS_CERT_FILE`, `GRPC_TLS_KEY_FILE` | The certificate of the server. Required in production. |
| `GRPC_CLIENT_CA_FILE` | Who may issue certificates for callers |
| `GRPC_REQUIRE_MTLS=true` | Callers must show such a certificate |

With `CONTROL_PLANE_ENABLED=true`, all of this is required and cannot be turned off.

An application can also be tied to one certificate. Then its token is useless without it.

## Tokens that cannot be stolen

A normal token works for whoever has it. With DPoP, it is bound to a key that never leaves the app, and each request proves that the app still has the key.

1. In the [application](#clients), require DPoP.
2. Use a library that supports it.
3. The app then sends `Authorization: DPoP <token>` with a proof.

Refresh tokens are bound too. DPoP works over HTTP only, not over gRPC.
