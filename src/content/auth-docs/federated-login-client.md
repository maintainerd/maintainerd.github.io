# A provider for one application

You may want Google in the web shop, but only the company login in the admin tool. Every application decides for itself which ways to sign in it shows.

## Set it up

1. [Connect the provider](#identity-providers) to your tenant, if you have not done it yet.
2. Open the application in the console and go to the **Identity Providers** tab.
3. Choose **Connect provider** and pick one or more.
4. Set the order of the buttons.

To take one away, choose **Disconnect** in the same list. The provider itself stays, for your other applications.

## Check it

Open your app and sign in. The page shows the look of this application, and only the providers you connected.

## Only the login of a company

Disconnect the built-in provider from the application. People then cannot use a password there any more. Test it with your own account first, and keep another way into the console for yourself.

## Skip the page

If there is only one way to sign in, your app can go straight to it. Add `idp_hint` with the identifier of the provider to the sign-in request:

```text
https://identity.auth.example.com/oauth/authorize?…&idp_hint=acme-sso
```
