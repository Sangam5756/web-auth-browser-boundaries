# 04 — Stateless Authentication (Explicit Authorization)

This note explains **stateless authentication**, why it changes the threat model completely, and why CSRF disappears by construction.

---

## The Core Question

> *“If SameSite already helps, why did the industry move to stateless auth?”*

---

## What “Stateless” Actually Means

Stateless authentication means:

* The server stores **no session state**
* Every request carries **all authentication data**

The server does not remember you.
Each request must prove identity again.

---

## The Key Change: No Automatic Authentication

Instead of cookies, stateless auth uses headers:

```http
Authorization: Bearer <token>
```

This is not cosmetic.
It fundamentally changes browser behavior.

---

## Browser Behavior Difference (Critical)

Browsers:

* ✔ Automatically attach cookies
* ❌ Do NOT automatically attach Authorization headers

Only JavaScript can add headers.
HTML cannot.

This single rule kills CSRF.

---

## Why CSRF Fails in Stateless Auth

For CSRF to work, an attacker must:

1. Cause a request
2. Include authentication

HTML can do (1).
HTML cannot do (2).

Without the header:

```text
No token → No auth → No action
```

---

## Intent Becomes Explicit

With stateless auth:

* Authentication happens only when your code sends it
* The browser no longer decides

The server now receives proof of intent per request.

---

## What Stateless Auth Solves

* CSRF (structurally impossible)
* Hidden browser assumptions
* Server session storage

---

## What Stateless Auth Does NOT Solve

* XSS
* Token theft via JS
* Token persistence across reloads

Stateless auth shifts risk — it does not eliminate it.

---

## Why Stateless Alone Is Not Enough

If you store tokens in:

* `localStorage`

Then:

* XSS = full account takeover

So storage still matters.

---

## Takeaway

> **Stateless auth removes ambient authority by forcing authentication to be explicit.**
