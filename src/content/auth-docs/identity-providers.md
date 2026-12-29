# Sign-in providers

Let people use an account they already have, such as Google, Microsoft or the system of their company. Your apps notice nothing: they talk to Auth, and Auth talks to the provider.

## Which ones work

| Provider | How it connects |
|---|---|
| Google, Microsoft, LinkedIn, GitLab | OpenID Connect |
| GitHub, Facebook, X | OAuth 2.0 |
| Auth0, Amazon Cognito | OpenID Connect |
| Okta, Ping, Keycloak and any other with SAML 2.0 | SAML |
| Another installation of Maintainerd Auth | OpenID Connect |

Every tenant also has the built-in provider: email and password, passkeys, and codes. It cannot be deleted. An application that should only use the login of your company does not have to show it.

## Connect a provider

In the console, open **Authentication**, then **Identity Providers**, and create one. The form goes step by step.

1. **Provider.** Choose who should check your users.
2. **Connect.** Copy the redirect address from Auth into the provider. Then copy the client ID and secret from the provider into Auth. The form links to the right page and explains where to find them.
3. **Who can use it.** Choose the applications that show the button, and whether new people get an account at their first sign-in.
4. **Test.** Auth checks that the provider answers and that its keys can be read. Then you turn it on.

A new provider stays off until you turn it on, so nobody sees a button that does not work. Try it once with your own account.

The redirect address looks like this. It must be the same in both places:

```text
https://identity-api.auth.example.com/api/v1/oauth/callback/<identifier>
```

## Where to find the client ID and secret

| Provider | Where |
|---|---|
| Google | [Google Cloud console](https://console.cloud.google.com/apis/credentials), **Credentials**: create an OAuth client ID of the type web application. |
| Microsoft | [Microsoft Entra admin center](https://entra.microsoft.com), **App registrations**: register an app with a web redirect address, then create a client secret. The issuer contains your directory ID. |
| GitHub | [Developer settings](https://github.com/settings/developers), **OAuth Apps**. One GitHub app has one callback address, so make one for each installation. |
| GitLab | **Applications** in the settings of a user, a group or the whole server. Choose confidential, with the scopes `openid`, `profile` and `email`. |
| LinkedIn | [LinkedIn developers](https://www.linkedin.com/developers/apps): create an app and add the product Sign In with LinkedIn using OpenID Connect. |
| Facebook | [Meta for Developers](https://developers.facebook.com/apps): create an app and add Facebook Login. |
| X | [X developer portal](https://developer.x.com): create an app and turn on user authentication with OAuth 2.0. |
| Auth0 | **Applications** in the dashboard: create a regular web application. The issuer is your Auth0 domain. |
| Cognito | The app client of your user pool, with a secret and the authorization code flow. The issuer is `https://cognito-idp.<region>.amazonaws.com/<pool id>`. |
| Another Maintainerd Auth | Ask its administrator to create a [web app with a server](#clients) for you. |

The secret is stored encrypted, and nobody can read it back.

## Connect the login of a company with SAML

SAML needs values in both directions.

1. Create the provider in Auth and choose SAML. Auth shows the entity ID, the ACS address and a metadata file.
2. Give them to the administrator of the other system. Most systems, such as Okta or Entra ID, import the metadata file.
3. Ask for three values back: the SSO address, the entity ID and the signing certificate.
4. Enter them, choose the applications, and turn it on.

Auth accepts only signed answers that belong to a request it has made. It can sign its own requests, and it supports signing out on both sides. You can have two certificates at the same time, so changing one causes no break.

Auth cannot be the SAML provider for another app. Such an app needs OpenID Connect or OAuth 2.0.

## The first sign-in of a new person

What happens depends on two switches of the provider:

| Switch | On | Off |
|---|---|---|
| Create the account at the first sign-in | They get an account by themselves. | Only people who have an account can use the provider. |
| Allow registration | They can also sign up through the provider. | They cannot. |

The [rules of the tenant](#registration-flows) count too: a blocked email domain stays blocked, and a tenant that is closed for sign-up stays closed.

If the email already belongs to an account, Auth never connects the two in silence. It shows both and asks the person to sign in once with the old account. This way, nobody can take over an account with a made-up email.

## Send a company straight to its login

Add the email domains of the company to the provider. Somebody who types such an address on the sign-in page is sent to the right login.

An app can also skip the sign-in page and go straight to one provider, with `idp_hint=<identifier>` in the sign-in request.

## Signing out

If the provider supports back-channel logout, register `https://identity-api.auth.example.com/api/v1/federation/oidc/backchannel-logout/<identifier>` there. When somebody signs out at the provider, their sessions in Auth end too.

## If something goes wrong

| What you see | Why |
|---|---|
| The button is missing | The provider is off, or not connected to this application. |
| The provider complains about the redirect address | It is not registered in exactly the same way. |
| "Invalid client" from the provider | The secret is wrong or has run out. Microsoft's run out after some time. |
| A person cannot get in, others can | They have no account yet, and creating one at the first sign-in is off. Or, with some providers, they are not allowed to use the app there. |
| The issuer does not match | Copy it from the settings of the provider, without a `/` at the end if theirs has none. |
| SAML worked until today | The certificate of the other side has probably changed. |
