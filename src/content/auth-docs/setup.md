# First setup

A new installation has no company and no users. The setup wizard creates both, once, and then closes for good.

## What you need

- Auth is running and answers. See the [quick start](#quickstart) or [Deployment](#deployment).
- The setup token, if Auth runs in production. See below.

## The wizard

1. Open the console, for example `https://console.auth.example.com`. A new installation takes you to the setup.
2. Enter the setup token, if it asks for one.
3. Give your company a name. The short name becomes part of addresses, so use small letters, numbers and hyphens.
4. Enter your email and a strong password. This account is the owner.
5. Sign in with it. At the first sign-in, it asks for your name.

You are done. The wizard cannot be opened again.

## The setup token

Without protection, the first person who finds a new installation could make themselves its owner. The setup token prevents that.

Create one and set it before the first start:

```bash
openssl rand -hex 32
```

```env
SETUP_BOOTSTRAP_TOKEN=the-long-value-from-above
```

| Your installation | What happens |
|---|---|
| Production with a token | The wizard asks for the token. |
| Production without a token | Setup only works directly on the server itself, not through a proxy. Everybody else gets `403`. |
| `APP_ENV=development` | No token is needed. |

After the setup you can remove the value.

## What it creates

| Created | For |
|---|---|
| The first tenant | Your company. Its administrators can also manage the other [tenants](#tenants-members). |
| The owner | You, with every permission |
| Two roles | `super-admin` for administrators and `registered` for everybody |
| The built-in sign-in | Email and password, before you connect others |
| Applications for the console and the account pages | So they work at once |
| Safe security rules | For passwords, second factors, sessions and lockout |
| Email and SMS texts, and a look | Ready to use, and yours to change |

## Set up with a script

The wizard uses four endpoints, and so can you. Send the token in the header `X-Setup-Token`.

| Step | Endpoint |
|---|---|
| How far is it? | `GET /api/v1/setup/status` |
| Create the company | `POST /api/v1/setup/create_tenant` |
| Create the owner | `POST /api/v1/setup/create_admin` |
| Finish | `POST /api/v1/setup/complete` |

`status` also says whether a token is needed, in `setup_token_required`. The fields are in the [API reference](/services/auth/api/setup/).

## Set up from another system

Maintainerd Core, or your own platform, can set up Auth over gRPC instead. Then the wizard is off, so nobody can get in between.

| Setting | Why |
|---|---|
| `CONTROL_PLANE_ENABLED=true` | Turns the control plane on. It needs certificates on both sides. |
| `SETUP_BOOTSTRAP_TOKEN` | Sent as `x-setup-token` with each call |
| `GRPC_TLS_CERT_FILE`, `GRPC_TLS_KEY_FILE`, `GRPC_CLIENT_CA_FILE` | The certificates |
| `SETUP_WINDOW_TTL` | How long after the start the setup is open, 30 minutes at first |
| `INSTANCE_ROLE=system` | For the installation that manages the others |

The calls, in this order:

1. `GetSetupStatus`
2. `CreateTenant`
3. `CreateAdmin`
4. `RegisterControlService`, which registers your platform with the permissions it needs
5. `EnsureControlClient`, the application your platform signs in with from then on
6. `EnsureResourceAPI`, `EnsureRole` and `EnsureConsoleClient`, as you need them
7. `CompleteSetup`

The calls that start with `Ensure` can be repeated safely: what exists already is kept. More about this under [Control plane](#control-plane) and in the [gRPC reference](/services/auth/grpc/setup/).

## What to do next

1. Turn on a [second factor](#mfa) for your own account.
2. Set up [email](#messaging). Until then, invitations and password resets do not arrive.
3. Invite a second administrator, so you are not the only one who can get in.
4. Look through the [security rules](#security).
5. [Connect your first app](#external-app-setup).

## If something goes wrong

| What you see | What to do |
|---|---|
| The token is refused | Compare it with `SETUP_BOOTSTRAP_TOKEN`. Restart Auth after changing it. |
| `403` and no field for a token | Production, and no token is set. Set one and restart. |
| The wizard jumps to the second step | The company exists already. Go on with the owner. |
| "Setup is complete and locked" | It is done. Sign in instead. |
| "This tenant is not available" at sign-in | The last step is missing. Open the wizard again, or call `complete`. |
| The wizard says another system manages this installation | The control plane is on. Set it up from there. |
| A gRPC call says the setup window is closed | Restart Auth and run the setup again within `SETUP_WINDOW_TTL`. |
