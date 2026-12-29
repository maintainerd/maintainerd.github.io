# Data lifecycle

What happens to personal data in Auth, from the first sign-up to the last trace.

## What people can do themselves

On the account page, people download their data, see and withdraw what they agreed to, and delete their account.

Deleting takes two steps, so a mistake can be undone:

1. The person confirms the deletion. The account closes at once, every session ends, and an email arrives with a link to cancel it.
2. After the waiting time, 14 days unless you change it, the data is erased.

Set the waiting time in the console under **Security**, in **Registration Configuration**. With 0 days, the data is erased right away.

An administrator can cancel the deletion during the waiting time, on the page of the user.

## What administrators can do

| Action | What happens | Can it be undone? |
|---|---|---|
| Suspend or deactivate | The account closes and all sessions end. The data stays. | Yes, activate it again. |
| Delete | The account closes and leaves the list. The data stays until it is erased. | Not in the console. |
| Erase | Personal data is removed for good on the planned day. | Until it starts. The page of the user shows the day and a button to cancel. |

All of them ask for your second factor.

## What erasing does

The name, email, phone, profiles, linked accounts, second factors, devices, sessions and tokens are removed or made anonymous. The audit log keeps that something happened, without saying who the person was.

## What is removed by itself

| Data | When |
|---|---|
| Used and expired codes, challenges and tokens | Every few minutes to hours |
| Ended sessions | 30 days after they ended |
| Security events | After the retention time of the tenant |
| A deleted tenant with everything in it | After 30 days. Its name also stays reserved for 30 days. |

## Backups

Erased data is still in the backups you made before. Decide how long you keep them, and erase again after you restore an old one. The [backup guide](https://github.com/maintainerd/maintainerd-auth/blob/main/docs/operations/backup-and-restore.md) covers both.
