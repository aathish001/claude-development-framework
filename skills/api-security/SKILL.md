---

name: api-security

description: Implements and reviews secure backend APIs, authorization, input validation, database queries, rate limiting, CORS and sensitive data protection. Use when creating or modifying APIs, endpoints or backend services.

---



# API Security



## 1. Authentication and Authorization



- Authenticate requests on the backend.

- Enforce authorization on every protected endpoint.

- Verify resource ownership and permissions.

- Prevent Broken Object Level Authorization (BOLA).

- Prevent Broken Function Level Authorization (BFLA).

- Never trust user IDs, roles or permissions supplied by the frontend.

- Apply least-privilege access.



## 2. Input Validation



- Validate all incoming parameters on the backend.

- Validate request bodies, query parameters and path parameters.

- Enforce expected data types, lengths and formats.

- Reject unexpected or invalid fields where appropriate.

- Never trust frontend validation.

- Prevent mass assignment vulnerabilities.

- Normalize input consistently.



## 3. Database Security



- Always use parameterized queries or trusted ORM methods.

- Never concatenate untrusted input into SQL statements.

- Apply least-privilege database permissions.

- Avoid exposing database errors to clients.

- Protect sensitive database fields.

- Never expose database credentials to frontend code.



## 4. Sensitive Data Protection



- Never expose passwords, password hashes or private secrets in API responses.

- Return only fields required by the client.

- Never expose internal database identifiers unnecessarily.

- Never include access tokens or session identifiers in URLs.

- Remove sensitive information from logs and error messages.

- Keep secrets in secure server-side configuration.



## 5. API Transport and Configuration



- Require HTTPS in production.

- Configure appropriate security headers.

- Configure CORS using explicit trusted origins.

- Never use unrestricted wildcard origins with credentials.

- Validate content types.

- Set reasonable request size limits.

- Disable unnecessary HTTP methods.



## 6. Rate Limiting and Abuse Protection



- Apply rate limits to sensitive endpoints.

- Protect login, registration and password reset endpoints.

- Limit expensive operations.

- Validate pagination and filtering parameters.

- Avoid unrestricted resource-intensive requests.

- Use appropriate request timeouts.



## 7. Error Handling



- Return consistent and safe error responses.

- Never expose stack traces in production.

- Never expose database connection details.

- Log useful diagnostic information securely.

- Avoid leaking sensitive implementation details.



## 8. Verification



Before completing API development:



- Check authentication requirements.

- Check authorization for every resource.

- Test unauthorized and cross-user access.

- Review input validation.

- Check SQL injection protection.

- Review API response fields.

- Check CORS configuration.

- Check rate limiting.

- Verify sensitive data is not exposed.



## Important



Never assume an API is secure because its frontend hides the endpoint or button.



All security enforcement must happen on the server.



