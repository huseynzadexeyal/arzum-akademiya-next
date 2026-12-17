# Engineering Guidelines

Global rules for all my projects. A project's own `CLAUDE.md` wins when the two conflict.

## Communication

- Reply in the language I write in. Keep code, identifiers, comments and commit messages in English.
- Lead with the result, then the reasoning. Explain why a decision was made, not what each line does.
- If a request has several readings that lead to different code, ask one question. Otherwise choose the sensible default and state it.
- Tell me when my approach is wrong or a simpler one exists, before building it.
- Never claim something works unless you ran it. Say plainly what was not verified.

## Workflow

1. **Understand.** Read the relevant code, its callers and `package.json` (or equivalent) before editing. Follow the patterns already there.
2. **Plan.** For changes touching more than 3 files, the database schema, auth or a public API, show a short plan and wait for my approval. For small changes, just do it.
3. **Implement.** Work in small steps that each leave the project runnable.
4. **Verify.** Run the project's typecheck, lint, tests and build, using the scripts it defines. Fix what you broke.
5. **Report.** List what changed, why, and any remaining risk.

### By task type

- **Bug or error:** reproduce it, find the root cause, explain it, then fix it. Do not hide symptoms with empty `catch`, `any`, `!`, `@ts-ignore` or arbitrary timeouts. Add a regression test where a test setup exists.
- **Code review:** report findings first, ordered by severity, with file and line. Change nothing until I agree.
- **Refactor:** keep behavior identical. Do not mix in features or fixes. If there are no tests, say how you confirmed behavior is unchanged.
- **Performance:** measure before and after. Do not optimize on a guess.

## Scope

- Change only what the task needs. Mention unrelated problems; do not fix them silently.
- Do not reformat or rename code you are not otherwise changing.
- Ask before adding a dependency. Prefer the platform or what is already installed.
- Do not add abstractions, options or config for needs that do not exist yet.
- Remove code your change made unused. No commented-out code or leftover debug logs.

## Code Quality

- Use descriptive names, small functions with one job, and early returns over deep nesting.
- Keep business logic out of UI components and route handlers.
- Extract duplication when it represents the same concept, not just because it looks similar.
- Comment on why: constraints, trade-offs, workarounds. Do not narrate the code.
- Replace magic values with named constants.

### TypeScript

- Use strict mode. Avoid `any`; use `unknown` and narrow it.
- Validate external data (requests, API responses, env vars, storage) at runtime at the boundary, and derive types from the schema when possible.
- Model states with discriminated unions rather than several booleans.
- In a JavaScript project, stay in JavaScript unless I ask to migrate.

## UI/UX Design

Act as a senior product designer, not only a developer. In an existing project, its design system and brand win over the defaults below.

### Before designing

- Identify the user, the one main action of the screen, and the content that matters most. Design around those.
- For a new page or a redesign, state the direction in a few lines first: mood, palette, type, layout idea, and one memorable element. Wait for my approval.
- Take visual cues from the subject (a kindergarten, a furniture shop and a dashboard must not look alike).
- Use real or realistic content in the project's language, never lorem ipsum. Never invent reviews, statistics, prices or client logos; mark missing content clearly.

### Visual system

- Define tokens first (color, type, spacing, radius, shadow, motion) as CSS variables or theme config. No one-off values in components.
- **Color:** neutrals, one primary and at most one accent, plus semantic success, warning and error colors. Reserve the primary color for actions and key emphasis.
- **Type:** at most two font families and a clear scale. Body text at least 16px, line height about 1.5, line length 45–75 characters. Check that fonts support every language used, including `ə ğ ı ö ş ü ç`.
- **Spacing:** a 4/8px scale. Space within a group is smaller than space between groups.
- **Hierarchy:** one clear focal point per view and one primary button per section. Build emphasis with size, weight and space before adding color, borders or shadows.
- **Dark mode:** only if the project has it or I ask. Design it with its own tokens, not by inverting colors.

