---

name: code-review

description: Reviews code changes for correctness, maintainability, duplication, unnecessary complexity, performance issues and regressions. Use after implementing features and before committing changes.

---



# Code Review



## Objective



Review actual code changes and identify meaningful problems.



## 1. Code Quality



- Check readability and maintainability.

- Follow existing project conventions.

- Identify unnecessary complexity.

- Identify duplicate functions and logic.

- Identify unused imports and variables.

- Identify unnecessary files and dependencies.



## 2. Architecture



- Check consistency with existing architecture.

- Identify unnecessary abstractions.

- Identify duplicated responsibilities.

- Check separation of concerns.

- Avoid recommending architectural changes without justification.



## 3. Performance



- Identify unnecessary database queries.

- Check inefficient loops and operations.

- Identify unnecessary API calls.

- Check avoidable rendering and processing overhead.



## 4. Reliability



- Check error handling.

- Check input validation.

- Identify potential regressions.

- Check relevant test coverage.

- Identify unsafe assumptions.



## 5. Security



- Check for obvious security weaknesses.

- Review authentication and authorization changes.

- Check sensitive data exposure.

- Check database query safety.

- Invoke the dedicated security-review skill when a security-sensitive change requires deeper assessment.



## 6. Review Rules



- Inspect changed files first.

- Do not review unrelated files without a reason.

- Do not suggest changes based only on personal style preferences.

- Do not rewrite working code unnecessarily.

- Prioritize correctness over cosmetic improvements.



## 7. Final Report



Report:



1. Critical findings.

2. High-priority findings.

3. Medium and low-priority findings.

4. File references.

5. Suggested fixes.

6. Positive observations.

7. Whether the changes are ready for commit.



Do not claim code is production-ready without sufficient verification.



