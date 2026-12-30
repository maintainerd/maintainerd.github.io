# Secrets and keys

Passwords and keys that Auth needs to start, where to keep them, and how to change them.

## The secrets

| Secret | Needed | What it protects |
|---|---|---|
| `DB_PASSWORD` | Yes | The database |
| `APP_ENCRYPTION_KEY` | Yes | Second factors, client secrets, mail passwords and other secrets in the database |
| `HMAC_SECRET_KEY` | Yes | Links in emails |
| `JWT_PRIVATE_KEY`, `JWT_PUBLIC_KEY` | Yes | The tokens that apps trust |
| `SETUP_BOOTSTRAP_TOKEN` | In production | The [first setup](#setup) |
| `REDIS_PASSWORD` | If Redis has one | Redis |
| `RABBITMQ_URL` | If you use it | RabbitMQ. The address contains a password. |
| `APP_ENCRYPTION_KEYS_PREVIOUS` | While you change the key | Old encryption keys |

## Create them

The [quick start](#quickstart) does this for you. By hand:

```bash
echo "APP_ENCRYPTION_KEY=base64:$(openssl rand -base64 32)"
echo "HMAC_SECRET_KEY=$(openssl rand -hex 32)"
echo "SETUP_BOOTSTRAP_TOKEN=$(openssl rand -hex 32)"

openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:2048 -out jwt.key
openssl pkey -in jwt.key -pubout -out jwt.pub
```

- Use other values for every installation.
- The encryption key is exactly 32 bytes. A value that starts with `base64:` is decoded first.
- 2048 bits are right for the signing key. A bigger one only makes every token bigger.

**Never put them** into Git, a ticket, a chat, or a web app.

## Where to keep them

`SECRET_PROVIDER` tells Auth where to look.

| Value | Where | Name of `JWT_PRIVATE_KEY` there |
|---|---|---|
| `env` | Environment variables | `JWT_PRIVATE_KEY` |
| `file` | Files in `SECRET_FILE_PATH`, such as Docker and Kubernetes secrets | `/run/secrets/jwt-private-key` |
| `aws_secrets` | AWS Secrets Manager | `maintainerd/auth/jwt-private-key` |
| `aws_ssm` | AWS Parameter Store | `/maintainerd/auth/jwt-private-key` |
| `vault` | HashiCorp Vault, KV version 2 | `secret/data/maintainerd/auth/jwt-private-key`, field `value` |
| `gcp` | Google Secret Manager | `jwt-private-key` |
| `azure_kv` | Azure Key Vault | `jwt-private-key` |

The other names work the same way: small letters, and a hyphen for each underscore. `SECRET_PREFIX` changes the part `maintainerd/auth`.

### Example: AWS Secrets Manager

```bash
aws secretsmanager create-secret \
  --name maintainerd/prod/auth/app-encryption-key \
  --secret-string "base64:$(openssl rand -base64 32)"
```

```env
SECRET_PROVIDER=aws_secrets
SECRET_PREFIX=maintainerd/prod/auth
SECRET_STRICT=true
AWS_REGION=us-east-1
```

### How Auth signs in there

| Store | How |
|---|---|
| AWS | The role of the server, or the usual AWS variables |
| Google Cloud | Application default credentials, and `GCP_PROJECT_ID` |
| Azure | Managed identity, workload identity or environment, and `AZURE_KEYVAULT_URL` |
| Vault | `VAULT_TOKEN`, or `VAULT_ROLE_ID` with `VAULT_SECRET_ID`. In production, only over HTTPS. |

Give Auth access to its own secrets only.

### Move step by step

With `SECRET_STRICT=false`, Auth looks in the environment when a secret is missing in the store. So you can move one after the other. When all are there, set it to `true`. If the store cannot be reached, Auth stops in both cases.

## Signing keys

Apps check tokens with the public keys that Auth publishes. The first key comes from `JWT_PRIVATE_KEY`. All keys are kept in the database, encrypted, so every copy of Auth has the same ones.

See them in the console under **Security** and then **Signing Keys**. You need the permission `security:rotate-keys`.

### Let Auth change them

```env
SIGNING_KEY_ROTATION_DAYS=90
```

1. The new key is published an hour before it is used, so every app knows it in time.
2. Then new tokens are signed with it.
3. The old key stays for a week, until its last token has expired.

Nobody notices anything. It is off at first.

### Change one yourself

| Button | When |
|---|---|
| **Rotate** | A new key signs at once, and the old one is still accepted. |
| **Retire** | Stops publishing an old key. Possible a week after its last use. |
| **Mark compromised** | The key leaked. It stops working at once, and everybody whose token it signed must sign in again. |

To replace the key in `JWT_PRIVATE_KEY` itself, change both parts **and give `JWT_KEY_ID` a new name**. Otherwise Auth does not start.

## Change the encryption key

1. Create a new key.
2. Put the old one into `APP_ENCRYPTION_KEYS_PREVIOUS`, and the new one into `APP_ENCRYPTION_KEY`.
3. Restart all copies. New secrets now use the new key, and old ones can still be read.
4. Move the old ones too, while Auth keeps running:

```bash
docker exec <container> auth reencrypt
```

5. When it ends with `failed: 0`, empty `APP_ENCRYPTION_KEYS_PREVIOUS` and restart.

You can run the command as often as you like. If it finds a secret that none of your keys opens, it names the row and ends with an error. Then keep the old key and add the one that is missing.

Keep the old key together with the backups from before the change. **If the key leaked**, also renew the secrets themselves, such as those of your applications and sign-in providers.

## Change the others

| Secret | What happens |
|---|---|
| `HMAC_SECRET_KEY` | Links in emails that were already sent stop working. |
| `DB_PASSWORD`, `REDIS_PASSWORD` | Change them there and here, and restart. |
| `SETUP_BOOTSTRAP_TOKEN` | Nothing after the setup. You can remove it. |

Secrets of your applications are changed in the console. See [Applications](#clients).

## If a secret is lost

| Lost | What it means |
|---|---|
| `APP_ENCRYPTION_KEY` | Second factors and stored secrets cannot be read. People set up a new factor, and you enter the provider and mail secrets again. |
| `JWT_PRIVATE_KEY` | Not bad. Create a new pair with a new `JWT_KEY_ID`. |
| `HMAC_SECRET_KEY` | Not bad. Create a new one. |

So keep a copy of `APP_ENCRYPTION_KEY` with every [backup](#deployment).
