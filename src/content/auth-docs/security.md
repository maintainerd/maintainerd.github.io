# Security controls

The rules that protect the accounts of a tenant. A new tenant starts with safe values, so change one only when you know why.

In the console, open **Security**. Each tenant has its own rules. Every change asks for your second factor and is written to the [audit log](#audit), with the value before and after.

## Passwords

Long beats complicated. Auth asks for 12 characters and refuses passwords that are common or known from leaks. It does not insist on signs and capitals, because that leads to `Password1!`.

| Rule | Field | Starts as |
|---|---|---|
| Shortest length | `min_length` | 12 |
| Longest length | `max_length` | 128 |
| Must contain capitals, small letters, numbers, signs | `require_uppercase`, `require_lowercase`, `require_number`, `require_symbol` | Off |
| Refuse common passwords | `reject_common_passwords` | On |
| Refuse passwords from known leaks | `check_hibp` | On |
| Strength from 0 to 4 | `min_strength_score` | 2 |
| Old passwords that cannot be used again | `password_history_count` | 5 |
| Must be changed after so many days | `max_age_days` | 0, never |
| A temporary password works for | `temporary_password_validity_hours` | 72 hours |
| How it is stored | `hash_algorithm` | `argon2id` |

The check for leaks sends only the first five characters of a scrambled form to Have I Been Pwned, never the password. If that service is down, the password is accepted.

## Second factor

| Rule | Field | Starts as |
|---|---|---|
| Off, optional or required | `mode` | Optional |
| Allowed ways | `allowed_methods` | Authenticator app, passkey, backup codes |
| Allow SMS, allow email codes | `allow_sms`, `allow_email_otp` | Off |
| Time to set one up when it becomes required | `grace_period_days` | 30 days |
| The same for administrators | `admin_grace_period_days` | 0, at once |
| A trusted device is not asked again for | `trusted_device_period_days` | 14 days |
| Ask again before sensitive actions | `require_mfa_for_sensitive_actions` | On |
| Such a check is good for | `step_up_ttl_minutes` | 5 minutes |
| Name in the authenticator app | `totp_issuer` | Maintainerd-Auth |
| Backup codes | `recovery_codes_count` | 10 |

Only allow SMS if you must. Text messages can be intercepted, and they cost money. See [Second factor and step-up](#mfa).

## Sessions

| Rule | Field | Starts as |
|---|---|---|
| An access token is valid for | `access_token_ttl_minutes` | 15 minutes |
| A refresh token is valid for | `refresh_token_ttl_days` | 30 days |
| Signed out after doing nothing for | `idle_timeout_minutes` | 30 minutes |
| Signed out in any case after | `absolute_timeout_hours` | 24 hours |
| Sessions at the same time | `max_concurrent_sessions` | 5 |
| A refresh token works only once | `rotate_refresh_tokens` | On |
| Sign out everywhere after a new password | `revoke_sessions_on_password_change` | On |

One application can have shorter times, but never longer ones. See [Tokens and sessions](#tokens-sessions).

## Tokens

| Rule | Field | Starts as |
|---|---|---|
| How tokens are signed | `signing_algorithm` | `RS256`, or `PS256` |
| Require PKCE | `require_pkce` | On. Apps without a secret always need it. |
| Clocks may differ by | `clock_skew_leeway_seconds` | 30 seconds |
| Put roles and the tenant in the tokens | `additional_id_token_claims`, `additional_access_token_claims` | Both |

## Lockout

After too many wrong passwords, the account is locked for a while. Each further lockout is longer.

| Rule | Field | Starts as |
|---|---|---|
| Wrong tries before it locks | `max_failed_attempts` | 5 |
| Counted within | `observation_window_minutes` | 15 minutes |
| Locked for | `lockout_duration_minutes` | 30 minutes |
| At most | `max_lockout_duration_minutes` | 60 minutes |
| Tell the person | `notify_user_on_lockout` | On |

An administrator can [unlock](#users-invites) somebody at once.

## Signing up

| Rule | Field | Starts as |
|---|---|---|
| People can sign up themselves | `self_registration_enabled` | On |
| The email must be confirmed | `require_email_verification` | On |
| The phone number must be confirmed | `require_phone_verification` | Off |
| Only these email domains | `allowed_email_domains` | All |
| Never these email domains | `blocked_email_domains` | None |
| Sign-ups from one address in an hour | `registration_rate_limit_per_ip_per_hour` | 10 |
| A closed account is kept for | `account_deletion_grace_days` | 14 days |

**If your company is the only user, turn off signing up** and [invite](#users-invites) people instead. A blocked domain also stops invitations and new accounts from Google and others. An allowed domain counts only for signing up.

The sign-up page has no captcha yet, so leave that switch off.

## Threat detection

Auth looks for patterns that one account alone does not show.

| It notices | What it does | Starts as |
|---|---|---|
| One address with many wrong passwords | Counts as a risk. A very high risk is blocked. | On |
| One address that tries many accounts | The same | On |
| Two sign-ins from places too far apart | Writes it to the log | On |
| A device that was never used before | Sends the person an email, and writes it to the log | On |
| A password that appears in a leak | Checks at sign-in | On |
| A risky sign-in | Asks for the second factor | Off |

A device is a browser on a system, such as Chrome on Android. A new address or an update of the browser does not count, and neither does the first device of an account. The email goes only to a confirmed address. People who sign in with Google or another provider get such messages from there.

## Allowed addresses

Under **IP Rules**, you decide from where people can sign in. A rule is one address or a range, such as `198.51.100.0/24`, for IPv4 or IPv6.

| Your rules | Who gets in |
|---|---|
| None | Everybody |
| Only blocked ones | Everybody except those |
| At least one allowed one | Only those |

A block always wins. A rule that would lock you out yourself is refused.

Auth must know the real address of people for this. Behind a proxy, set `TRUSTED_PROXY_CIDRS`, see [Deployment](#deployment).

## Limits for everybody

These count for the whole installation. When you reach one, the answer is `429`, with the time to wait.

| What | Limit |
|---|---|
| All requests of one address to the public API | 600 in a minute |
| Failed sign-ins of one address | 20 in a minute |
| Sign-ups and messages of one address | 10 in a minute |
| Tokens for one application | 600 in a minute |

They are set in the [environment](#environment). A tenant can have a lower limit of its own under **Settings**.

## What is always on

You cannot turn these off, and you do not have to do anything for them.

- Passwords and refresh tokens are stored only as hashes. Secrets are encrypted.
- Cookies cannot be read by scripts, and only travel over HTTPS.
- A changing request from a browser needs a second proof, so other websites cannot send one.
- The tenant comes from the address and the application, never from what the caller claims.
- Tokens of other apps cannot open the account pages or the console.
- Auth does not connect to private addresses on request of a user.
- Wrong password and unknown account get the same answer, in the same time.

## Who may change the rules

| Permission | Allows |
|---|---|
| `security-setting:read`, `security-setting:update` | Everything above except addresses |
| `ip-restriction-rule:read`, `:create`, `:update`, `:delete` | Allowed addresses |
| `security:rotate-keys` | Signing keys |

## Before real users come

- [ ] Administrators must have a second factor.
- [ ] Signing up is off, or you want strangers to sign up.
- [ ] Email works, or nobody can reset a password.
- [ ] Your own account has backup codes, stored somewhere safe.
- [ ] Somebody reads the [sign-in log](#audit) now and then.

Found a security problem in Auth itself? Please [tell us privately](https://github.com/maintainerd/maintainerd-auth/blob/main/SECURITY.md).
