# 03 — SameSite Internals (How Browsers Block CSRF)

This note explains **how SameSite cookies work internally**, what browsers actually check, and why CSRF fails even though the request code still runs.

---

## The Core Question

> *“My form submission still executes — so how does SameSite stop CSRF?”*

---

## What SameSite Really Is

`SameSite` is **not a server feature**.
It is a **browser‑enforced cookie policy**.

When a cookie is set as:

```
Set-Cookie: session=abc; SameSite=Strict
```

The browser stores **metadata** with that cookie.

---

## The Browser Concept: “Site for Cookies”

Browsers compute something called:

> **site‑for‑cookies**

This is derived from:

* The top‑level page origin
* Not from JavaScript code
* Not from the request destination

Example:

* Page: `https://app.example.com` → site = `example.com`
* Page: `https://evil.com` → site = `evil.com`

---

## Internal Cookie Attachment Algorithm (Simplified)

When sending a request, the browser does:

```text
if (cookie.sameSite === 'Strict') {
  attach cookie ONLY IF site-for-cookies === request-site
}
```

This check happens **before the network request is sent**.

---

## What Happens to Your CSRF Form

Even if this code runs:

```js
form.submit();
```

The browser still checks:

```text
request-site === site-for-cookies ? attach cookie : drop cookie
```

If the request is cross‑site:

* Cookie is silently dropped
* Request goes out unauthenticated

---

## Why the Request Still Goes Out

SameSite does **not** block requests.
It blocks **credentials**.

This is intentional:

* Breaking requests would break the web
* Dropping cookies preserves compatibility

---

## SameSite Modes (Briefly)

* **Strict**: cookies only on same‑site requests
* **Lax**: blocks cross‑site POSTs, allows top‑level GET navigations
* **None**: cookies always sent (requires Secure)

Modern browsers default to **Lax**.

---

## Why SameSite Does NOT Stop XSS

XSS runs:

* Inside your site
* With the same origin

So the browser sees:

```text
site-for-cookies === request-site → true
```

Cookies are attached.

SameSite never triggers.

---

## Practical Limitations

SameSite=Strict breaks:

* OAuth redirects
* Email verification links
* Cross‑site login flows

This is why most apps use **Lax**, not Strict.

---

## Takeaway

> **SameSite blocks cookies based on request origin, not request execution.**

It kills CSRF at the browser level — silently and early.
