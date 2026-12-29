// How every gRPC call is protected, and the errors it can answer with.
export const grpcOverview = [
  {
    "id": "authentication",
    "title": "Authentication & Authorization",
    "text": "The gRPC control plane is an opt-in, machine-to-machine surface (GRPC_ENABLED=true). Every call passes through a chain of recovery, logging, timeout, authentication, and audit interceptors, and every RPC is classified into one of three authentication modes below.",
    "rows": [
      [
        "Transport",
        "mTLS",
        "When CONTROL_PLANE_ENABLED=true the listener requires mutual TLS: the server cert, key, and the CA that signs the caller's client certificate are mandatory, and client certificates are required and verified. The control plane refuses to serve without it."
      ],
      [
        "Bootstrap",
        "x-setup-token metadata",
        "All calls of the setup service use the token from SETUP_BOOTSTRAP_TOKEN, sent as x-setup-token metadata, because no accounts exist at the first start. Setup is locked for good once the system tenant is active."
      ],
      [
        "Service tokens",
        "authorization: Bearer <access_token>",
        "Everything else requires an access token in the authorization metadata. Access tokens only — ID tokens are refused — and DPoP-bound tokens cannot be used over gRPC. The token's service principal (svc claim) is resolved and its policy bundle is evaluated against the permission mapped to the RPC (shown on every RPC card)."
      ],
      [
        "Default deny",
        "PermissionDenied",
        "Any maintainerd.auth.v1 method not explicitly classified is refused. Health and reflection are the only unauthenticated infrastructure calls."
      ],
      [
        "Certificate binding",
        "RFC 8705",
        "Clients with a registered mTLS certificate thumbprint must present their token over a connection bound to that exact certificate, so a stolen token is not a plain bearer credential."
      ],
      [
        "Step-up",
        "acr=2",
        "Dangerous changes (client secrets, deleting a tenant, the status of a user and similar) need a token with a raised acr claim. Most other changes need it only when a user is behind the call."
      ],
      [
        "Acting for a user",
        "Token exchange (RFC 8693)",
        "Calls that need a person behind them, such as deleting a tenant or a role, take a delegated token: exchange the user's token together with the token of your service. The user must be active, live in the tenant of the caller and have the permission too. The old on_behalf_of claim is no longer read."
      ],
      [
        "Instance split",
        "CONTROL_PLANE_ENABLED",
        "Administrative services are only registered when the control plane is enabled. Runtime deployments serve only the PDP, token introspection, and the read-only peer calls (policy bundle, default tenant, user reads)."
      ],
      [
        "Rate limits",
        "600 req/min",
        "Calls are counted for each caller, 600 a minute unless GRPC_RATE_LIMIT_PER_MINUTE says otherwise. Too many calls end in ResourceExhausted."
      ]
    ]
  },
  {
    "id": "errors",
    "title": "Error Model",
    "text": "Errors follow standard gRPC status codes. Validation failures carry a BadRequest detail with per-field violations; throttled callers receive a RetryInfo detail with the backoff delay.",
    "rows": [
      [
        "Unauthenticated",
        "16",
        "Missing, malformed, or invalid credentials: no bearer token, wrong bootstrap token, expired access token, or a DPoP-bound token over gRPC."
      ],
      [
        "PermissionDenied",
        "7",
        "The caller's policy bundle does not allow the mapped permission, the method is unclassified, or a boundary check (tenant, instance role, acting for a user) failed."
      ],
      [
        "InvalidArgument",
        "3",
        "Request validation failed; the BadRequest detail lists the violating fields."
      ],
      [
        "AlreadyExists",
        "6",
        "A unique constraint is violated (duplicate name or record), or a locked bootstrap RPC was called after setup completed."
      ],
      [
        "NotFound",
        "5",
        "The referenced record does not exist in the caller's scope."
      ],
      [
        "FailedPrecondition",
        "9",
        "A control-plane-only method was called on an instance that has the control plane disabled."
      ],
      [
        "ResourceExhausted",
        "8",
        "Rate limit exceeded; RetryInfo carries the backoff delay."
      ],
      [
        "Unavailable",
        "14",
        "Something that Auth depends on, such as the database, cannot be reached."
      ],
      [
        "DeadlineExceeded",
        "4",
        "The call took too long."
      ],
      [
        "Aborted",
        "10",
        "A create with the same request_id is still running."
      ],
      [
        "Internal",
        "13",
        "An unexpected server-side failure."
      ]
    ]
  }
];
