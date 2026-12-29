# Services, APIs and permissions

This is how you tell Auth about your own APIs, so your tokens can say what somebody may do in them.

| Part | What it is | Example |
|---|---|---|
| Service | A system of yours. Also the name a machine signs in with. | `orders` |
| API | One API of that service. Its identifier is the audience of a token. | `https://api.example.com/orders` |
| Permission | One thing that can be allowed, written as `resource:action`. | `orders:read` |

## Create them

In the console, open **APIs & Resources**.

1. Create the service.
2. Create the API under it. Choose an identifier: an absolute `https://` address, or leave it empty and Auth creates a `urn:maintainerd:api:…` for you. It cannot be used twice, not even by another tenant.
3. Open the API and add its permissions on the **Permissions** tab.
4. Give the permissions to people through [roles](#authorization-model).
5. Connect the application that will call the API, on the page of the [application](#clients). An application can only ask for APIs it is connected to.

Permissions no longer have a page of their own in the menu. They are on the page of the API they belong to.

## Use them

The application asks for a token with `audience` set to the identifier of the API. The token then has the API as `aud` and the permissions of the user for that API in `permissions`. [Protect an API](#protect-api) shows the whole path.

## Before you change one

Changing an identifier or a permission changes what running systems accept. So updating, switching off or deleting asks for your second factor, and the records that Auth made for itself cannot be changed.
