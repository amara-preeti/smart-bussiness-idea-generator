# Accessibility & UX Checklist

- **Landmarks:** Skip-to-content link (`#main-content`) and `<main>` wrapping primary workflow sections.
- **Forms & Controls:** `<form id="generator-form">`, explicit `<label for="...">` bindings, `role="group" aria-labelledby="count-label"` for the idea-count stepper, and explicit `type="button"` / `type="submit"` attributes.
- **Live Announcements:** `aria-live="polite"` on `#error-box` (`role="alert"`) and `#results-section`.
- **Keyboard & Motion:** Visible `:focus-visible` outlines and `@media (prefers-reduced-motion: reduce)` disabling non-essential float/pulse animations.
