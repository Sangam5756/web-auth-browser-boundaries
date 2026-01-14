# Auth Without Magic

**Understanding CSRF, XSS, cookies, headers, and refresh tokens by reasoning about browser behavior — not memorizing patterns.**

This repository is a **first-principles deep dive** into modern web authentication.
It documents the *exact reasoning journey* from sessions and cookies to stateless auth and refresh tokens.

No shortcuts.
No cargo-cult security.
Only browser rules and deliberate design choices.

---

## Why This Repository Exists

Most tutorials tell you *what* to use:

* “Use JWT”
* “Enable SameSite”
* “Add CSRF tokens”

This repo explains **why those things exist at all**.

If you understand how browsers actually behave,
authentication stops feeling mysterious.

---

## How to Read This Repository

📌 **Read the notes in order.**
Each file answers one core doubt and builds on the previous one.

---

## Notes Index (Working Links)

1. **[01 — Stateful Authentication](notes/01-stateful-auth.md)**
   Sessions, cookies, and the hidden assumption that causes CSRF

2. **[02 — CSRF Mechanics](notes/02-csrf-mechanics.md)**
   How browsers unintentionally enable CSRF

3. **[03 — SameSite Internals](notes/03-samesite-internals.md)**
   How browsers block CSRF *before* the request hits the server

4. **[04 — Stateless Authentication](notes/04-stateless-auth.md)**
   Why explicit Authorization headers change everything

5. **[05 — Token Storage Trade-offs](notes/05-token-storage.md)**
   Where tokens can (and cannot) live safely in the browser

6. **[06 — Refresh Tokens](notes/06-refresh-tokens.md)**
   Persistent login without exposing long-lived secrets

7. **[07 — XSS Defense](notes/07-xss-defense.md)**
   Preventing user-supplied code execution (the highest-priority threat)

---

## What You Will Understand After This

By the end of these notes, you will clearly understand:

* Why CSRF is a **design problem**, not a bug
* Why CORS does **not** stop CSRF
* What SameSite *actually* does inside the browser
* Why stateless auth kills CSRF by construction
* Why token storage is always a trade-off
* Why refresh tokens exist and why they’re “safe enough”
* Why XSS is more dangerous than CSRF
* How real systems reduce damage instead of chasing perfection

---

## Core Philosophy

> **Authentication security is about aligning with browser boundaries, not fighting them.**

Once those boundaries are clear,
modern auth design becomes obvious.


