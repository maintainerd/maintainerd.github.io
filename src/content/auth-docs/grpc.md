# gRPC

gRPC is for software that talks to Auth, never for browsers or people. It is off until you turn it on, and then listens on port `50051`.

## Two switches

| Switch | What it opens |
|---|---|
| `GRPC_ENABLED=true` | What running services need: decisions, token introspection, and reading users and profiles. |
| `CONTROL_PLANE_ENABLED=true` | All of that, and everything to set up and manage tenants, applications, roles and policies. Meant for Maintainerd Core. It forces mTLS and turns on the first switch too. |

They are separate, so a service can ask for a decision without anybody opening the powerful half.

## Who may call

1. Send an access token of a [service](#service-auth) as `authorization: Bearer <token>`. ID tokens and DPoP-bound tokens are refused.
2. The policies of the service must allow the permission of the call. Each call names it in the [gRPC reference](/services/auth/grpc/).
3. In production, the connection must use TLS. With `GRPC_REQUIRE_MTLS=true`, the caller also needs a certificate from `GRPC_CLIENT_CA_FILE`.

A client can be bound to one certificate. Its tokens are then refused on any other connection.

## Acting for a person

Some calls need a person behind them, such as deleting a tenant or giving somebody a role. Exchange the token of the person together with the token of your service ([RFC 8693](https://www.rfc-editor.org/rfc/rfc8693)) and use the result. Auth then checks both: the service must be allowed, and the person too.

The older `on_behalf_of` claim is no longer read.

## Safe to repeat

Send a `request_id` with a create, a UUID that you choose once. If the answer gets lost, send the same request again: within 24 hours you get the first answer, and nothing is created twice. This needs Redis.

## Limits

One caller may make 600 calls a minute. Change it with `GRPC_RATE_LIMIT_PER_MINUTE`, or give decisions a limit of their own with `PDP_RATE_LIMIT_PER_MINUTE`. A call over the limit ends in `ResourceExhausted` and says when to try again.

## Generate a client

The `.proto` files are in the [Auth repository](https://github.com/maintainerd/maintainerd-auth/tree/main/proto/maintainerd/auth/v1). For Go, import the finished code from `github.com/maintainerd/maintainerd-auth/api`.

Outside of production, the server also answers reflection, so tools like `grpcurl` can list the calls. The standard health service works in every mode.
