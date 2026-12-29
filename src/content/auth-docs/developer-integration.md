# Integration overview

Three ways to use Auth from your own software. Most projects need the first two.

## Let people sign in to your app

Your app sends the browser to the sign-in page of Auth and gets the person back with tokens. Auth takes care of passwords, second factors, other providers and forgotten passwords.

Start with [Connect your app](#external-app-setup). It leads to a guide for your kind of app, with code.

## Protect your API

Your API checks the token of each request and looks at the permissions in it. [Protect an API](#protect-api) shows the checks, with code for Node and Go.

## Run Auth from your own software

Everything the console does goes through an API: users, roles, applications, themes and more.

| You want to | Use |
|---|---|
| Change things in one tenant | The [REST API](/services/auth/api/) |
| Hear when something changes | [Events and webhooks](#events-webhooks) |
| Let services ask for decisions, or set up tenants by software | [gRPC](#grpc) |

## Ready-made libraries

You need none of ours; any OpenID Connect library works. These save some typing:

| Library | What it does |
|---|---|
| [`@maintainerd/maintainerd-sdk-javascript`](https://github.com/maintainerd/maintainerd-sdk-javascript) | Sign-in in the browser, checking tokens in Node, tokens for services |
| [`maintainerd-sdk`](https://github.com/maintainerd/maintainerd-sdk) for Go | Checking tokens as middleware, tokens for services |

## Which addresses to use

| Address | For |
|---|---|
| `https://identity-api.auth.example.com` | The issuer. Tokens, public keys, everything your app calls. |
| `https://identity.auth.example.com` | The sign-in page. Only browsers go there. |
| `https://console-api.auth.example.com` | The private API for administration. Keep it inside your network. |
