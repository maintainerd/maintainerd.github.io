# Second factor and step-up

A second factor proves that it is really you, with something you have beside your password. Auth uses it in two moments: when somebody signs in, and again before a sensitive action. The second one is called step-up.

## The factors

| Factor | Sign-in | Step-up | Good to know |
|---|:---:|:---:|---|
| Passkey or security key | Yes | Yes | The safest choice, since it cannot be typed into a wrong page. |
| Authenticator app | Yes | Yes | Any app that supports TOTP. Works without a connection. |
| Email code | Yes | Yes | Needs [email delivery](#messaging). |
| SMS code | Yes | Yes | Needs [SMS delivery](#messaging). The weakest of the four. |
| Backup code | Yes | Yes | Ten codes, each works once. For the day the phone is gone. |

Backup codes come with the authenticator app. With any other factor, people create them on the account page.

## Set the rules

In the console, open **Security** and then **MFA Configuration**. You decide which factors are allowed, whether a second factor is required, how long people have to add one, and how long a trusted device is remembered.

A new tenant starts with these rules: a second factor is optional; passkeys, authenticator apps and backup codes are allowed; email and SMS codes are off; and a trusted device is remembered for 14 days.

A factor that you switch off is refused everywhere at once, also for people who already use it.

## What people can do themselves

On the account page, people add and remove factors, name their passkeys, create new backup codes and see their trusted devices.

The first factor can be added right after signing in. To add another one, or to remove one, they confirm with a factor they already have. That way, somebody who finds an open browser cannot replace the second factor.

## Step-up

Some actions ask for the second factor again, even if you signed in a minute ago. In the console, these are for example:

- Changing roles, permissions, policies and applications
- Closing, deleting or erasing an account
- Changing members or the owner of a tenant
- Changing themes, webhooks and security settings

After a successful step-up, the token says `acr=2` for five minutes, unless you set another time. The API answers `step_up_required` when it is missing. An administrator without a second factor has to add one before the first of these actions.

For the account pages, the setting **Require MFA for sensitive actions** decides if changing an email or password asks for it too.

## Passkeys and your domain

A passkey belongs to a domain. Set `WEBAUTHN_RP_ID` to the domain above all your Auth addresses, such as `auth.example.com`, before the first person adds one. Without it, Auth uses the host of `APP_PUBLIC_HOSTNAME`, and passkeys do not work on your other addresses.

Browsers offer passkeys only under a domain name or `localhost`. With an IP address, Auth starts with passkeys switched off and says so in the log.

## When somebody loses the second factor

1. They sign in with a backup code and add a new factor.
2. Without a code, an administrator opens the user in the console and resets the factor on the **MFA** tab. This needs `user:mfa:reset` and a step-up.

Administrators cannot reset the owner of the tenant. The [runbook](https://github.com/maintainerd/maintainerd-auth/blob/main/docs/operations/operator-runbook.md#an-owner-lost-the-second-factor) explains what to do then.
