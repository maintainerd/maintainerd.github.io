# Branding and templates

Make the sign-in pages, the account pages, the console and the emails look like your company.

In the console, open **Branding**. It has three tabs: **Themes**, **Email Templates** and **SMS Templates**.

## Themes

A theme holds the colors, pictures and links of your tenant. One theme is active at a time.

Every tenant starts with three themes: default, light and dark. You can change them and set them back, but not delete them. You can add as many of your own as you like.

The form shows a live preview of the sign-in page and the console beside it, on a desktop and on a phone. Nothing changes for your users until you save, and only the active theme is used.

| Part | What you can set |
|---|---|
| Company | The name that takes the place of ours, and the links to support, privacy and terms. |
| Pictures | Logo, logo for dark backgrounds, tab icon, the picture beside the sign-in form, and the picture on the user card. |
| Colors | The main color, backgrounds, borders and text. |
| Layout of the sign-in page | Centered, full page, or split with a picture. |

A theme only remembers what you changed. Everything else follows the standard look, so it also gets better with later versions.

Custom CSS is not supported.

## Pictures

Upload a picture or give its address. An upload can be a PNG, JPEG, WebP or GIF of up to 2 MB. SVG files are refused, because they can hold a script.

Everybody can open an uploaded picture, because the sign-in page shows it before anybody has signed in. A picture that nothing uses is removed after a day.

## The logo of one application

An application can have its own logo and its own theme. People then see them when they sign in to that application, and when they allow it to use their account. Set both on the page of the [application](#clients).

## Email templates

Auth sends a fixed set of messages. You can change the subject and the text of each one, and switch one off.

| Message | When it is sent |
|---|---|
| Invitation | An administrator invites somebody. |
| Email verification | Somebody signs up or adds an address. |
| Password reset | Somebody forgot the password. |
| Magic link | Somebody signs in without a password. |
| Second factor | A code for signing in, or for confirming a sensitive action. |
| Email change | The old and the new address are told. |
| Device approved, and sign-in request | Another device or app asks for a sign-in. |
| Security notice | Something about the account changed. |
| Account deletion | A deletion is planned. It holds the link to cancel it. |

The logo, name and main color of the active theme are used in every email.

## SMS templates

There are three: the sign-in code, the code to add a phone as second factor, and the code to confirm a sensitive action.

## Who can change it

| Permission | Allows |
|---|---|
| `branding:read` | See the themes. |
| `branding:create`, `branding:update`, `branding:delete` | Add, change and delete themes. |
| `branding:activate` | Choose the active theme. |
| `email-template:read`, `email-template:update` | See and change the emails. |
| `sms-template:read`, `sms-template:update` | See and change the text messages. |

Changing a theme asks for your second factor first.

## If something looks wrong

If the sign-in page still shows the old look, check that the theme is active, and that the application does not have its own theme.

If no email arrives at all, the template is not the reason. Check the [delivery settings](#messaging).
