# Workload identity

A program that runs in Kubernetes, in a CI job or in a cloud often already has a signed token that says what it is. Workload identity accepts that token, so the program needs no secret from Auth that could leak.

## How it works

1. You tell Auth which issuer to trust, and what its tokens must say.
2. The program sends its own token to `/oauth/token` and gets an access token back.
3. The program now acts as an [application](#clients) of yours, with the permissions of that application.

Auth checks the signature with the public keys of the issuer, and that the issuer, the audience and the subject are the ones you allowed.

## Set it up

1. Create an application of the type job or service, for this program only. Connect it to the [API](#resources) it needs, and give it the permissions.
2. In the console, open **Applications** and then **Workload Identity**, and create one.

| Field | What to enter |
|---|---|
| Client | The application from step 1. You cannot change it later. |
| Issuer URL | Who signs the tokens of the program, for example `https://token.actions.githubusercontent.com` for GitHub Actions, or the issuer of your cluster |
| Audience | The identifier of the API. The token of the program must be made for it, and the new token is too. |
| Subject claim | Usually `sub` |
| Subject pattern | Which programs may use this. `*` and `?` stand for anything. |
| Allowed scopes | What the program may ask for |

**Be exact with the subject.** On GitHub, everybody shares the same issuer. `repo:acme/shop:ref:refs/heads/main` is one branch of one repository. `repo:*` would be the whole world.

## Get a token

No client ID and no secret:

```bash
curl https://identity-api.auth.example.com/api/v1/oauth/token \
  -d grant_type=urn:ietf:params:oauth:grant-type:token-exchange \
  -d subject_token_type=urn:ietf:params:oauth:token-type:jwt \
  --data-urlencode "subject_token=$PLATFORM_TOKEN" \
  -d audience=https://api.example.com/orders
```

### In GitHub Actions

```yaml
permissions:
  id-token: write

steps:
  - run: |
      PLATFORM_TOKEN=$(curl -s -H "Authorization: bearer $ACTIONS_ID_TOKEN_REQUEST_TOKEN" \
        "$ACTIONS_ID_TOKEN_REQUEST_URL&audience=https://api.example.com/orders" | jq -r .value)
      # then ask Auth for a token, as above
```

## Good to know

- Auth must be able to reach the issuer, because its public keys are there. Allow an address in your own network with `OUTBOUND_ALLOWED_HOSTS` or `OUTBOUND_ALLOWED_CIDRS`.
- There is no refresh token. The program asks again when it needs a new one.
- Turning off **Active** stops new tokens at once.

## If something goes wrong

| What you see | What to do |
|---|---|
| The audience is refused when you save | Connect the application to this API first. |
| The issuer is refused when you save | Auth cannot reach it, or its address is not exact. |
| `invalid_grant` | Compare the issuer, `aud` and the subject in the token of the program with your entry. |

The exact fields are in the [API reference](/services/auth/api/workload-identity-federation/).
