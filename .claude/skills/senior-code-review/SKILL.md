---
name: senior-code-review
description: Use when asked to review code, a diff, a PR or a project's architecture, or to find bugs. Reports ranked findings and changes nothing until approved.
---

# Senior Code Review

Find problems that matter, prove them, and report them in order of impact. Do not edit files during the review.

## 1. Set the scope

- If the user named files, a diff or a PR, review that. Otherwise, review uncommitted changes (`git diff HEAD` plus untracked files). If there are none, ask what to review.
- Read the changed code in full, then its callers, types, tests and the config it depends on. A diff alone hides most real bugs.
- Read the project's CLAUDE.md and follow its conventions when judging style.

## 2. Look for problems, in this order

1. **Correctness:** wrong conditions, off-by-one, null or undefined, stale closures, missing `await`, race conditions, unhandled rejections, timezone and rounding errors.
2. **Security:** missing authorization or ownership checks, injection, XSS, exposed secrets, unvalidated input, unsafe file uploads, open CORS.
3. **Data:** missing transactions, non-idempotent retries, destructive migrations, N+1 queries, missing indexes.
4. **Failure paths:** swallowed errors, no timeout, missing loading, empty or error states.
5. **Performance:** needless re-renders, large bundles, unbounded lists, repeated work in hot paths.
6. **Maintainability:** duplicated concepts, business logic in UI, misleading names, dead code.
7. **Tests:** untested failure paths, tests that cannot fail.

## 3. Verify each finding

- Trace a concrete input or state that leads to the wrong result. If you cannot, drop the finding or label it "Needs confirmation".
- Check that the problem is not already handled elsewhere (middleware, schema, caller).
- Run typecheck, lint and tests if available, and report the results.
- Leave out style opinions that a formatter or linter would handle.

## 4. Report

Start with a one-sentence verdict: safe to merge, safe after fixes, or not safe. Then list findings by severity:

- **Critical:** security hole, data loss, crash on a main path
- **High:** wrong behavior in realistic use
- **Medium:** edge case, performance or maintainability problem with a real cost
- **Low:** small improvement; at most 3 of these

For each finding give:

- Location as `file:line`
- What is wrong, in one sentence
- How it fails: the input or state, and the result
- The suggested fix, with a short snippet when it helps

If there are no significant problems, say so. Do not invent findings to fill the list. State what was not reviewed or could not be run.

## 5. Wait

Ask which findings to fix. After approval, fix only those, then rerun the checks.

## Architecture reviews

When the request covers a whole project:

- Map the entry points, modules, data flow and external services first.
- Judge boundaries, dependency direction, where state lives, error strategy, auth model, and how hard the next likely feature would be to add.
- Recommend changes suited to the project's actual size. Do not propose microservices, new layers or a rewrite without a concrete problem that they solve.
- Order recommendations by value against effort, and name what is already good and should stay.
