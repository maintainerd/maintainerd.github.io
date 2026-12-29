# What happens at sign-in

Follow one sign-in from the first click to the last, to see who does what.

## Step by step

1. Jane opens the web shop and chooses **Sign in**.
2. The shop makes a random `state` and a PKCE code, keeps them, and sends the browser to Auth.
3. Auth finds the tenant from the address, and the application from `client_id`. It checks the return address. If that is wrong, it stops here and says so, and never sends anybody to an unknown place.
4. If Jane is still signed in from another app, Auth skips to step 7.
5. The sign-in page opens, with the look of the shop and only the ways to sign in that the shop allows.
6. Jane signs in, with a second factor if your rules ask for one.
7. If the shop needs consent and has not got it yet, Jane sees what it wants to know.
8. Auth sends the browser back to the shop, with a code that works once.
9. The server of the shop exchanges the code for tokens. The browser never sees this.
10. The shop checks the tokens and starts its own session. Jane is in.

## Two sessions

After this, Jane has a session with Auth and one with the shop. They end separately.

- When Jane signs out of the shop, the shop should also send her to the [end-session address](#oauth-oidc). Otherwise the next click on **Sign in** brings her straight back in.
- When an administrator closes the account, Auth ends its own session and tells every app that registered a back-channel logout address.

## Why a page of its own

- Your app never touches a password, so it cannot lose one.
- A new way to sign in works in all your apps on the day you turn it on.
- People learn one page, on one address, and notice a fake one.

## Use your own address

The page is at `https://identity.auth.example.com`, or whatever you set as `APP_FRONTEND_IDENTITY_HOSTNAME`. Other tenants get their name in front. The [look](#branding) is yours too.
