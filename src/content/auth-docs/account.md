# Account pages

People look after their own account, so they do not have to ask you. The pages are part of the sign-in site, at `https://identity.auth.example.com`, and have the look of your tenant.

## What people find there

| Page | What they can do |
|---|---|
| Profile | Name, picture, birthday and more. They can keep several profiles and choose the first one. |
| Security | Change the email, username, phone and password. |
| Two-Factor Auth | Add and remove passkeys, an authenticator app, email or SMS codes, and get backup codes. |
| Connected accounts | Connect Google, Microsoft and others, or disconnect them. |
| Sessions | See where they are signed in, and sign out one, all others, or everywhere. |
| Trusted devices | See the devices that skip the second factor, and remove them. |
| Preferences | Language and time zone. |
| Data and privacy | Download their data, withdraw a consent, delete the account. |

## Changing the email

The new address gets a code. The old one stays in use until the code is entered, and both addresses are told about the change.

## Changing the password

People enter the current password first. Their other sessions end, unless you change that in the [session rules](#tokens-sessions). Somebody who only signs in with Google or a passkey has no password to enter.

## Confirming it is really them

Changing the email, removing a second factor, getting new backup codes and similar steps ask for the [second factor](#mfa) again, if the person has one.

## Connecting another account

If somebody signs in with Google and the email already belongs to an account, Auth asks before it connects the two. The last way to sign in cannot be removed.

## Deleting the account

The account closes at once and an email with a link to cancel arrives. After the waiting time, 14 days unless you change it, the data is erased. [Data lifecycle](#data-lifecycle) explains the details.

## Link to it from your app

Send people to `https://identity.auth.example.com/account`, or to the same path on the address of your tenant. They are already signed in there if they came from your app.
