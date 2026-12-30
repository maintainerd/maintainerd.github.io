# Quick start

Run Auth on your computer with PostgreSQL, Redis and a secure local address. There is nothing to clone and nothing to build.

This set-up is for trying Auth and for local development. For real users, follow [Deployment](#deployment).

## Before you start

- Docker with Compose v2: [Docker Desktop](https://docs.docker.com/get-docker/), or Docker Engine on Linux
- `curl` and `openssl`
- Ports 80 and 443 free

On Windows, run the commands in [WSL2](https://learn.microsoft.com/windows/wsl/install). Your browser uses the hosts file of Windows, so add the line from step 1 to `C:\Windows\System32\drivers\etc\hosts` too.

## 1. Run the script

```bash
mkdir maintainerd-auth && cd maintainerd-auth
curl -fsSLO https://raw.githubusercontent.com/maintainerd/maintainerd-auth/main/examples/quickstart/setup.sh
bash setup.sh
```

The script does four things:

1. It downloads `docker-compose.yml`, `.env.example` and `nginx.conf`, and copies the sample settings to `.env`.
2. It creates your signing keys, encryption keys and a certificate, on your computer.
3. It adds the four local addresses to your hosts file. This needs your password.
4. It downloads the image from Docker Hub and starts everything.

The line in the hosts file is:

```text
127.0.0.1 console.auth.maintainerd.local identity.auth.maintainerd.local console-api.auth.maintainerd.local identity-api.auth.maintainerd.local
```

To look at the files or change `.env` first, run `bash setup.sh --no-start`, then `docker compose up -d`.

## 2. Create your company and admin

Open [console.auth.maintainerd.local/setup/tenant](https://console.auth.maintainerd.local/setup/tenant). Your browser warns once about the local certificate; accept it.

The wizard asks for the name of your company, which Auth calls a tenant, and for your email and password. Then it takes you to the console, and you sign in. [Setup](#setup) explains what it creates.

| What | Address |
|---|---|
| Admin console | `https://console.auth.maintainerd.local` |
| Sign-in page | `https://identity.auth.maintainerd.local` |
| OpenID discovery | `https://identity-api.auth.maintainerd.local/.well-known/openid-configuration` |

## 3. Connect your first app

In the console, open **Applications** and create one. Choose what you are building; the form fills in the safe settings and ends with the lines to paste into your app. [Connect your app](#external-app-setup) goes through it step by step.

## Everyday commands

| To | Run |
|---|---|
| Stop, keep the data | `docker compose down` |
| Start again | `docker compose up -d` |
| Read the log | `docker compose logs -f auth` |
| Update to the newest release | `bash setup.sh` |
| Stay on one version | Set `image: xreyc/maintainerd-auth:0.2.3` in `docker-compose.yml`, then `docker compose up -d` |
| Start over (**deletes all data**) | `docker compose down -v`, then `docker compose up -d` |

Read the [release notes](https://github.com/maintainerd/maintainerd-auth/releases) before you update. A database of v0.1.0 cannot be updated: start over.

## Add a second company

Every further tenant has its own addresses. A hosts file has no wildcards, so add a line for each one:

```bash
echo "127.0.0.1 acme.console.auth.maintainerd.local acme.identity.auth.maintainerd.local" | sudo tee -a /etc/hosts
```

## If something goes wrong

| What you see | What to do |
|---|---|
| `port is already allocated` or `address already in use` | Another program uses port 80 or 443. Stop it, then run `bash setup.sh` again. |
| The browser does not find the site | The addresses are not in your hosts file. Add the line from step 1, and one for each further tenant. |
| It did not become ready | `docker compose logs auth` names the reason. |
| No email arrives | None is sent until you set up [email delivery](#messaging). To test codes, set `MAINTAINERD_DEV_LOG_OTP=true` in `.env`, run `docker compose up -d --force-recreate auth` and read them in the log. |
