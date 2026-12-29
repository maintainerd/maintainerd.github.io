# Control plane

For companies that manage many installations, or want their own platform to set up Auth. **If you run one installation, you do not need this page.**

With the control plane on, another system sets up and manages Auth over [gRPC](#grpc), instead of a person in the console. Maintainerd Core will do this for the whole Maintainerd cloud.

## What it can do

- Do the [first setup](#setup)
- Create and change tenants and their settings, and invite their owners
- Suspend a tenant when a bill is not paid
- Create services, APIs, permissions, policies, roles and applications
- Connect [workload identities](#workload-identity)

## Turn it on

```env
CONTROL_PLANE_ENABLED=true
INSTANCE_ROLE=system
SETUP_BOOTSTRAP_TOKEN=a-long-random-value

GRPC_TLS_CERT_FILE=/etc/auth/grpc/tls.crt
GRPC_TLS_KEY_FILE=/etc/auth/grpc/tls.key
GRPC_CLIENT_CA_FILE=/etc/auth/grpc/client-ca.crt
```

| Rule | Why |
|---|---|
| Both sides need a certificate | Nobody else can even connect. |
| The setup closes after `SETUP_WINDOW_TTL`, 30 minutes at first | An abandoned setup does not stay open. |
| The setup wizard is off | Nobody can get in between. |
| Only an installation with `INSTANCE_ROLE=system` can manage others | A `regular` one refuses these calls. |

Keep port 50051 inside your network.

## Who is calling

After the setup, the calling system signs in as an [application](#clients) with its own key. It can do what its policy allows.

When it acts for a person, it sends a [delegated token](#oauth-oidc) for them. So the audit log names the person, and the call can never do more than this person may do.

All calls are in the [gRPC reference](/services/auth/grpc/).
