# Events and webhooks

Let your other systems know when something changes in Auth. For example: create a customer in your billing when a tenant is created, or close access when an account is closed.

There are two ways. With a **webhook**, Auth calls an address of yours. With **RabbitMQ**, Auth puts a message on your broker. Most people want a webhook.

In the console, open **Events & Webhooks**.

## Create a webhook

1. Build an address that accepts `POST` requests over HTTPS. The code is below.
2. In the console, choose **Create Webhook** and enter the address.
3. **Copy the signing secret.** You see it only once.
4. Choose the events. To pick them one by one, turn off **every event type** and use the **Events** tab.
5. Change something, such as the name of a test user, and look at the **Deliveries** tab.

| Setting | Starts as | Notes |
|---|---|---|
| Tries after a failure | 3 | From 0 to 10 |
| Time to answer | 30 seconds | From 1 to 120 |

A tenant can have 50 webhooks. Use one for each system, so each has its own secret.

## What you receive

```json
{
  "event_id": "9c8e0b3e-2c7b-4fc3-8e13-6c6b083e8f21",
  "event_type": "user.updated",
  "event_version": 1,
  "tenant_id": "770e8400-e29b-41d4-a716-446655440001",
  "actor_user_id": "880e8400-e29b-41d4-a716-446655440002",
  "subject_id": "1b9d6bcd-8f89-4b98-84a7-f0ef70cc7f8a",
  "subject_type": "user",
  "changed_fields": ["email", "status"],
  "payload": {},
  "occurred_at": "2026-12-30T10:15:30Z",
  "trace_id": "f7b1f95f0bb94416a9911f6d2fc8f1f4",
  "request_id": "req_01JZ9H6Z8Q6WBN9JZ9M3YAVK2P"
}
```

| Field | Meaning |
|---|---|
| `event_id` | The ID of the event. It stays the same when Auth tries again. |
| `event_type` | What happened. All of them are in the list below. |
| `tenant_id` | In which tenant |
| `actor_user_id` | Who did it. Empty when it was a machine. |
| `subject_id`, `subject_type` | What was changed |
| `changed_fields` | Which fields changed, without their values |

An event says **what** changed, not the new values. So no personal data travels with it. If you need the details, ask the [API](/services/auth/api/).

These headers come with it:

| Header | Meaning |
|---|---|
| `X-Maintainerd-Signature-256` | Proof that it comes from Auth |
| `X-Maintainerd-Timestamp` | When it was signed |
| `X-Maintainerd-Event`, `X-Maintainerd-Event-Id` | Type and ID of the event |
| `X-Maintainerd-Delivery`, `X-Maintainerd-Attempt` | This delivery, and which try it is |

## Check the signature

Anybody can send something to your address. Only Auth can sign it.

```text
signature = "sha256=" + HMAC_SHA256(secret, timestamp + "." + body)
```

Use the body exactly as it arrived, before you read it as JSON. In Node.js:

```js
import crypto from "node:crypto";
import express from "express";

const app = express();
const secret = process.env.MAINTAINERD_WEBHOOK_SECRET;

app.post("/maintainerd", express.raw({ type: "application/json" }), async (req, res) => {
  const timestamp = req.header("X-Maintainerd-Timestamp") ?? "";
  const received = Buffer.from(req.header("X-Maintainerd-Signature-256") ?? "");

  // Refuse anything older than five minutes.
  if (!(Math.abs(Date.now() / 1000 - Number(timestamp)) <= 300)) return res.sendStatus(401);

  const expected = Buffer.from(
    "sha256=" + crypto.createHmac("sha256", secret).update(`${timestamp}.`).update(req.body).digest("hex")
  );
  if (received.length !== expected.length || !crypto.timingSafeEqual(received, expected)) {
    return res.sendStatus(401);
  }

  const event = JSON.parse(req.body.toString("utf8"));

  // Save it first and do the work afterwards. saveOnce returns false for an ID it knows.
  if (await saveOnce(event.event_id, event)) queueWork(event);
  res.sendStatus(204);
});
```

`saveOnce` and `queueWork` are yours: a table with `event_id` as its key, and whatever you use for background work.

## Four rules for your side

1. **The same event can arrive twice.** Remember the ID and skip it the second time.
2. **The order can change.** Before something important, ask the API how it is now.
3. **Answer quickly.** Save the event, answer, and work afterwards.
4. **Answer with a `2xx` only when it is saved.** Everything else, also a redirect, counts as a failure, and Auth tries again.

