# Service authorization

When one of your services calls another, no person is there to sign in. The service signs in as itself, and Auth decides what it may do.

## Give a service its identity

1. In the console, create the [service](#resources), for example `orders`.
2. Create an application of the type **machine-to-machine** and link it to the service. Only this type can be linked, and only to an active service of the same tenant.
3. Attach a [policy](#policies) to the service.
4. The service asks for a token with its own credentials:

```bash
curl -u "$CLIENT_ID:$CLIENT_SECRET" \
  -d grant_type=client_credentials \
  -d audience=https://api.example.com/billing \
  https://identity-api.auth.example.com/api/v1/oauth/token
```

The token says `sub_type: service` and names the service in `svc`. A service without a secret, such as a pod in Kubernetes, can use [workload identity](#workload-identity) instead.

## Ask Auth for a decision

Send the action and the resource. Who is asking comes from the token, so nobody can ask in the name of another service.

```bash
curl -X POST https://console-api.auth.example.com/api/v1/authorize/ \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  -d '{"action": "orders:read", "resource": "mrn:orders:acme:*:*"}'
```

The answer says yes or no, which statements decided, and which version of the rules was used.

To ask about somebody else, add `principal` and `principal_type` (`user` or `service`). The policy of your service must allow `policy:decision:query` for that.

## Or decide yourself

A service that decides very often can fetch its policies and decide without a call each time.

1. Get `/services/me/policy-bundle` when you start. You always get your own policies, never those of another service.
2. Ask again every 30 seconds and send the `ETag` you have. Without a change, the answer is `304 Not Modified` and has no body.
3. If Auth cannot be reached for a moment, keep using the last policies.

To hear about a change at once, subscribe a [webhook](#events-webhooks) to `iam.policy.updated`, `iam.service.policy.assigned` and `iam.service.policy.removed`, and fetch the policies when one arrives.

Both calls are on the private API. With [gRPC](#grpc) switched on, `Authorize` and `GetMyPolicyBundle` do the same.
