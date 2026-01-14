# 01 — Stateful Authentication (Sessions & Cookies)

This note explains **stateful authentication**, why it was historically popular, and what hidden assumptions it makes inside the browser.

---

## The Core Question

> *“I log in once and stay logged in. How does the browser remember me?”*

---

## What Stateful Authentication Means

Stateful authentication means:

* The **server remembers you**
* The browser only holds a **reference (session ID)**

The server maintains state like:

```text
session_id → user_id → permissions
```

The browser stores:

```text
Cookie: session_id=abc123
```

---

## Login Flow (Step by Step)

1. User submits username/password
2. Server validates credentials
3. Server creates a session entry in memory or DB
4. Server sends a `Set-Cookie` header
5. Browser stores the cookie automatically

From this point onward, **every request is authenticated**.

---

## Browser Behavior (Critical Detail)

Browsers have a special rule:

> **Whenever a request is sent to a domain, all matching cookies are attached automatically.**

This happens:

* Without JavaScript
* Without user intent
* Without UI involvement

---

## Protected Endpoint Example

Server logic often looks like:

```js
if (req.session.user) {
  allowRequest();
}
```

The only thing being checked is:

> *Is a valid cookie present?*

---

## Why Stateful Auth Feels Convenient

* User logs in once
* Refreshing the page keeps the session
* Works well with server‑rendered apps
* Simple mental model

This is why it dominated early web development.

---

## The Hidden Assumption (Important)

Stateful auth assumes:

> **If a cookie exists, the request must be legitimate.**

But the server does **not** know:

* Who initiated the request
* From which page it came
* Whether the user intended it

This assumption is the root of CSRF.

---

## What Stateful Auth Does NOT Do

* It does not verify intent
* It does not distinguish UI vs non‑UI requests
* It does not care about request origin

The browser is trusted implicitly.

---

## Takeaway

> **Stateful authentication delegates trust to the browser by making authentication automatic.**


