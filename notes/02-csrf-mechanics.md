# 02 — CSRF Mechanics (Cross‑Site Request Forgery)

This note explains **what CSRF actually is**, why it exists only in certain designs, and how browsers unintentionally enable it.

---

## The Core Question

> *“I never gave permission — how did another site make my app perform an action?”*

---

## What CSRF Is (Precise Definition)

CSRF is **not**:

* Cookie theft
* Session hijacking
* JavaScript exploitation

CSRF **is**:

> **Abuse of automatic authentication by the browser**

If authentication happens automatically, intent is invisible.

---

## Preconditions for CSRF

CSRF exists only when **all** of these are true:

1. Authentication is stored in cookies
2. Browser automatically sends those cookies
3. Server trusts cookie presence alone
4. Endpoint performs a state‑changing action

Remove any one → CSRF disappears.

---

## The Browser’s Role (Critical)

Browsers follow this rule:

> **Send cookies based on request destination, not request origin.**

So when a request is sent to `example.com`, cookies for `example.com` are attached — regardless of where the request started.

---

## How a CSRF Request Happens (Step by Step)

1. User logs into `example.com`
2. Browser stores session cookie
3. User stays logged in
4. User visits another site
5. That site causes a request to `example.com`
6. Browser auto‑attaches cookie
7. Server sees authenticated request
8. Action is performed

No authentication was bypassed.
No security rule was broken.

---

## Why JavaScript Is NOT Required

CSRF works with **plain HTML**.

Example mechanism:

* Auto‑submitted form
* Image tag
* Redirect

This is why CSRF existed long before modern JavaScript.

---

## Why the Server Cannot Detect CSRF

From the server’s perspective:

* Cookie is valid
* Session exists
* Request looks normal

The server cannot see:

* Which page initiated the request
* Whether the UI was involved
* Whether the user intended it

---

## Why CSRF Is a Design Problem

CSRF is not a bug in code.
It is a **design mismatch** between:

* Automatic authentication
* Missing proof of intent

The browser acts as a confused deputy.

---

## What CSRF Is NOT Blocked By

* CORS ❌
* HttpOnly cookies ❌
* HTTPS ❌

These protect different things.

---

## Takeaway

> **CSRF happens whenever authentication is automatic and intent is not verified.**

