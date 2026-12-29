# Observability

How to see whether Auth is well, and what it is doing.

## Health

| Address | Question | Use it for |
|---|---|---|
| `/livez` | Is it running? | Restart it when this fails |
| `/readyz` | Can it work? It checks PostgreSQL, Redis and the keys. | Send it traffic only when this is `200` |

Ask them on port 8082, which stays inside your network. There, `/readyz` also names the part that fails.

## Metrics

Prometheus finds them at `/metrics` on port 8082. They are always on.

| Metric | Watch it because |
|---|---|
| `http_server_request_duration_seconds` | Shows how many requests there are, how long they take, and errors |
| `auth_events_total` | Many failed sign-ins mean somebody is guessing, or something broke |
| `security_denials_total` | Refused access, limits and blocked addresses |
| `audit_write_failures_total` | **Must stay 0.** Otherwise the audit log has a gap. |
| `jti_denylist_fallbacks_total` | Redis does not answer, and PostgreSQL does its work |
| `build_info` | Which version is running |

A good start for alerts:

- `/readyz` fails for more than a minute
- `audit_write_failures_total` goes up
- Failed sign-ins are far above normal
- More than one in a hundred requests ends with a `5xx`

## Logs

Auth writes one JSON line for each event to its standard output. Your container platform collects them.

```bash
docker logs auth 2>&1 | jq 'select(.level == "ERROR")'
```

Passwords, tokens and codes are never written. `LOG_LEVEL` sets how much you see.

## Traces

Traces show where the time of a request goes. Send them, together with the logs, to any system that speaks OpenTelemetry:

```env
OTEL_ENABLED=true
OTEL_EXPORTER_OTLP_ENDPOINT=http://otel-collector:4317
```

## Follow one request

Every answer has a request ID in the header `X-Request-ID`. The same ID is in the server log and in the [audit log](#audit), next to the trace ID. When somebody reports a problem, ask for it first.
