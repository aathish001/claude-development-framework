---

name: security-review

description: Performs security reviews of application code changes, identifying vulnerabilities, sensitive data exposure, authentication weaknesses, authorization failures and insecure configurations. Use after implementing features and before security-sensitive releases.

---



# Security Review



## Objective



Identify security vulnerabilities in the actual code changes.

Prioritize exploitable issues over stylistic preferences.



## 1. Authentication and Session Security



- Check password storage and hashing.

- Check authentication enforcement.

- Check session ID generation and rotation.

- Check Secure, HttpOnly and SameSite cookie attributes.

- Check session expiration and logout invalidation.

- Check account recovery mechanisms.

- Check brute-force protections.



## 2. Authorization



- Check authorization on every protected backend endpoint.

- Check resource ownership.

- Check role and permission enforcement.

- Check for privilege escalation.

- Check for IDOR/BOLA vulnerabilities.

- Never assume frontend restrictions provide security.



## 3. Sensitive Information Exposure



- Check for hardcoded secrets and credentials.

- Check API responses for unnecessary sensitive fields.

- Check frontend bundles for private keys and credentials.

- Check URLs for sensitive query parameters.

- Check logs and error messages for sensitive information.

- Check accidental exposure of internal identifiers.



## 4. Injection and Input Security



- Check for SQL injection.

- Check for command injection.

- Check for cross-site scripting (XSS).

- Check input validation and output encoding.

- Check mass assignment vulnerabilities.

- Check unsafe file upload handling.



## 5. Data and Infrastructure Security



- Check encryption at rest where required.

- Check HTTPS and TLS configuration.

- Check secret management.

- Check database access permissions.

- Check CORS configuration.

- Check security headers.

- Check dependency vulnerabilities where relevant.



## 6. Security Review Rules



- Review actual changed files first.

- Inspect additional files only when required to establish security impact.

- Do not make speculative vulnerability claims.

- Distinguish confirmed vulnerabilities from potential risks.

- Never modify security-sensitive code without understanding its impact.

- Do not suppress tests or warnings to hide vulnerabilities.



## 7. Severity Classification



CRITICAL:

Confirmed vulnerabilities with severe security impact.



HIGH:

Serious vulnerabilities that could compromise accounts,

sensitive information or application functionality.



MEDIUM:

Meaningful security weaknesses requiring remediation.



LOW:

Limited security improvements or hardening opportunities.



INFORMATIONAL:

Observations that are not confirmed vulnerabilities.



## 8. Final Report



Provide:



1. Overall security assessment.

2. Confirmed vulnerabilities.

3. Severity of each finding.

4. Affected files and relevant locations.

5. Explanation of potential impact.

6. Recommended remediation.

7. Tests performed.

8. Remaining risks.



Never claim an application is completely secure based

only on an automated or code-level review.



