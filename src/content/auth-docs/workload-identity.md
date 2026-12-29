# Workload identity

A program that runs in Kubernetes, in a CI job or in a cloud often already has a signed token that says what it is. Workload identity accepts that token, so the program needs no secret from Auth that could leak.

## How it works

1. You tell Auth which issuer to trust, and what its tokens must say.
2. The program sends its own token to `/oauth/token` and gets an access token back.
3. The program now acts as its service, with the [policies](#policies) of that service.

Auth checks the signature of the token with the public keys of the issuer, and that the issuer, the audience and the subject are the ones you allowed.

## Set it up

1. Create a [service](#resources) for the program and attach a policy to it.
2. In the console, open **Applications** and then **Workload Identity**, and create one.
3. Enter the issuer, such as the address of your cluster or `https://token.actions.githubusercontent.com` for GitHub Actions.
4. Enter the audience and the subject that the tokens must have. Be exact: a rule that matches too much lets other programs in.
5. Test it with a real token from the program.

## Good to know

- Your issuer must be reachable from Auth, because that is where the public keys are. For an address in your private network, allow it with `OUTBOUND_ALLOWED_HOSTS` or `OUTBOUND_ALLOWED_CIDRS`.
- The access token does not live longer than you allow, and there is no refresh token. The program asks again when it needs a new one.
- Switching the configuration off stops new tokens at once.

The exact fields are in the [API reference](/services/auth/api/workload-identity-federation/).
