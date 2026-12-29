# Signing in and signing up

What people see when they open your app, and where you change it.

## What the page shows

The sign-in page only offers what works for this application right now.

| People see | When |
|---|---|
| Email and password | Always, unless you switch the built-in provider off for the application. |
| A link by email | Magic links are allowed for the application, and email works. |
| A code by SMS | SMS sign-in is set up. |
| Buttons for Google, Microsoft and others | The [provider](#identity-providers) is active and connected to the application. |
| Sign up | [Sign-up](#registration-flows) is open. |
| Forgot password | The built-in provider is used. |

The logo, colors and links come from the theme of the application, or else from the active theme of the tenant. See [Branding](#branding).

## Signing in, step by step

1. Your app sends the browser to Auth.
2. Auth finds the tenant from the address, and the application from the request.
3. The person proves who they are, with a password or in another way.
4. If your rules ask for it, a [second factor](#mfa) follows.
5. If the application asks for consent, the person sees what it wants to know and agrees.
6. The browser returns to your app.

Somebody who is already signed in skips most of this and comes straight back.

## Signing up

People enter an email and a password. They are never asked for a username; Auth makes one from the email. With a [registration flow](#registration-flows), the page can ask for more.

By default, they have to confirm the email with a code before they can sign in.

If the email already has an account, the page gives the same answer as for a new one, and the owner gets an email instead. This way, nobody can find out who has an account.

## Forgotten password

Auth sends a link that works once. After the change, every session ends and trusted devices are forgotten. If the person came from your app, they return to it.

## Too many tries

After 5 wrong passwords within 15 minutes, the account is locked for 30 minutes, and for longer if it goes on. The owner gets an email. An administrator can unlock it on the page of the user.

There is also a limit for each internet address, because a program can try many accounts. An office or a school is one address: see `AUTH_FAIL_RATE_PER_MINUTE` and `AUTH_RATE_PER_MINUTE` in [Environment variables](#environment).

Change the lockout in the console under **Security**, in **Lockout Policy**.

## If something goes wrong

| What you see | Why |
|---|---|
| A provider has no button | It is not active, not connected to this application, or not tested yet. |
| No email arrives | [Email delivery](#messaging) is not set up, or the message is in the spam folder. |
| "Sign-in for this organization is not available" | The tenant is not active. |
| The page returns to the start instead of the app | The return address is not registered in the application. |
| Somebody is locked out | Too many wrong tries. Wait, or unlock the account. |
