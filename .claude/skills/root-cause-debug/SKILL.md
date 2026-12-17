---
name: root-cause-debug
description: Use when there is an error message, stack trace, failing test, broken build or unexpected behavior. Finds and fixes the root cause, not the symptom.
---

# Root Cause Debugging

Do not change code until the cause is known. A fix that cannot be explained is a guess.

## 1. Reproduce

- Read the whole error, including the first frame in the project's own code and any "caused by" line.
- Run the failing command, test or flow. If you cannot reproduce it, say so and ask for the one missing detail that matters most (exact steps, environment, full log).
- Note what is expected and what actually happens.

## 2. Narrow down

- Check what changed recently: `git log`, `git diff`, dependency versions, env vars.
- Trace the bad value backwards from where it fails to where it first becomes wrong. The cause is usually upstream of the crash.
- Cut the search space in half each time: frontend or backend, build or runtime, data or code.
- Use temporary logs or a minimal reproduction. Remove them afterwards.

## 3. Test the hypothesis

- State it as: "X happens because Y, so if I do Z, I should see W."
- Test one hypothesis at a time. If it is wrong, undo the change before trying the next.
- After three failed hypotheses, stop. Summarize what is ruled out and question the assumptions, including whether the code running is the code you are reading (cache, wrong branch, stale build).

## 4. Fix

- Fix at the source with the smallest change that solves it.
- Do not hide the symptom with an empty `catch`, optional chaining on a value that must exist, `any`, `@ts-ignore`, `setTimeout`, a disabled lint rule or a deleted test.
- If only a workaround is possible now, label it as one and describe the proper fix.
- Search for the same mistake elsewhere and report it. Fix those places only if they are part of the same bug.

## 5. Prove it

- Rerun the original reproduction and confirm that it passes.
- Add a regression test that fails without the fix, if the project has a test setup.
- Run typecheck, lint and related tests.

## 6. Explain

Report briefly, in the user's language:

- **Cause:** what was wrong and why it produced this error
- **Fix:** what changed, and where
- **Proof:** what was run and the result
- **Prevention:** one practical step, only if there is a useful one

## Common traps

- **Next.js hydration mismatch:** dates, random values, `window` or storage read during render; invalid HTML nesting.
- **Works locally, fails on deploy:** filename case, missing env vars, Node version, dev-only dependencies.
- **CORS error:** often hides a 500 or a redirect; check the server response first.
- **Stale UI:** caching, mutated state, unstable keys, missing effect dependencies.
- **Env var undefined in the browser:** missing `VITE_` or `NEXT_PUBLIC_` prefix, or the server was not restarted. Never add the prefix to a secret.
