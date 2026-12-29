# Users and invitations

Look after the people of your tenant, and bring new ones in.

## Find somebody

In the console, open **User Management**, then **Users**. Search by name, email, username or phone, and filter by status.

| Status | What it means |
|---|---|
| Active | Can sign in. |
| Pending | Has not finished signing up, most often because the email is not confirmed. |
| Inactive | Closed by an administrator, or by the person when they delete the account. |
| Suspended | Closed by an administrator. |

A locked account is still active. It was locked for a short time because of wrong passwords, and its page has a button to unlock it.

## The page of a user

The card on the left shows who the person is. The tabs show the rest:

| Tab | What it shows |
|---|---|
| Overview | How the person signs in, and where they are signed in now |
| Profiles | Name and personal details |
| Roles | What the person may do |
| Identities | Connected accounts, such as Google |
| MFA | Second factors, with a button to reset them |
| Sessions | Every sign-in, with a button to end it |
| Activity | What happened with this account |
| Consents | What the person agreed to |
| Trusted devices | Devices that skip the second factor |
| Metadata | Your own data about the person |

## Bring somebody in

An invitation is the usual way. Under **User Management**, open **Invitations**, enter the email, and choose a [registration flow](#registration-flows) if the person should get certain roles. The link works for 72 hours. The person sets a password, and the email counts as confirmed.

You can send an invitation again or withdraw it while it is pending. A new link replaces the old one.

To create an account right away, for example when you move people from another system, create a user on the **Users** page. Set a password for them and require a change at the next sign-in.

## Close an account

| Action | Use it when | What happens |
|---|---|---|
| Suspend or deactivate | Somebody left, or something looks wrong | The account closes everywhere at once: sessions end, tokens cannot be renewed, and your apps are told if they registered for it. The data stays. |
| Delete | The account is not needed any more | The same, and it leaves the list. |
| Erase | The person asked you to remove their data | Personal data is removed for good on a planned day. You can cancel until it starts. |

An access token that is already in use may work in your own API until it expires, 15 minutes by default. [Protect an API](#protect-api) explains how to avoid that.

An app on another system does not learn by itself that somebody left. Auth cannot do that yet (SCIM), so close the account there too.

## Help somebody get back in

| Problem | What to do |
|---|---|
| Forgot the password | Let them use **Forgot password** on the sign-in page. |
| Too many wrong tries | **Unlock** on the page of the user. |
| Lost the second factor | Let them use a backup code. Without one, reset the factor on the **MFA** tab. |
| Somebody else may have the password | End all sessions and require a password change. |

## Limits of an administrator

You cannot change somebody who may do more than you, or give a role that you do not have yourself. You cannot delete your own account here; use the [account pages](#account). Every action is in the [audit log](#audit), and most ask for your second factor.
