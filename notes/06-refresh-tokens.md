# 06 — Refresh Tokens (Persistent Login Without Exposing Secrets)

This note explains **refresh tokens from first principles**, why they exist, how they work internally, and why they are considered safe *enough* in modern systems.

---

## The Core Question

> *“If access tokens are short‑lived and not stored, how do users stay logged in?”*

---

## The Problem Refresh Tokens Solve

We want all three:

1. Users stay logged in across reloads
2. Access tokens expire quickly (damage control)
3. Long‑lived secrets are not readable by JavaScript

A single token cannot satisfy all three.

---

## The Two‑Token Model

Modern systems split responsibility into **two tokens**.

### Access Token

* Short‑lived (minutes)
* Stored in memory (JS variable)
* Sent via `Authorization: Bearer` header
* Used for **all real actions**

### Refresh Token

* Long‑lived (hours / days)
* Stored in **HttpOnly cookie**
* Never readable by JavaScript
* Used **only** to mint new access tokens

---

## Login Flow (Step by Step)

1. User submits credentials
2. Server validates them
3. Server issues:

   * Access token (response body)
   * Refresh token (HttpOnly cookie)
4. Browser stores refresh cookie automatically
5. JS stores access token in memory

User is now logged in.

---

## Normal API Call Flow

```http
GET /profile
Authorization: Bearer <access-token>
```

* Browser does NOT auto‑attach header
* JS explicitly sends token
* CSRF is impossible

---

## When Access Token Expires

1. API returns `401 Unauthorized`
2. Frontend calls:

```http
POST /refresh
```

3. Browser auto‑attaches refresh cookie
4. Server verifies refresh token
5. Server issues new access token
6. Frontend retries original request

User sees nothing.

---

## CSRF Analysis on `/refresh`

### Important observation

Yes, a CSRF request *can* reach `/refresh`.

### Why this is safe

* Browser sends refresh cookie
* **Attacker cannot read the response** (Same‑Origin Policy)
* Access token cannot be stolen

Worst case: token refresh happens early.

---

## XSS Analysis

### What XSS cannot do

* Cannot read HttpOnly refresh cookie
* Cannot steal long‑lived secret

### What XSS can do

* Can read refresh response
* Can use access token

This is why access tokens are:

* Short‑lived
* Frequently rotated

---

## Why Refresh Tokens Cannot Perform Actions

Refresh tokens:

* Are never sent in Authorization headers
* Have no scopes
* Are accepted only by `/refresh`

They cannot:

* Change email
* Transfer money
* Modify data

---

## Token Rotation (Production Detail)

Serious systems:

* Rotate refresh tokens on every use
* Invalidate old ones
* Detect reuse (replay attacks)

This limits damage even further.

---

## Takeaway

> **Refresh tokens exist to provide continuity without ever exposing long‑lived authority to JavaScript.**

