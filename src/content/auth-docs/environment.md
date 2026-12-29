# Environment variables

Every setting that Auth reads when it starts. Most have a good value already. You need the first two tables, and the rest only when a page tells you.

Things that belong to one company, such as email delivery, password rules or colors, are not here. They are in the console.

## Required

Without these, Auth does not start. It says which one is missing.

| Variable | What it is |
|---|---|
| `APP_PUBLIC_HOSTNAME` | Address of the public API, and the issuer in every token: `https://identity-api.auth.example.com` |
| `APP_PRIVATE_HOSTNAME` | Address of the management API: `https://console-api.auth.example.com` |
| `APP_FRONTEND_IDENTITY_HOSTNAME` | Address of the sign-in page: `https://identity.auth.example.com` |
| `APP_FRONTEND_CONSOLE_HOSTNAME` | Address of the console: `https://console.auth.example.com` |
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_NAME` | Your PostgreSQL |

## Required secrets

These can come from the environment, from files or from a secret store. See [Secrets and keys](#secrets).

| Variable | What it is | How to create it |
|---|---|---|
| `DB_PASSWORD` | Password of PostgreSQL | |
| `APP_ENCRYPTION_KEY` | Encrypts secrets in the database, exactly 32 bytes | `echo "base64:$(openssl rand -base64 32)"` |
| `HMAC_SECRET_KEY` | Signs links in emails | `openssl rand -hex 32` |
| `JWT_PRIVATE_KEY`, `JWT_PUBLIC_KEY` | The first key that signs tokens, in PEM format | See [Secrets and keys](#secrets) |

In production, an encryption key made only of letters and signs you can type is refused, because it is too easy to guess. Use the `base64:` form.

## Application

| Variable | Default | What it does |
|---|---|---|
| `APP_ENV` | `production` | `production` or `development`. Production insists on encrypted connections and safe cookies. |
| `APP_VERSION` | From the image | Only change it for your own builds. |
| `LOG_LEVEL` | `info` | `debug`, `info`, `warn` or `error` |
| `SETUP_BOOTSTRAP_TOKEN` | Empty | Protects the [first setup](#setup). Set it in production. |
| `SHUTDOWN_DELAY_SECONDS` | `0` | Keep answering for some seconds while the load balancer notices the stop. Use 5 to 15 on Kubernetes. |
| `INVITE_TTL_HOURS` | `72` | How long an invitation is valid |
| `GEOIP_DB_PATH` | Empty | File with a MaxMind database, to show the place of a sign-in |

## Ports

| Variable | Default | For |
|---|---|---|
| `MANAGEMENT_PORT` | `8082` | Health and metrics. Never public. |
| `APP_CONSOLE_PORT` | `3000` | The console |
| `APP_IDENTITY_PORT` | `3001` | The sign-in page |

The management API is always on 8080 and the public API on 8081.

## Cookies and browsers

| Variable | Default | What it does |
|---|---|---|
| `COOKIE_SECURE` | `true` | Cookies only over HTTPS. `false` is refused in production. |
| `COOKIE_SAMESITE` | `lax` | Keep `lax`. With `strict`, signing in with Google and others breaks. |
| `COOKIE_DOMAIN` | Empty | Share one session between addresses under this domain. Only for a domain that is fully yours. |
| `CORS_ALLOWED_ORIGINS` | Empty | More web addresses that may call the API. The ones of your [applications](#clients) are allowed already. |
| `WEBAUTHN_RP_ID` | From the public address | The domain that passkeys belong to. See [Hostnames](#surfaces-hostnames). |
| `WEBUI_IMG_SRC_ORIGINS` | `https:` | Where logos may be loaded from. `none` allows only uploaded ones. |

## Behind a proxy

| Variable | Default | What it does |
|---|---|---|
| `TRUSTED_PROXY_CIDRS` | In production, only the server itself | The addresses of your proxy. Without it, every visitor seems to come from the proxy, and limits hit everybody at once. |
| `TRUSTED_PROXY_HOPS` | Empty | How many proxies there are, if the range above also contains visitors |
| `TRUST_ALL_PROXIES` | `false` | For your own computer only. Production does not start with it. |

## Calls to the outside

Auth does not connect to private addresses, so nobody can use it to look into your network. If something you need is inside, allow it here.

| Variable | Example | What it allows |
|---|---|---|
| `OUTBOUND_ALLOWED_HOSTS` | `mail.corp.example,*.idp.corp.example` | Names |
| `OUTBOUND_ALLOWED_CIDRS` | `10.20.0.15/32` | Addresses |

This counts for mail servers, providers, webhooks and key addresses.

## PostgreSQL

| Variable | Default | What it does |
|---|---|---|
| `DB_SSLMODE` | `disable` | Use `verify-full` in production. `disable`, `allow` and `prefer` are refused there. `require` works with a warning. |
| `DB_MAX_OPEN_CONNS` | `25` | Connections for each copy of Auth |
| `DB_MAX_IDLE_CONNS` | `10` | Connections that stay open |
| `DB_CONN_MAX_LIFETIME_SEC` | `300` | When a connection is replaced |
| `DB_STATEMENT_TIMEOUT_MS` | `30000` | When a slow query is stopped |
| `MIGRATE_ON_BOOT` | `true` | Update the database at the start. With `false`, run `auth migrate` yourself first. |
| `MIGRATIONS_VALIDATE` | `strict` | Refuse to start when the database does not fit this version. Do not use `warn` for longer than an investigation. |

## Redis

| Variable | Default | What it does |
|---|---|---|
| `REDIS_ADDR` | `redis-db:6379` | Host and port, or an address that starts with `redis://` or `rediss://` |
| `REDIS_PASSWORD` | Empty | A secret |
| `REDIS_TLS` | `false` | Encrypt the connection |

