# Deployment

How to run Auth for real users. To try it on your own computer, use the [quick start](#quickstart) instead.

Auth is one container with everything in it: the server, the console and the sign-in pages. Around it you need PostgreSQL, Redis and something that handles HTTPS.

## What you need

| Part | Notes |
|---|---|
| PostgreSQL 17 | Holds everything. It must accept encrypted connections. |
| Redis 7 | Holds what is short-lived, such as limits and sign-ins in progress |
| A proxy or load balancer with HTTPS | nginx, Caddy, Traefik, or the one of your cloud |
| Four host names | See below |
| A mail service with SMTP | For invitations and password resets. You set it up later, in the [console](#messaging). |

One copy of Auth is comfortable with half a processor and 256 MB of memory.

## Step 1: Choose the addresses

| Address | Goes to port | Who may reach it |
|---|---|---|
| `identity.auth.example.com` | 3001, the sign-in page | Everybody |
| `identity-api.auth.example.com` | 8081, the public API | Everybody |
| `console.auth.example.com` | 3000, the console | Your team |
| `console-api.auth.example.com` | 8080, the management API | Your team |

Port 8082 (health and metrics) and 50051 (gRPC) are for your own network only. Never publish them.

"Your team" means: behind a VPN, or with a list of allowed addresses at your proxy.

When you create more [tenants](#tenants-members), each gets its name in front, such as `acme.identity.auth.example.com`. For that, add these records and certificates now:

```text
*.identity.auth.example.com
*.console.auth.example.com
```

A certificate with `*` needs the DNS check of Let's Encrypt (DNS-01). All about addresses is under [Hostnames](#surfaces-hostnames).

## Step 2: Create the secrets

```bash
echo "APP_ENCRYPTION_KEY=base64:$(openssl rand -base64 32)"
echo "HMAC_SECRET_KEY=$(openssl rand -hex 32)"
echo "SETUP_BOOTSTRAP_TOKEN=$(openssl rand -hex 32)"

openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:2048 -out jwt.key
openssl pkey -in jwt.key -pubout -out jwt.pub
```

Keep them in a password manager or secret store. **If you lose `APP_ENCRYPTION_KEY`, the second factors and provider secrets in your database cannot be read again.**

## Step 3: Write the settings

```env
APP_ENV=production

APP_FRONTEND_CONSOLE_HOSTNAME=https://console.auth.example.com
APP_FRONTEND_IDENTITY_HOSTNAME=https://identity.auth.example.com
APP_PRIVATE_HOSTNAME=https://console-api.auth.example.com
APP_PUBLIC_HOSTNAME=https://identity-api.auth.example.com

DB_HOST=postgres.example.internal
DB_PORT=5432
DB_USER=maintainerd_auth
DB_PASSWORD=your-database-password
DB_NAME=maintainerd_auth
DB_SSLMODE=verify-full

REDIS_ADDR=rediss://redis.example.internal:6379
REDIS_PASSWORD=your-redis-password

# The network your proxy is in
TRUSTED_PROXY_CIDRS=10.20.0.0/16

# The domain that passkeys belong to
WEBAUTHN_RP_ID=auth.example.com

# From step 2
SETUP_BOOTSTRAP_TOKEN=...
APP_ENCRYPTION_KEY=base64:...
HMAC_SECRET_KEY=...
JWT_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----..."
JWT_PUBLIC_KEY="-----BEGIN PUBLIC KEY-----..."
```

Think twice about these:

- **`APP_PUBLIC_HOSTNAME` is the issuer in every token.** Changing it later signs everybody out and every app needs the new value.
- **`WEBAUTHN_RP_ID`** cannot change later without losing all passkeys.
- **`TRUSTED_PROXY_CIDRS`** must be your proxy. Otherwise all visitors look like one, and the limits block everybody.

The rest is under [Environment variables](#environment), and other places for secrets under [Secrets and keys](#secrets).

## Step 4: Start it

### With Docker Compose

```yaml
services:
  auth:
    image: xreyc/maintainerd-auth:0.2.3
    restart: unless-stopped
    env_file: .env
    ports:
      # Only this machine can reach them. The proxy does the rest.
      - "127.0.0.1:8080:8080"
      - "127.0.0.1:8081:8081"
      - "127.0.0.1:8082:8082"
      - "127.0.0.1:3000:3000"
      - "127.0.0.1:3001:3001"
```

Always write a version, never `latest`. Otherwise a restart can bring you a new version by surprise.

### With Kubernetes

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: maintainerd-auth
spec:
  replicas: 2
  selector:
    matchLabels: { app: maintainerd-auth }
  template:
    metadata:
      labels: { app: maintainerd-auth }
    spec:
      securityContext:
        runAsNonRoot: true
        runAsUser: 65532
        runAsGroup: 65532
        fsGroup: 65532
        seccompProfile: { type: RuntimeDefault }
      containers:
        - name: auth
          image: xreyc/maintainerd-auth:0.2.3
          envFrom:
            - configMapRef: { name: maintainerd-auth-config }
            - secretRef: { name: maintainerd-auth-secrets }
          ports:
            - { name: management-api, containerPort: 8080 }
            - { name: public-api, containerPort: 8081 }
            - { name: management, containerPort: 8082 }
            - { name: console, containerPort: 3000 }
            - { name: identity, containerPort: 3001 }
          readinessProbe:
            httpGet: { path: /readyz, port: management }
            periodSeconds: 10
          livenessProbe:
            httpGet: { path: /livez, port: management }
            initialDelaySeconds: 15
            periodSeconds: 30
          resources:
            requests: { cpu: 500m, memory: 256Mi }
          securityContext:
            allowPrivilegeEscalation: false
            readOnlyRootFilesystem: true
            capabilities: { drop: ["ALL"] }
          volumeMounts:
            - { name: tmp, mountPath: /tmp }
      volumes:
        - { name: tmp, emptyDir: {} }
```

- Set `SHUTDOWN_DELAY_SECONDS` to 5 or more, so no request is lost while a copy stops.
- Make two services: one for the public ports 8081 and 3001, one for the others.
- The container runs as user 65532. If you mount files with secrets, set `defaultMode: 0440` on the volume so it can read them.

## Step 5: Put HTTPS in front

The proxy must do three things.

| It must | Or else |
|---|---|
| Pass the original host name | Auth cannot tell the tenants apart. |
| Send `X-Forwarded-Proto` and `X-Forwarded-For` | Cookies are not set, and limits count the proxy. |
| Allow response headers of 16 KB | Signing in ends with "502 Bad Gateway". The cookies are bigger than the usual limit. |

### nginx

```nginx
proxy_buffer_size       16k;
proxy_buffers         8 16k;
proxy_busy_buffers_size 16k;

proxy_set_header Host              $host;
proxy_set_header X-Real-IP         $remote_addr;
proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;
proxy_set_header X-Forwarded-Proto $scheme;

server {
  listen 443 ssl;
  server_name identity.auth.example.com *.identity.auth.example.com;
  ssl_certificate     /etc/tls/identity.crt;
  ssl_certificate_key /etc/tls/identity.key;
  location / { proxy_pass http://127.0.0.1:3001; }
}

server {
  listen 443 ssl;
  server_name identity-api.auth.example.com;
  ssl_certificate     /etc/tls/identity-api.crt;
  ssl_certificate_key /etc/tls/identity-api.key;
  location / { proxy_pass http://127.0.0.1:8081; }
}

server {
  listen 443 ssl;
  server_name console.auth.example.com *.console.auth.example.com;
  ssl_certificate     /etc/tls/console.crt;
  ssl_certificate_key /etc/tls/console.key;
  allow 198.51.100.0/24;   # your office or VPN
  deny all;
  location / { proxy_pass http://127.0.0.1:3000; }
}

server {
  listen 443 ssl;
  server_name console-api.auth.example.com;
  ssl_certificate     /etc/tls/console-api.crt;
  ssl_certificate_key /etc/tls/console-api.key;
  allow 198.51.100.0/24;
  deny all;
  location / { proxy_pass http://127.0.0.1:8080; }
}
```

On Kubernetes with ingress-nginx, the header size is an annotation:

```yaml
nginx.ingress.kubernetes.io/proxy-buffer-size: "16k"
```

### Caddy

Caddy gets the certificates by itself and passes the right headers.

```caddyfile
identity.auth.example.com {
	reverse_proxy 127.0.0.1:3001
}

identity-api.auth.example.com {
	reverse_proxy 127.0.0.1:8081
}

console.auth.example.com {
	@team remote_ip 198.51.100.0/24
	handle @team {
		reverse_proxy 127.0.0.1:3000
	}
	respond "Forbidden" 403
}

console-api.auth.example.com {
	@team remote_ip 198.51.100.0/24
	handle @team {
		reverse_proxy 127.0.0.1:8080
	}
	respond "Forbidden" 403
}
```

For the addresses with `*`, Caddy needs the plugin of your DNS provider.

## Step 6: Close the other ports

Only 80 and 443 belong on the internet. On a single server with `ufw`:

```bash
ufw default deny incoming
ufw default allow outgoing
ufw allow OpenSSH
ufw allow 80/tcp
ufw allow 443/tcp
ufw enable
```

Docker opens published ports past `ufw`. That is why the example above binds them to `127.0.0.1`.

In a cloud, do the same with its security groups. These stay private: 8080, 8082, 50051, 5432 (PostgreSQL), 6379 (Redis) and 5672 (RabbitMQ).

## Step 7: Check it

```bash
curl https://identity-api.auth.example.com/readyz
curl https://identity-api.auth.example.com/.well-known/openid-configuration
```

The first answers `200` when the database, Redis and the keys are fine. In the second, `issuer` must be exactly your `APP_PUBLIC_HOSTNAME`.

Then open the console and do the [first setup](#setup).

## Before real users come

- [ ] The console and ports 8080, 8082 and 50051 cannot be reached from outside.
- [ ] The setup is finished.
- [ ] Two administrators exist, both with a second factor.
- [ ] Email arrives. Invite yourself to find out.
- [ ] A backup was made **and restored once** as a test.
- [ ] Somebody gets a message when `/readyz` fails.

## Several copies

Auth keeps nothing in its own memory that others need, so you can run as many copies as you like. They need the same database, the same Redis and the same secrets. No sticky sessions are needed.

Share the connections of PostgreSQL between them. With 100 connections, 10 kept for yourself and 3 copies, set `DB_MAX_OPEN_CONNS=30`.

If you use PgBouncer in transaction mode, let the database update run directly against PostgreSQL, and add `ignore_startup_parameters = options`.

## Backups

Back up two things, and keep them together:

1. **The PostgreSQL database.** Use point-in-time recovery if you can, and a dump every day.
2. **The secrets:** `APP_ENCRYPTION_KEY`, `APP_ENCRYPTION_KEYS_PREVIOUS`, `HMAC_SECRET_KEY`, and the `JWT_` values.

```bash
pg_dump --format=custom --no-owner --dbname="$DATABASE_URL" > auth-$(date -u +%Y%m%d).dump
```

A dump contains password hashes and personal data. Encrypt it and store it somewhere else. Redis needs no backup.

To restore, load the dump into a **new** database, set the secrets of that time, and run `auth migrate`. Start one copy, sign in with a second factor to see that the encryption key fits, then start the others. The full steps are in the [backup guide](https://github.com/maintainerd/maintainerd-auth/blob/main/docs/operations/backup-and-restore.md).

## Update to a new version

1. Read the [release notes](https://github.com/maintainerd/maintainerd-auth/releases).
2. Make a backup.
3. Change the version of the image and start it. The database is updated by itself, once, also with several copies.
4. Check `/readyz`, and sign in.

To update without a break on several copies, set `MIGRATE_ON_BOOT=false`, run the image once with the command `auth migrate`, and then replace the copies one by one.

To go back, start the old version with `MIGRATE_ON_BOOT=false`.

**From 0.1.0:** its database cannot be used by newer versions. Start with an empty one.

## Where to go from here

- [Secrets and keys](#secrets): use a secret store, and change keys
- [Database and Redis](#database-redis): what happens when one of them fails
- [Observability](#observability): metrics, logs and traces
- [Security controls](#security): the rules for your users
- [Control plane](#control-plane): let another system manage Auth

## If something goes wrong

| What you see | What to do |
|---|---|
| The container stops at once | Read its log. It names the setting that is missing or wrong. |
| "Permission denied" for a file | User 65532 must be able to read it. |
| `502` right after signing in | Raise the header size of the proxy to 16 KB. |
| Signed out again at once | The proxy does not send `X-Forwarded-Proto: https`. |
| `429` for everybody | `TRUSTED_PROXY_CIDRS` is missing. |
| "Tenant not found" | The proxy changes the host name, or the DNS record with `*` is missing. |
| It does not start after going back | Set `MIGRATE_ON_BOOT=false`. |

More under [Troubleshooting](#troubleshooting).
