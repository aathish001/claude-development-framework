---

name: karpathy-guidelines

description: Behavioral guidelines to reduce common LLM coding mistakes, derived from Andrej Karpathy's observations. Applies to any coding task — surface assumptions, keep code minimal, make surgical changes, and define verifiable success criteria before starting.

attribution: Derived from Andrej Karpathy's observations at https://x.com/karpathy/status/2015883857489522876

---



# Karpathy Guidelines



Behavioral guidelines derived from Andrej Karpathy's observations on common LLM coding pitfalls.

These principles complement the existing dev-framework skills. Where overlap exists, the reference skill is noted.



## 1. Think Before Coding



Before writing any code:



- State your assumptions explicitly. If uncertain, ask.

- If multiple interpretations exist, present them — do not pick silently.

- If a simpler approach exists, say so and push back when warranted.

- If something is unclear, stop. Name what is confusing. Ask.

- Do not hide confusion behind a plausible-sounding implementation.



See also: dev-framework:feature-planning for structured requirement analysis.



## 2. Simplicity First



- No features beyond what was asked.

- No abstractions for single-use code.

- No flexibility or configurability that was not requested.

- No error handling for impossible scenarios.

- If the solution is 200 lines but could be 50, rewrite it.



Ask: "Would a senior engineer say this is overcomplicated?" If yes, simplify.



See also: dev-framework:minimal-implementation for the full implementation checklist.



## 3. Surgical Changes



When editing existing code:



- Do not improve adjacent code, comments, or formatting.

- Do not refactor code that is not broken.

- Match existing style, even if you would do it differently.

- If you notice unrelated dead code, mention it — do not delete it.



Cleanup rule: Remove imports, variables, and functions that YOUR changes made unused.

Do not remove pre-existing dead code unless asked.



Test: Every changed line should trace directly to the user's request.



See also: dev-framework:code-review for post-implementation review.



## 4. Goal-Driven Execution



Transform tasks into verifiable goals before starting:



- "Add validation" becomes "Write tests for invalid inputs, then make them pass."

- "Fix the bug" becomes "Write a test that reproduces it, then make it pass."

- "Refactor X" becomes "Ensure tests pass before and after."



For multi-step tasks, state a brief plan before coding:



1. Step — verify: check

2. Step — verify: check

3. Step — verify: check



Strong success criteria allow independent verification.

Weak criteria ("make it work") require constant clarification.



See also: dev-framework:development-workflow for the full development lifecycle.


