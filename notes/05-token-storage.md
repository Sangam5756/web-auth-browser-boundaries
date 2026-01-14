# 05 — Token Storage Trade‑offs (Where Do Tokens Live?)

This note answers one of the most important and uncomfortable questions in web security:

> **“Where do we store authentication tokens in the browser?”**

There is no perfect answer — only conscious trade‑offs.

---

## The Core Question

> *“We don’t ask users to log in every time. Tokens must be stored somewhere. Where?”*

---

## The Unavoidable Truth

There is **no 100% secure storage location in the browser**.

Every option protects against one threat and exposes another.

Security design is about **choosing which risk you minimize**.

---

## Option 1 — Cookies (HttpOnly)

### How it works

* Token stored in a cookie
* Marked `HttpOnly`
* Often combined with `SameSite`

### What it protects

* ❌ JS cannot read token → XSS theft blocked
* ✔ Survives page refresh
* ✔ Good UX

### What it exposes

* ✔ Browser auto‑sends cookie
* ❌ CSRF becomes possible

### Typical users

* Banks
* Facebook / Instagram
* Traditional web apps

Cookies trade CSRF risk for XSS safety.

---

## Option 2 — localStorage / sessionStorage

### How it works

* Token stored in browser storage
* Accessible to JavaScript

### What it protects

* ❌ Browser does not auto‑send
* ✔ CSRF impossible

### What it exposes

* ❌ XSS = token theft
* ❌ Persistent compromise

### Reality

Popular in tutorials.
Rare in mature systems.

---

## Option 3 — In‑Memory (JavaScript variables)

### How it works

* Token stored in React state or closure

### What it protects

* ✔ CSRF impossible
* ✔ XSS persistence limited

### What it breaks

* ❌ Page refresh logs user out
* ❌ Poor UX

Used in high‑security or internal apps.

---

## Why No Option Wins Alone

* Cookies trust the browser
* Storage trusts JavaScript
* Memory sacrifices usability

Real systems need a **hybrid**.

---

## The Industry Compromise

Split responsibility:

* **Access token** → short‑lived → memory
* **Refresh token** → long‑lived → HttpOnly cookie

This leads to the refresh‑token model.

---

## Takeaway

> **Token storage is not about safety — it’s about limiting damage when something goes wrong.**
