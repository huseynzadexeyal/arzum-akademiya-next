---
name: write-tests
description: Use when asked to write or improve tests, add coverage for a feature, or test edge cases.
---

# Write Tests

Write tests that fail when the feature breaks and stay green when only the internals change.

## 1. Learn the setup

- Find the test framework, scripts, helpers, fixtures and naming style, then follow them.
- If there is no framework, propose one that fits the stack and wait for approval. Usual choices: Vitest with Testing Library for Vite and React, Playwright for end-to-end flows.
- Run the existing tests first to know the starting state.

## 2. Decide what to test

Read the code and list the cases before writing any. Put the greatest risk first: money, auth, data loss, then main user flows, then the rest.

- **Main path:** the normal use works
- **Failure:** invalid input, network error, timeout, 401, 403, 404, 500
- **Boundaries:** 0, 1, many, the limit, and one past the limit
- **Empty values:** null, undefined, empty string, empty list
- **Text and dates:** special characters such as `ə ğ ı İ`, very long text, timezones, month ends
- **Timing:** double submit, out-of-order responses, unmount during a request
- **Access:** signed out, wrong role, another user's record

Skip cases that cannot occur, trivial getters, and behavior owned by a library.

## 3. Pick the level

- **Unit:** pure logic, calculations, validation
- **Integration:** components with their state, API routes with the database. This is the default when unsure.
- **End-to-end:** a few critical flows only, such as sign-in or checkout

## 4. Write them

- One behavior per test. The name states the condition and the result: `returns 403 when the user does not own the order`.
- Arrange, act, assert, with only the data relevant to the case visible in the test.
- Assert on results that a user or caller can see, not on private state or internal calls.
- In UI tests, query by role and label and interact as a user would.
- Mock only network, time, randomness and third-party services. Never mock the code under test.
- Keep tests independent: no shared mutable state, no required order, no real network, and never a production database.
- Wait for conditions, not for fixed times. Use fake timers for time logic.
- Avoid large snapshots and logic such as loops or conditions inside a test, except table-driven cases.

## 5. Prove that they work

- Run the new tests, then the full suite.
- For the most important tests, break the code briefly and confirm that the test fails. Restore the code afterwards.
- Run anything involving timing several times to catch flakiness.

## If a test exposes a bug

Do not change the assertion to match the wrong result. Report the bug with the failing case and ask whether to fix it.

## 6. Report

State what is covered, what is deliberately not covered and why, the commands run with their results, and any bugs found. Do not present a coverage percentage as proof of quality.
