---
name: performance-audit
description: Use when a page, API, query or build is slow, when Lighthouse or Core Web Vitals are poor, or when asked to improve performance. Measures before and after.
---

# Performance Audit

Measure, fix the largest bottleneck, measure again. No optimization without a number.

## 1. Set the target

- Find out what is slow, for whom, and on which device or data size.
- Core Web Vitals "good" thresholds at the 75th percentile: LCP 2.5s or less, INP 200ms or less, CLS 0.1 or less.
- For an API or query, use the project's own target. If there is none, agree on one.

## 2. Measure the baseline

- Test a production build, never the dev server.
- Use mobile conditions with CPU and network throttling for web pages. Run at least 3 times and take the median.
- Choose the tool for the problem: Lighthouse or the Performance panel for pages, a bundle analyzer for JavaScript, the React Profiler for renders, `EXPLAIN ANALYZE` for SQL, request timing for APIs.
- `EXPLAIN ANALYZE` executes the statement. Never run it on a write against real data.
- If measuring is impossible here, say so, give the user the exact command to run, and label every finding as a hypothesis.

## 3. Find the bottleneck

Locate where the time goes before choosing a fix.

**Slow load**
- Unoptimized or oversized images; a lazy-loaded main image
- Render-blocking CSS, fonts and third-party scripts
- Large bundles: whole-library imports, heavy dependencies, no route splitting
- Slow server response, request waterfalls, missing cache or compression
- Next.js: `"use client"` too high in the tree, accidental dynamic rendering

**Slow interaction**
- Long tasks on the main thread, unvirtualized long lists
- State held too high, unstable context values, work repeated on every render
- Animating layout properties instead of `transform` and `opacity`

**Layout shift**
- Media without dimensions, late banners, font swaps without a matched fallback

**Slow backend**
- N+1 queries, missing indexes, `SELECT *`, no pagination
- Sequential calls that could run in parallel, slow work inside the request
- Missing connection pooling

## 4. Fix

- Rank by expected gain against effort and risk. Start with the largest.
- Make one change at a time and measure each. Revert any change with no clear gain.
- Keep behavior, design and accessibility the same.
- Prefer doing less work over caching. If caching, define the key, lifetime and invalidation, and never share private data between users.
- Add `useMemo`, `useCallback` or `memo` only where the profiler shows a benefit. Skip manual memoization if the project uses React Compiler.
- Ask before adding a dependency, an index on a large production table, or a new cache service.

## 5. Verify

Repeat the baseline measurement under the same conditions. Run typecheck, tests and build.

## 6. Report

| Change | Why it was slow | Before | After |
|---|---|---|---|

Include only measured numbers, with the conditions used. Then list remaining opportunities in order of value, any trade-offs, and say when further work is no longer worthwhile.
