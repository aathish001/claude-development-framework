---

name: development-workflow

description: Coordinates the complete software development lifecycle. Use when implementing features, modifying applications or fixing bugs. Enforces inspection, planning, minimal implementation, testing and final review.

---



# Development Workflow



## Objective



Deliver only the requested functionality using minimal,

secure and maintainable code.



## Phase 1: Understand



- Understand the requested requirement.

- Inspect the existing project structure.

- Identify the technology stack.

- Inspect only relevant files.

- Identify existing reusable functionality.

- Never assume the project is empty without checking.



## Phase 2: Plan



Invoke feature-planning when appropriate.



Identify:

- Required functionality.

- Minimum files affected.

- Existing components to reuse.

- Database and API changes.

- Security implications.

- Testing requirements.



Avoid unnecessary planning for trivial changes.



## Phase 3: Security



Before implementation:



- Apply secure-implementation.

- Apply authentication-security when authentication changes.

- Apply api-security when API changes.

- Identify sensitive data flows.

- Never expose secrets or credentials.



## Phase 4: Implementation



Apply minimal-implementation.



- Implement only requested functionality.

- Reuse existing architecture.

- Avoid unnecessary files.

- Avoid unnecessary dependencies.

- Avoid unrelated refactoring.

- Never replace existing infrastructure without justification.

- Never silently downgrade security or reliability.



## Phase 5: Testing



- Run relevant existing tests.

- Add tests when required.

- Test expected and failure scenarios.

- Verify data persistence.

- Verify authentication and authorization where applicable.

- Never claim tests passed unless actually executed.



## Phase 6: Final Review



Invoke:



- code-review

- security-review



Inspect actual modified files.



Check:

- Unnecessary code.

- Duplicate functionality.

- Security weaknesses.

- Regressions.

- Missing validation.

- Unnecessary dependencies.



Fix confirmed issues when authorized.



## Phase 7: Final Report



Report:



1. Functionality implemented.

2. Files created and modified.

3. Dependencies added or removed.

4. Tests actually executed.

5. Security review findings.

6. Remaining risks.

7. Production readiness limitations.



Never claim complete security or production readiness

without sufficient evidence.



