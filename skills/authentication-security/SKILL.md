---

name: authentication-security

description: Implements and reviews secure authentication, password storage, session management, login, registration, password reset and authorization. Use whenever modifying authentication or user access functionality.

---



# Authentication Security



## 1. Password Management



- Never store plaintext passwords.

- Use Argon2id for password hashing where supported.

- Use a trusted password hashing library.

- Never use MD5, SHA1 or plain SHA256 for password storage.

- Never encrypt passwords reversibly.

- Never log passwords or password hashes.

- Implement secure password reset flows.

- Never reveal whether an account exists through distinguishable responses.



## 2. Session Security



- Generate cryptographically secure session identifiers.

- Never expose session IDs in URLs.

- Use Secure, HttpOnly and appropriate SameSite cookie attributes.

- Rotate session IDs after login and privilege changes.

- Invalidate sessions on logout.

- Enforce server-side session expiration.

- Implement idle and absolute session timeouts.

- Protect against session fixation and hijacking.

- Never trust client-side session state as authorization.



## 3. Authentication



- Validate credentials on the backend.

- Implement rate limiting on login endpoints.

- Apply appropriate protection against brute-force attacks.

- Use generic authentication failure messages.

- Support multi-factor authentication when required.

- Implement secure account recovery.

- Never expose authentication secrets to frontend code.



## 4. Authorization



- Enforce authorization on every protected backend operation.

- Follow least-privilege principles.

- Verify resource ownership.

- Prevent privilege escalation.

- Never rely only on hidden frontend buttons or routes.

- Validate roles and permissions server-side.



## 5. Verification



Before completing authentication work:



- Review password hashing implementation.

- Review session cookie configuration.

- Verify session rotation and invalidation.

- Test unauthorized access.

- Test privilege escalation scenarios.

- Check for sensitive data exposure.

- Report unresolved security risks.



## Important



Never implement custom cryptographic algorithms.

Prefer trusted framework-native authentication mechanisms.

Do not weaken security to simplify implementation.



