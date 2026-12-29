# API map

Auth has three doors. This page tells you which one you need. The [API reference](/services/auth/api/) has the details of every endpoint.

## Public API

`https://identity-api.auth.example.com`, port 8081. For your apps and for browsers.

| For | Section |
|---|---|
| Signing in with OAuth and OpenID Connect | [OAuth 2.0 and OIDC](/services/auth/api/oauth-oidc/) |
| Signing in and up, passwords, magic links | [Authentication](/services/auth/api/auth/) |
| Second factors and step-up | [MFA](/services/auth/api/mfa/) |
| What people change themselves | [Account self-service](/services/auth/api/account-self-service/) |
| Finding a tenant and its look | [Tenant discovery](/services/auth/api/tenant-discovery/) |

## Management API

`https://console-api.auth.example.com`, port 8080. For the console and your own tools. Keep it inside your network.

| For | Section |
|---|---|
| People | [Users](/services/auth/api/users/), [Invites](/services/auth/api/invites/), [Roles](/services/auth/api/roles/) |
| Applications | [Applications and clients](/services/auth/api/clients/), [Identity providers](/services/auth/api/identity-providers/), [Registration flows](/services/auth/api/registration-flows/), [Workload identity](/services/auth/api/workload-identity-federation/) |
| Permissions | [APIs and resources](/services/auth/api/iam/) |
| Tenants | [Tenants and members](/services/auth/api/tenants-members/), [Settings](/services/auth/api/tenant-settings/) |
| Rules, look and messages | [Security controls](/services/auth/api/security-controls/), [Branding](/services/auth/api/branding/), [Messaging](/services/auth/api/messaging/) |
| Logs and events | [Events and webhooks](/services/auth/api/events-webhooks/) |
| The first start | [Setup](/services/auth/api/setup/) |

You work in the tenant of your token. An administrator of the first tenant reaches another one by putting `/admin/tenants/{tenant_uuid}` in front of the path: `/users` becomes `/admin/tenants/{tenant_uuid}/users`. This works for users, applications, roles, permissions, policies, services and APIs.

## Management port

Port 8082, for your monitoring only: [health, metrics and the OpenAPI document](/services/auth/api/operations/).

## gRPC

Port 50051, off until you turn it on. For services: [gRPC](#grpc) and its [reference](/services/auth/grpc/).

## Things that are the same everywhere

- Send the token as `Authorization: Bearer <token>`.
- Lists take `page`, `limit`, `sort_by` and `sort_order`. With `include_total=false`, big lists answer faster and leave out the total.
- A successful answer has `success`, `data` and `message`. A failed one has `success`, `error` and often `details` for each field. The OAuth endpoints answer as their standards say.
- `403` with the code `step_up_required` means: confirm with the second factor and try again.
- `429` means: too many requests. Wait as long as `Retry-After` says.
