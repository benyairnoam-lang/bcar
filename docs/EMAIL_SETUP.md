# Email Setup

This guide explains how to configure real email OTP delivery for Bcar with Resend.

## Overview

Bcar sends email verification codes through the backend endpoint:

```text
POST /api/auth/send-otp
```

The server uses these environment variables:

```env
RESEND_API_KEY=
RESEND_FROM_EMAIL=
OTP_SECRET=
```

The sender address must use a domain that is verified in Resend.

## Recommended Sender

For the current project, the intended sender is:

```env
RESEND_FROM_EMAIL=no-reply@send.bcar.ink
```

or:

```env
RESEND_FROM_EMAIL="Bcar <no-reply@send.bcar.ink>"
```

After changing `.env`, restart the server:

```bash
npm run dev
```

## Resend Domain Verification

In Resend, open:

```text
Domains -> send.bcar.ink -> DNS Records
```

Resend will show DNS records that must be copied into the DNS manager for `bcar.ink`.

Do not copy values from screenshots if they contain `[...]`. Use the full copy value from Resend.

## Namecheap DNS Setup

If the domain is managed in Namecheap:

1. Open Namecheap.
2. Go to `Domain List`.
3. Click `Manage` next to `bcar.ink`.
4. Open `Advanced DNS`.
5. Add the records shown by Resend.

### DKIM

Add a TXT record:

```text
Type: TXT Record
Host: resend._domainkey.send
Value: the full DKIM value from Resend
TTL: Automatic
```

### SPF

Add a TXT record:

```text
Type: TXT Record
Host: send.send
Value: the full SPF value from Resend
TTL: Automatic
```

If Resend still fails to verify, try changing the host from `send.send` to `send`. DNS providers differ in how they append the root domain.

### MX

In Namecheap, MX records may be managed under Mail Settings rather than the regular host records dropdown.

Use:

```text
Type: MX Record
Host: send.send
Value: the full Amazon SES mail server from Resend
Priority: 10
TTL: Automatic
```

If Resend still fails to verify, try changing the host from `send.send` to `send`.

## Verify

After saving the DNS records:

1. Wait a few minutes.
2. Return to Resend.
3. Click `Verify DNS Records` or `Refresh`.
4. Wait until the domain status becomes `Verified`.

DNS propagation can take several minutes and sometimes longer.

## Common Errors

### Domain is not verified

Example:

```text
The send.bcar.ink domain is not verified.
```

Resend is rejecting the message because the DNS records are missing, incorrect, or not propagated yet.

### Invalid API Key

Check:

```env
RESEND_API_KEY=
```

Then restart the server.

### Testing Domain Limitation

If using:

```env
RESEND_FROM_EMAIL=onboarding@resend.dev
```

Resend may only allow sending to the email address associated with the Resend account. For sending to any user email, verify a custom domain.

## Debugging

When Resend rejects a message, the server logs a line starting with:

```text
OTP provider error:
```

Use that message to identify whether the issue is DNS verification, an API key problem, or a sender address problem.
