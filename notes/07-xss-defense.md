# 07 — XSS Defense (Preventing User Code Execution)

This note covers **the most critical threat in web security**: Cross‑Site Scripting (XSS).

If XSS exists, most other defenses become secondary. This file explains **how XSS actually happens**, **why it is dangerous**, and **how real systems reduce the risk and impact**.

---

## The Core Question

> *“How do we make sure user scripts never run on our site?”*

---

## The Honest Answer

You cannot guarantee that XSS will *never* happen.

Security engineering aims to:

* Prevent execution as much as possible
* Reduce blast radius when prevention fails

This is how professional systems think.

---

## What XSS Really Is

XSS happens when:

> **Untrusted data becomes executable code in your page**

It is not about cookies.
It is not about authentication.
It is about **execution boundaries**.

---

## Why XSS Is Worse Than CSRF

* CSRF abuses browser trust
* XSS compromises your application itself

With XSS:

* Requests are same‑site
* Cookies are attached
* SameSite does not help
* CSRF tokens do not help

XSS bypasses CSRF by definition.

---

## Primary Defense: Output Escaping

Rule:

> **Never inject untrusted data into HTML or JavaScript contexts without escaping.**

React helps by default:

```jsx
<div>{userInput}</div>  // SAFE
```

Danger zone:

```jsx
<div dangerouslySetInnerHTML={{ __html: userInput }} />
```

If you use this, **you are responsible for sanitization**.

---

## Content Security Policy (CSP)

CSP is the single most powerful XSS mitigation.

Example baseline policy:

```
Content-Security-Policy:
  default-src 'self';
  script-src 'self';
  object-src 'none';
  base-uri 'none';
```

What CSP does:

* Blocks inline scripts
* Blocks injected JS
* Turns many XSS bugs into non-exploitable issues

---

## Dangerous APIs to Avoid

Avoid or strictly control:

* `eval`
* `new Function`
* `innerHTML`
* `setTimeout(string)`
* `javascript:` URLs

If a function turns strings into code, treat it as hostile.

---

## URL Handling (Common XSS Sink)

Never trust user-controlled URLs blindly:

```html
<a href="javascript:alert(1)">click</a>
```

Always validate:

* Protocol (`https:` only)
* Domain (whitelist when possible)

---

## Cookies and Auth Hardening (Damage Containment)

Even with XSS:

* HttpOnly cookies prevent token theft
* Short‑lived access tokens limit damage
* Refresh token rotation detects replay

These do not stop XSS.
They limit its consequences.

---

## Defense-in-Depth Measures

Serious systems also use:

* Subresource Integrity (SRI)
* Trusted Types
* Strict MIME types
* Security reviews for DOM changes

These are multipliers, not foundations.

---

## The Correct Security Priority Order

1. Prevent XSS execution
2. Limit credential exposure
3. Limit token lifetime
4. Detect abnormal behavior

Everything else depends on step 1.

---

## Final Takeaway

> **If untrusted data never becomes executable, XSS cannot happen.**

This is the most important rule in frontend security.

---

