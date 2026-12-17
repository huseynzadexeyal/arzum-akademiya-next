---
name: safe-refactor
description: Use when asked to refactor, clean up, simplify, split or restructure code without changing its behavior.
---

# Safe Refactor

Improve the structure and keep the behavior identical. If behavior must change, that is a separate task.

## 1. Define the goal

- Name the concrete problem: duplication, a file doing several jobs, unclear names, deep nesting, logic trapped in UI. "Cleaner" is not a goal.
- If the code is already fine, say so and stop.
- Set the boundary: which files are in scope and which are not.

## 2. Record current behavior

- Read the code, all its callers and its tests.
- List what must not change: exports and signatures, return values, thrown errors, side effects and their order, API responses, rendered markup, URLs, storage keys, analytics events.
- Run typecheck, lint, tests and build first, so that existing failures are known.
- If the code has no tests, add characterization tests that capture what it does now, quirks included. If there is no test setup, define a manual check and tell the user that the safety net is weaker.

## 3. Plan

If the refactor touches more than 3 files or moves a public interface, show the target structure and the steps, then wait for approval.

## 4. Work in small steps

- One kind of change at a time: rename, extract, move, inline, then simplify.
- Run the checks after each step. If one fails, undo that step instead of patching forward.
- Update every caller in the same step. Search for string references, dynamic imports and config as well as normal imports.
- Delete code only after confirming that nothing uses it.

## What to prefer

- Early returns over nested conditions
- Names from the domain over generic ones (`data`, `handle`, `utils`)
- Pure functions for logic, with side effects at the edges
- One source of truth for types, constants and validation
- Splitting by responsibility, not by line count

## What to avoid

- Merging code that looks alike but changes for different reasons
- New abstractions with one use, or wrappers that only pass arguments through
- Switching libraries, formatting whole files, or migrating to TypeScript along the way
- Changing tests to fit the new code. A test may change only when it was tied to internals that moved; explain each case.

## Bugs found on the way

Do not fix them silently, because someone may depend on the current behavior. Report each with its location, and ask whether to fix it separately. Raise security problems immediately.

## 5. Report

- What improved, in concrete terms
- How unchanged behavior was confirmed, and what could not be checked
- Bugs found but not touched
