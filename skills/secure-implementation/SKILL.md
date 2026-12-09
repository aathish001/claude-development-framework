---

name: secure-implementation

description: Applies secure coding practices to application development, including data protection, encryption, secrets management, frontend security and backend security.

---



# Secure Implementation



## Core Principles



- Follow OWASP ASVS security requirements.

- Never sacrifice security for shorter code.

- Use trusted security libraries.

- Never invent cryptographic algorithms.

- Enforce security on the backend.



## Transport Security



- Require HTTPS/TLS in production.

- Configure HSTS where appropriate.

- Never transmit credentials over HTTP.

- Never put passwords, tokens or sensitive information in URLs.

- Avoid sensitive query parameters and log exposure.



## Password Security



- Never store plaintext passwords.

- Use Argon2id for password hashing where supported.

- Use trusted password hashing libraries.

- Never use reversible encryption for passwords.

- Never log passwords or password hashes.



## Data Protection



- Encrypt sensitive data at rest where appropriate.

- Use authenticated encryption for reversible encryption needs.

- Store encryption keys separately from application data.

- Never hardcode secrets.

- Use secure environment configuration or a secrets manager.



## Frontend Security



- Never expose private API keys or database credentials.

- Never trust frontend validation.

- Enforce authorization on the backend.

- Return only necessary API response fields.

- Protect against XSS and CSRF.

- Avoid unsafe HTML rendering.



## Backend Security



- Validate all untrusted inputs.

- Use parameterized database queries.

- Apply least-privilege access.

- Protect sensitive endpoints with rate limiting.

- Avoid exposing internal errors and stack traces.



## Verification



- Inspect sensitive data flows.

- Check secret exposure.

- Check encryption implementation.

- Check frontend/backend security boundaries.

- Run relevant security tests.

- Report unresolved security risks.



## Important



Never claim an application is completely secure.

Document assumptions and unresolved risks.



