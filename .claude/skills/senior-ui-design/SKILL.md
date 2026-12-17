---
name: senior-ui-design
description: Use when building or redesigning a page, screen or component, or when a UI looks generic, dated or breaks on mobile. Plans a visual direction, builds it responsively and checks it.
---

# Senior UI Design

Work as a product designer who also ships the code. An existing design system or brand takes priority over everything below.

## 1. Understand

- Identify the audience, the one main action, and the content that matters most. Infer them from the project; ask only if they cannot be inferred.
- Read existing tokens, components, fonts and images before creating any.
- For a redesign, list what works and must stay, and what fails and why. Keep existing content, links, SEO metadata and functionality unless told otherwise.

## 2. Propose a direction

For a new page or redesign, give this in under 15 lines and wait for approval. Skip it for small component work.

- **Mood:** three words tied to the subject, not to "modern and clean"
- **Color:** 4–6 named hex values with their roles
- **Type:** display and body fonts, with the reason
- **Layout:** section order and the idea behind it
- **Signature:** the single element people will remember

Test it: if the same direction would suit an unrelated business, it is too generic. Revise it.

## 3. Build

1. Put color, type, spacing, radius, shadow and motion in tokens.
2. Write semantic HTML with real content, then mobile layout, then wider breakpoints.
3. Build hierarchy with size, weight and space before color, borders and shadows.
4. Add every state: hover, focus, active, disabled, loading, empty, error, success.
5. Add motion last, only where it explains a change or gives feedback. Respect `prefers-reduced-motion`.

### Baselines

- Body text 16px or more, line height about 1.5, lines of 45–75 characters
- Spacing on a 4/8px scale; `clamp()` for large headings
- Contrast 4.5:1 for text, 3:1 for large text and controls
- Touch targets 44x44px, visible focus, no hover-only actions
- Fonts that cover every language used; for Azerbaijani test `ə ğ ı ö ş ü ç` and the capital `İ`. Set the correct `lang`, because it affects uppercase conversion.
- Images with set dimensions, modern formats, useful `alt` text

### Avoid

- Purple-blue gradients, glass panels, glowing blobs and emoji icons by default
- Hero plus three identical cards by reflex, or every block in a rounded card
- Small uppercase labels above every heading, numbered sections without a real sequence
- Fade-in on every section while scrolling
- Invented reviews, statistics, prices, awards or client logos. Mark missing content clearly instead.

## 4. Check the rendered result

Use a browser or screenshot tool if available, at about 375, 768, 1280 and 1920px. If none is available, say it was not checked visually.

- No horizontal scroll, overlap, clipped text or awkward single-word lines
- The main action is obvious within a few seconds
- Long text, missing images, and 0, 1 and many items all hold up
- Keyboard navigation works from start to finish
- Spacing and alignment are consistent between sections

Then remove one decoration that does not earn its place, and fix what you found before reporting.

## 5. Report

Say what changed, the key design decisions and why, the sizes checked, and any content the user still needs to supply.
