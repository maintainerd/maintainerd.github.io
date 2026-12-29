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
        "All SetupService RPCs authenticate with the pre-shared SETUP_BOOTSTRAP_TOKEN sent as the x-setup-token metadata key — no accounts exist at first boot. The token is compared in constant time, rate limited, and the setup service locks every bootstrap RPC once the system tenant is active."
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
        "Dangerous mutations (secret access, tenant deletion, user status changes, and similar) additionally require a step-up token carrying an elevated acr claim."
      ],
      [
        "On-behalf-of",
        "on_behalf_of claim",
        "RPCs that mutate state on behalf of a human require the token to carry the acting user's UUID in the on_behalf_of claim. The actor is both the audit attribution and the subject of the membership and escalation guards, and it must live in the token's own tenant."
      ],
      [
        "Instance split",
        "CONTROL_PLANE_ENABLED",
        "Administrative services are only registered when the control plane is enabled. Runtime deployments serve only the PDP, token introspection, and the read-only peer calls (policy bundle, default tenant, user reads)."
      ],
      [
        "Rate limits",
        "600 req/min",
        "Per-principal rate limiting (600 requests per minute by default) applies after authentication; throttled callers receive ResourceExhausted."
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
        "The caller's policy bundle does not allow the mapped permission, the method is unclassified, or a boundary check (tenant, instance role, on-behalf-of) failed."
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
        "Internal",
        "13",
        "An unexpected server-side failure."
      ]
    ]
  }
];