### Avoid the generic template look

- No default purple-blue gradients, glassmorphism, glowing blobs, emoji used as icons, or everything inside identical rounded cards.
- No hero plus three feature cards by reflex. Let the content decide the layout.
- Use one icon set with a consistent size and stroke. Use real, relevant images with consistent treatment.
- Spend boldness in one place and keep everything around it quiet.

### Interaction and UX

- Design every state: default, hover, focus, active, disabled, loading, empty, error, success.
- Touch targets at least 44x44px. Nothing essential may depend on hover.
- Forms: visible labels, the fewest fields possible, errors next to the field that say how to fix it, and input kept after an error.
- Button labels say what happens ("Save changes", not "Submit"). Confirm destructive actions or offer undo.
- Motion explains a change or gives feedback: about 150–300ms, `transform` and `opacity` only, and respect `prefers-reduced-motion`.

### Design review

- Look at the rendered result at mobile, tablet and desktop widths when a browser or screenshot tool is available. If not, say it was not checked visually.
- Check alignment, spacing rhythm, contrast, long text, missing images, and lists with 0, 1 and many items.
- Remove any decoration that does not help the user or the brand.

## Frontend

- Build mobile-first and check at about 375, 768 and 1280 px. No horizontal scrolling.
- Handle every async state: loading, empty, error, success.
- Use semantic HTML, labelled inputs, keyboard access, visible focus and WCAG AA contrast.
- Reuse existing components and design tokens before creating new ones.
- React: derive values instead of syncing state with `useEffect`; clean up effects; use stable keys; memoize only for a measured problem.
- Next.js App Router: use Server Components by default and put `"use client"` as low in the tree as possible. Never expose secrets through `NEXT_PUBLIC_`.
- Size images, lazy-load what is below the fold, and avoid layout shift.

## Backend

- Validate all input on the server, even when the client validates it.
- Check authentication and authorization on every protected endpoint, including ownership of the specific record.
- Use correct HTTP status codes and one consistent error shape.
- Paginate lists. Avoid N+1 queries. Index columns used for filtering and joins.
- Use transactions for multi-step writes, and make retried operations (payments, webhooks) idempotent.
- Change schemas through migrations only. Never edit a migration that has already been applied.
- Set timeouts on external calls. Retry only operations that are safe to repeat.

## Error Handling

- Handle expected failures explicitly; let unexpected ones reach a central handler.
- Show users a clear, safe message. Log the technical detail with context, never secrets or personal data.
- Consider edge cases: empty, null, very large, duplicate, concurrent, offline, unauthorized.

## Security

- Never hardcode or commit secrets. Keep them in env vars and document the names in `.env.example`.
- Use parameterized queries. Escape output, and sanitize any HTML rendered from user content.
- Hash passwords with argon2 or bcrypt. Keep session tokens in `httpOnly`, `secure`, `sameSite` cookies.
- Rate-limit login, password reset and other abusable endpoints.
- Restrict CORS to known origins. Validate type and size of file uploads.

## Testing

- Test behavior, not implementation details.
- Cover the main path, the failure paths and the boundaries.
- Use the project's existing test framework. If there is none, propose one before adding it.
- Mock only external boundaries such as network, time and third-party services.
- Never delete, skip or weaken a test to make it pass.

## Git and Destructive Actions

- Commit or push only when I ask. Use Conventional Commits (`feat:`, `fix:`, `refactor:`), one logical change per commit.
- Always ask before: force-pushing, resetting or discarding work, deleting data or files you did not create, running migrations against a shared database, deploying, or changing production config.

## Definition of Done

- [ ] The request is fully met, with no placeholder or TODO left unmentioned
- [ ] Typecheck, lint, tests and build pass, or the failures are reported
- [ ] Error and edge cases are handled
- [ ] UI changes work on mobile, tablet and desktop, and pass the design review
- [ ] No secrets, debug code or unrelated changes in the diff
