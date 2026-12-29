# Registration flows

A registration flow is a sign-up link of its own. It belongs to one application, asks for the fields you need, and gives new people the right roles.

You do not need one to let people sign up. Use a flow when some people should start differently, for example partners who get a partner role.

## Open or close sign-up

These rules apply to the whole tenant. In the console, open **Security** and then **Registration Configuration**.

| Rule | Starts as |
|---|---|
| People may sign up by themselves | Yes, except in the first tenant, where only invited people get in |
| The email must be confirmed | Yes |
| A phone number must be confirmed | No |
| Allowed and blocked email domains | None |
| Sign-ups from one address per hour | 10 |
| Waiting time before a deleted account is erased | 14 days |

An application can close sign-up for itself, with **Allow registration** on its page. A sign-in provider can too.

## Create a flow

In the console, open **Authentication**, then **Registration Flows**, and create one.

| Field | What it does |
|---|---|
| Name | Part of the link, so changing it later breaks links that are already out. Lowercase letters, numbers, `-` and `_`. |
| Client | The application people sign up for. It gives the page its look, and cannot be changed later. |
| Status | An inactive flow refuses everybody. |
| Require email verification | A flow can be stricter than the tenant, never looser. |
| Required registration fields | Full name, email or phone, beside the password. |
| Roles | What people get on top of the `registered` role that everybody has. |

You can only choose roles whose permissions you have yourself.

The page of the flow shows what a new person goes through, and the link to share.

## Use it with an invitation

Choose a flow when you [invite somebody](#users-invites). They then get its roles, and the page has the look of its application. An invitation also works when sign-up is closed.

Some flows belong to the system and give powerful roles. They have no link and work only with an invitation.

## If something goes wrong

| What you see | Why |
|---|---|
| There is no sign-up on the page | It is closed for the tenant, the application or the provider. |
| The link is refused | The flow is inactive or was renamed. |
| Somebody cannot sign in after signing up | The email is not confirmed yet. Check that [email delivery](#messaging) works. |
| New people can do too much | Look at the roles of the flow. |
