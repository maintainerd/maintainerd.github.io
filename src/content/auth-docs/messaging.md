# Email and SMS

Auth sends invitations, codes, links and notices. For that it needs a service that delivers them. Without one, nothing is sent.

In the console, open **Messaging**. Every tenant can have its own settings. A tenant without them uses those of the first tenant.

## Email

Auth speaks SMTP, so any mail service works: Amazon SES, Mailgun, SendGrid, Postmark, Resend, Gmail or your own server. Use the SMTP credentials of the service, not its API key.

| Field | What to enter |
|---|---|
| Host and port | From your mail service, usually port 587 with TLS or 465 with SSL. |
| Username and password | The SMTP credentials. The password is stored encrypted and never shown again. |
| From address and name | Who the message comes from. Your mail service must allow this address. |
| Reply-to | Where answers go. |

So your emails do not land in the spam folder, set up SPF, DKIM and DMARC for your domain. Your mail service explains how.

A mail server inside your own network is blocked at first, because Auth does not connect to private addresses. Allow it with `OUTBOUND_ALLOWED_HOSTS` or `OUTBOUND_ALLOWED_CIDRS` in the [environment](#environment).

## SMS

| Service | What it needs |
|---|---|
| Twilio | Account SID, auth token, and a number |
| Amazon SNS | Key ID, secret key and region |
| Vonage | API key, API secret, and a number or name |

Text messages cost money, and some people send thousands of them on your bill. Set the **Daily send limit** of the tenant. `SMS_GLOBAL_DAILY_LIMIT` caps the whole installation as well.

After that, allow SMS as a [second factor](#mfa) if you want it. It is off at first.

## What needs which

| Works only with email | Works only with SMS |
|---|---|
| Invitations | Signing in with a code by SMS |
| Confirming an email | SMS as second factor |
| Forgotten password | Confirming a phone number |
| Signing in with a link | |
| Notices about the account | |

## Change the texts

The texts and the look of the messages are under [Branding and templates](#branding).

## Test it

Invite yourself with a second address. If nothing arrives, look at the log of the server: it names the answer of the mail service.

On your own computer, you do not need a mail service. Set `MAINTAINERD_DEV_LOG_OTP=true` and read the codes in the log. Never do this with real users.