## When it fails

Auth waits a little longer after each try. When all tries are used up, the delivery is given up, and you can see why under **Deliveries**.

After 10 events in a row that could not be delivered, Auth turns the webhook off. Repair your side and choose **Activate Webhook**.

**Replay** sends an old event again, with the same ID.

Nothing is lost when Auth restarts in between. The event is saved together with the change, and sent afterwards.

## All events

### Users

| Event | When |
|---|---|
| `user.created` | An account was created. |
| `user.updated` | Personal data changed. |
| `user.status_changed` | It was closed, opened or locked. |
| `user.deleted` | It was deleted. |
| `user.role_assigned`, `user.role_removed` | Somebody got or lost a role. |
| `identity.linked`, `identity.unlinked` | A sign-in provider was connected or removed. |

### Tenants

| Event | When |
|---|---|
| `tenant.created`, `tenant.updated`, `tenant.deleted` | A tenant was created, changed or deleted. |
| `tenant.status_changed` | It was suspended or opened again. |
| `tenant_member.added`, `tenant_member.removed` | Somebody joined or left the team. |
| `tenant_member.ownership_transferred` | The owner handed it to somebody else. |
| `tenant_member.ownership_reassigned` | An administrator of the first tenant chose a new owner. |

### Permissions

| Event | When |
|---|---|
| `role.created`, `role.updated`, `role.deleted` | A role changed. |
| `role.permissions_changed` | A role allows more or less. |
| `permission.created`, `permission.updated`, `permission.deleted` | A permission changed. |
| `policy.created`, `iam.policy.updated`, `policy.deleted` | A policy changed. |
| `iam.role.policy.attached`, `iam.role.policy.detached` | A policy was connected to a role, or removed. |
| `iam.service.policy.assigned`, `iam.service.policy.removed` | The same for a service |

### Applications, APIs and services

| Event | When |
|---|---|
| `client.created`, `client.updated`, `client.deleted` | An application changed. |
| `client.status_changed` | It was turned on or off. |
| `client.secret_rotated` | It got a new secret. |
| `api.created`, `api.updated`, `api.status_changed`, `api.deleted` | An API changed. |
| `service.created`, `service.updated`, `service.status_changed`, `service.deleted` | A service changed. |

### Sessions

| Event | When |
|---|---|
| `session.revoked` | Somebody was signed out. |
| `token.revoked` | A token was ended. |

## Which ones do I need?

| Your system | Events |
|---|---|
| A list of users somewhere else | `user.created`, `user.updated`, `user.status_changed`, `user.deleted` |
| An API that remembers permissions | `user.role_assigned`, `user.role_removed`, `role.permissions_changed`, `iam.policy.updated` |
| Billing for each customer | `tenant.created`, `tenant.status_changed`, `tenant.deleted` |
| Security alerts | `session.revoked`, `user.status_changed`, `client.secret_rotated` |

Failed sign-ins are not events. They are in the [sign-in log](#audit).

Under **Event Types**, you can turn an event off for the whole tenant.

## With RabbitMQ

1. Set the address in the [environment](#environment):

   ```env
   RABBITMQ_URL=amqps://maintainerd-auth:secret@rabbitmq.example.internal:5671/
   ```

2. In the console, under **Event Routes**, choose the events of this tenant.
3. Connect your queue to the exchange `maintainerd-auth.events`. The routing key is the type of the event, so `user.*` brings everything about users.

The messages have the same content as a webhook, without a signature. The rules above count here too. If several tenants use the broker, look at `tenant_id`.

## Permissions

| Permission | Allows |
|---|---|
| `webhook-endpoint:read` | See webhooks and deliveries |
| `webhook-endpoint:create`, `:update`, `:delete` | Change them, replay deliveries, create a new secret |
| `event-route:read`, `:create`, `:update`, `:delete` | The same for RabbitMQ |

## If something goes wrong

| What you see | What to do |
|---|---|
| Nothing under **Deliveries** | The webhook is off, the event is not chosen, or it is turned off under **Event Types**. |
| The signature never fits | Use the body as it arrived. Many frameworks change it when they read the JSON. |
| The address is refused | It must be HTTPS and public. Allow one in your own network with `OUTBOUND_ALLOWED_HOSTS`. |
| "Switched off after too many failed deliveries" | Repair your side, then activate it. |
| RabbitMQ gets nothing | Check the address, the event routes, and that your queue is connected to the exchange. |
