# Glossary

Words from these guides, in plain language. The most important ones are explained with an example under [The words we use](#identity-types).

## People and companies

| Word | Meaning |
|---|---|
| Account, user | A person who can sign in |
| Account pages | Where people change their own data, password and devices |
| Administrator | Somebody with a role that allows them to change things in the console |
| Console | The pages where you manage Auth |
| First tenant | The one you created in the [setup](#setup). Its administrators can manage the others. |
| Identity | The connection between an account and one way to sign in, such as Google |
| Invitation | An email that lets somebody create an account, with roles you chose |
| Member | Somebody on the team of a tenant |
| Owner | The one person a tenant belongs to |
| Registration flow | A sign-up link with its own rules and roles |
| Tenant | A company or customer with its own people, apps, rules and look |

## Applications and APIs

| Word | Meaning |
|---|---|
| API | Something of yours that apps ask for data. Auth protects it. |
| Application, client | A program that uses Auth to sign people in |
| Client ID | The name of an application. It is not secret. |
| Client secret | The password of an application. Only for apps with a server. |
| Confidential client | An app that can keep a secret, because it has a server |
| CORS | The browser's rule about which websites may call an API |
| Machine-to-machine | A program that signs in for itself, without a person |
| Permission | The right to do one thing, such as `orders:read` |
| Public client | An app that cannot keep a secret, such as one in a browser or on a phone |
| Return address, redirect URI | Where people come back to your app after signing in |
| Service | A group of APIs, and the identity of a program |

## Signing in

| Word | Meaning |
|---|---|
| Authenticator app | An app that shows a new code every 30 seconds. Also called TOTP. |
| Backup code | A code that works once, for when the phone is lost |
| Lockout | A pause after too many wrong passwords |
| Magic link | A link by email that signs you in without a password |
| OTP | A code that works once, sent by email or SMS |
| Passkey | Signing in with a fingerprint, face or security key. It cannot be given to a fake page. |
| Second factor, MFA | A second proof after the password |
| Sign-in provider | Somebody else who checks who a person is, such as Google |
| Step-up | Asking for the second factor again before something sensitive |
| Trusted device | A device that is not asked for the second factor for some days |

## OAuth and tokens

| Word | Meaning |
|---|---|
| Access token | The short-lived proof that an app shows to an API |
| `acr` | How strong the sign-in was. `2` means with a second factor. |
| Audience, `aud` | For whom a token is meant |
| Authorization code | A code that your app exchanges for tokens. It works once. |
| CIBA | Signing in on one device by approving on another |
| Claim | One piece of information in a token |
| Consent | The person agrees that an app may see their data |
| Device code | Signing in on a television by typing a code on a phone |
| Discovery | An address where apps read all settings of the issuer |
| DPoP | Binds a token to a key, so a stolen token is useless |
| ID token | Tells the app who signed in |
| Issuer, `iss` | Who made a token. It is `APP_PUBLIC_HOSTNAME`. |
| JWKS | The public keys that apps use to check tokens |
| JWT | The format of the tokens: readable, and signed |
| OAuth 2.0 | The standard for giving apps limited access |
| OpenID Connect, OIDC | The standard on top of it for signing in |
| PAR | The app sends its sign-in request to Auth first, away from the browser |
| PKCE | Protects the authorization code, so only the app that asked can use it |
| Refresh token | Gets a new access token without asking the person again |
| SAML | An older standard for signing in, still common in companies |
| Scope | What an app asks for, such as `email` |
| Session | The time in which somebody is signed in |
| Subject, `sub` | The ID of the person or program in a token |
| Token exchange | Giving one token to get another, for example to act for somebody |

## Permissions

| Word | Meaning |
|---|---|
| PDP | The part that answers "may they do this?" |
| Policy | A list of what is allowed and what is not |
| Policy bundle | All policies of a service in one file, to decide without asking each time |
| Role | A set of permissions with a name, that you give to people |
| System role | A role that Auth needs itself. You cannot delete it. |
| Workload identity | A program proves who it is with its platform, such as Kubernetes, without a secret |

## Logs and events

| Word | Meaning |
|---|---|
| Audit log | Who changed what |
| Event | A message that something changed, for other systems |
| Replay | Sending an old event again |
| Request ID | The number of one request. It connects the answer, the logs and the audit log. |
| Sign-in log | Who signed in, or tried to |
| Signing secret | Proves that a webhook comes from Auth |
| Webhook | An address of yours that Auth calls when something happens |

## Running it

| Word | Meaning |
|---|---|
| Control plane | Another system manages Auth, over gRPC |
| gRPC | A fast way for services to talk to each other |
| Migration | A change of the database tables for a new version |
| mTLS | Both sides of a connection show a certificate |
| OpenTelemetry | A standard for sending logs and traces |
| Proxy | The server in front that handles HTTPS |
| Readiness | Auth can do its work, not only run |
| Secret store | A safe place for passwords and keys, such as Vault |
| Signing key | Signs the tokens. Changing it regularly is called rotation. |

## Easy to mix up

| This | Is not | Because |
|---|---|---|
| Signing in | Permission | One says who you are, the other what you may do. |
| Access token | ID token | One is for the API, the other for the app. |
| Scope | Permission | The app asks for a scope. The person has a permission. |
| Member | User | A member manages the tenant. A user only signs in to your apps. |
| Application | Service | An application signs people in. A service offers APIs. |
| Sign-in log | Events | You read the log. Your systems receive the events. |