## Limits

They protect against guessing and overload. Raise one when many people share an internet address, such as a school.

| Variable | Default | Counts |
|---|---|---|
| `PUBLIC_RATE_PER_MINUTE` | `600` | All requests of one address to the public API. One sign-in needs about eight. |
| `AUTH_FAIL_RATE_PER_MINUTE` | `20` | Failed sign-ins of one address |
| `AUTH_RATE_PER_MINUTE` | `10` | Sign-ups and requests that send a message, for one address |
| `OAUTH_TOKEN_CLIENT_RATE_PER_MINUTE` | `600` | Tokens for one application |
| `OAUTH_TOKEN_FAIL_RATE_PER_MINUTE` | `10` | Failed token requests of one address |
| `MANAGEMENT_TENANT_RATE_LIMIT_PER_MINUTE` | `600` | Requests of one tenant to each management endpoint |
| `SMS_GLOBAL_DAILY_LIMIT` | `10000` | Text messages of the whole installation in a day. `0` means no limit. |

## Secret store

| Variable | Default | What it does |
|---|---|---|
| `SECRET_PROVIDER` | `env` | `env`, `file`, `aws_ssm`, `aws_secrets`, `vault`, `gcp` or `azure_kv` |
| `SECRET_PREFIX` | `maintainerd/auth` | Start of every secret name |
| `SECRET_STRICT` | `false` | Stop when a secret is missing in the store, instead of looking in the environment |
| `SECRET_REFRESH_PERIOD_SECONDS` | `300` | How often some secrets are read again |
| `SECRET_FILE_PATH` | `/run/secrets` | Folder for `file` |
| `AWS_REGION` | `us-east-1` | For AWS |
| `GCP_PROJECT_ID` | Empty | For Google Cloud |
| `AZURE_KEYVAULT_URL` | Empty | For Azure |
| `VAULT_ADDR` | `http://localhost:8200` | For Vault |
| `VAULT_TOKEN`, or `VAULT_ROLE_ID` and `VAULT_SECRET_ID` | Empty | How Auth signs in to Vault |
| `VAULT_MOUNT`, `VAULT_SECRET_FIELD` | `secret`, `value` | Where Vault keeps the values |

