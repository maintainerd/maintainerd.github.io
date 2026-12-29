# Examples

Five common set-ups, from start to end. Each one names the pages with the details.

## A website with sign-in

1. Create an [application](#clients) of the type website with a server.
2. Add `https://shop.example.com/callback` as return address.
3. Put the issuer, client ID and secret into your app, and use the code from [Web app with a server](#web-app).
4. Give it your [logo and colors](#branding).

## An app in the browser with its own API

1. Create the [API](#resources) with the permissions `orders:read` and `orders:write`.
2. Create a role "customer" with `orders:read`, and a role "warehouse" with both.
3. Create a single page app and connect it to the API.
4. In the app, ask for a token with `audience` set to the API. See [Single-page app](#spa).
5. In the API, check the token and look for the permission. See [Protect an API](#protect-api).
6. To give every new customer their role, use a [registration flow](#registration-flows).

## Employees sign in with the company login

1. Connect the login of your company as a [provider](#identity-providers): Microsoft or Google directly, others with SAML.
2. Turn on creating an account at the first sign-in, and add the email domain of your company.
3. In the application, connect this provider and disconnect the built-in one.
4. Test it with your own account before you tell everybody.

## A nightly job calls your API

1. Create an application of the type job or service, and connect it to the API.
2. Give it the permission it needs, and nothing more.
3. The job asks for a token at the start of each run. See [Service or job without a user](#m2m).
4. If it runs in Kubernetes or GitHub Actions, use [workload identity](#workload-identity) and forget about secrets.

## A product for many companies

1. Create a [tenant](#tenants-members) for each customer, and invite its owner.
2. The owner invites their people, chooses a look and connects the company login, without your help.
3. In your app, take the tenant from `tenant_id` in the token, and show each customer only their own data.
4. Subscribe a [webhook](#events-webhooks) to `tenant.created` and `tenant.deleted` to set up and clean up your side.
