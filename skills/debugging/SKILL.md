---

name: debugging

description: Investigates application errors, failed tests and unexpected behavior to identify root causes and implement minimal safe fixes.

---



# Systematic Debugging



## Objective



Identify the actual root cause before changing code.



## 1. Understand the Problem



- Understand the reported error.

- Identify expected and actual behavior.

- Collect relevant error messages.

- Reproduce the issue when possible.

- Identify affected functionality.



## 2. Investigate



- Inspect relevant source files.

- Trace the execution path.

- Check recent changes.

- Review relevant logs and stack traces.

- Identify dependencies and related services.

- Avoid inspecting unrelated modules.



## 3. Identify Root Cause



- Distinguish symptoms from root causes.

- Do not randomly modify code.

- Do not assume the first visible error is the root cause.

- Verify the suspected cause with evidence.



## 4. Implement Fix



- Choose the smallest correct fix.

- Preserve existing functionality.

- Avoid unrelated refactoring.

- Avoid introducing unnecessary dependencies.

- Maintain existing security protections.

- Explain significant changes before implementation when approval is required.



## 5. Verify



- Reproduce the original scenario.

- Run relevant tests.

- Check for regressions.

- Verify error handling.

- Check security implications.



## 6. Final Report



Provide:



1. Original issue.

2. Root cause.

3. Files modified.

4. Fix implemented.

5. Tests performed.

6. Remaining risks or limitations.