## Keys and tokens

| Variable | Default | What it does |
|---|---|---|
| `SIGNING_KEY_ROTATION_DAYS` | `0`, off | Change the signing key by itself after so many days. 90 is a good value. |
| `JWT_KEY_ID` | `maintainerd-auth-key-1` | Name of the key in `JWT_PRIVATE_KEY`. A new key needs a new name. |
| `APP_ENCRYPTION_KEYS_PREVIOUS` | Empty | Old encryption keys while you change to a new one |
| `REFRESH_TOKEN_REUSE_WINDOW` | `24h` | How long Auth remembers a used refresh token, to notice a stolen one |
| `PDP_POLICY_CACHE_TTL` | `60s` | How long a permission answer may come from memory, at most a minute |

## Events and captcha

| Variable | Default | What it does |
|---|---|---|
| `RABBITMQ_URL` | Empty | Send [events](#events-webhooks) to RabbitMQ |
| `CAPTCHA_SECRET` | Empty | Secret of reCAPTCHA, hCaptcha or Turnstile |
| `CAPTCHA_VERIFY_URL` | The one of Google | Address that checks the answer |
| `CAPTCHA_MIN_SCORE` | `0.5` | Lowest score that passes |

## gRPC and control plane

Off unless you need them. See [gRPC](#grpc) and [Control plane](#control-plane).

| Variable | Default | What it does |
|---|---|---|
| `GRPC_ENABLED` | `false` | Turn on gRPC for your services |
| `GRPC_REQUIRE_MTLS` | `false` | Callers need a certificate |
| `GRPC_TLS_CERT_FILE`, `GRPC_TLS_KEY_FILE` | Empty | Certificate and key of the server. Required in production. |
| `GRPC_CLIENT_CA_FILE` | Empty | Who may issue certificates for callers |
| `GRPC_RATE_LIMIT_PER_MINUTE` | `600` | Calls of one service |
| `PDP_RATE_LIMIT_PER_MINUTE` | `0` | A separate limit for permission questions. `0` counts them with the others. |
| `GRPC_MAX_CONCURRENT_STREAMS` | `100` | Calls at the same time on one connection |
| `CONTROL_PLANE_ENABLED` | `false` | Let another system set up and manage Auth |
| `INSTANCE_ROLE` | `system` | `system` or `regular` |
| `SETUP_WINDOW_TTL` | `30m` | How long that setup stays open after the start |

## Watching it

| Variable | Default | What it does |
|---|---|---|
| `OTEL_ENABLED` | `false` | Send traces and logs with OpenTelemetry. Metrics are always on. |
| `OTEL_SERVICE_NAME` | `maintainerd-auth` | The name shown there |
| `OTEL_EXPORTER_OTLP_ENDPOINT` | From the SDK | Address of your collector |
| `OTEL_EXPORTER_OTLP_PROTOCOL`, `OTEL_EXPORTER_OTLP_INSECURE` | From the SDK | How to connect to it |

## Only while developing

| Variable | What it does |
|---|---|
| `MAINTAINERD_DEV_LOG_OTP` | Writes codes to the log. Never use it with real users. |

## Old names

Not read any more. Delete them from your file.

| Old | Now |
|---|---|
| `ACCOUNT_HOSTNAME`, `AUTH_HOSTNAME` | `APP_FRONTEND_IDENTITY_HOSTNAME`, `APP_FRONTEND_CONSOLE_HOSTNAME` |
| `REDIS_HOST`, `REDIS_PORT`, `REDIS_CONNECTION_STRING` | `REDIS_ADDR` |
| `SMTP_HOST` and the others that start with `SMTP_`, `EMAIL_LOGO_URL` | In the console, for each tenant |
| `JWT_KEY_ROTATION_PERIOD_SECONDS` | `SIGNING_KEY_ROTATION_DAYS` |
| `WEBAUTHN_EXTRA_ORIGINS` | Not needed. Every address under `WEBAUTHN_RP_ID` works. |
| `DB_TABLE_PREFIX` | Removed |
