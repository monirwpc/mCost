# mCost Design System

## Register

**Product** — the interface is the instrument. Calm, dense, keyboard-first daily tool. Familiarity beats surprise.

## Brand

**mCost.** Price-tag mark: a tag outline with a punched hole, drawn in the same 2px stroke language as the UI icons, on a soft accent tile. The tag is the universal "cost" glyph — the mark names the category without needing the wordmark. Tagline "Know where it goes" names the job: what you spent and where it went. No badge, no tagline decoration beyond the header lockup.

## Composition principle

The work pattern is **Operate + Monitor**: the add bar is the structural spine (always visible, keyboard-first), the ledger is the work surface (flat rows, grouped by day), and the month summary is the monitoring panel (spend, budget, category breakdown). No decorative hero, no marketing motion.

## Color system

Both themes are authored independently in OKLCH; the dark theme is not an inversion. Light values below; the dark theme maps semantic roles onto independently tuned values via `[data-theme="dark"]` and the `prefers-color-scheme` fallback block in `src/styles/tokens.css`.

### Light theme

| Role | Token | Value |
|---|---|---|
| Canvas | `--color-canvas` | `oklch(0.974 0.006 120)` |
| Surface | `--color-surface` | `oklch(0.995 0.003 120)` |
| Surface-2 | `--color-surface-2` | `oklch(0.945 0.008 120)` |
| Border | `--color-border` | `oklch(0.88 0.01 120)` |
| Border strong | `--color-border-strong` | `oklch(0.78 0.014 120)` |
| Text | `--color-text` | `oklch(0.24 0.02 150)` |
| Text-2 | `--color-text-2` | `oklch(0.44 0.02 150)` |
| Text muted | `--color-text-muted` | `oklch(0.53 0.02 150)` |
| Accent | `--color-accent` | `oklch(0.5 0.11 155)` |
| Accent strong | `--color-accent-strong` | `oklch(0.42 0.11 155)` |
| Accent soft | `--color-accent-soft` | `oklch(0.93 0.03 150)` |
| Accent border | `--color-accent-border` | `oklch(0.78 0.08 155)` |
| On-accent | `--on-accent` | `oklch(0.99 0 0)` |
| Success | `--color-success` | `oklch(0.5 0.12 155)` |
| Warning | `--color-warning` | `oklch(0.55 0.14 75)` |
| Error | `--color-error` | `oklch(0.55 0.17 25)` |
| Focus ring | `--focus-ring` | `2px dashed var(--color-accent)`, 2px offset |

### Dark theme

| Role | Token | Value |
|---|---|---|
| Canvas | `--dark-canvas` | `oklch(0.16 0.012 150)` |
| Surface | `--dark-surface` | `oklch(0.19 0.012 150)` |
| Surface-2 | `--dark-surface-2` | `oklch(0.23 0.014 150)` |
| Border | `--dark-border` | `oklch(0.29 0.015 150)` |
| Text | `--dark-text` | `oklch(0.92 0.01 150)` |
| Text muted | `--dark-text-muted` | `oklch(0.68 0.012 150)` |
| Accent | `--dark-accent` | `oklch(0.75 0.11 155)` |
| On-accent | `--dark-on-accent` | `oklch(0.22 0.02 150)` |
| Success | `--dark-success` | `oklch(0.7 0.12 155)` |
| Warning | `--dark-warning` | `oklch(0.78 0.12 85)` |
| Error | `--dark-error` | `oklch(0.7 0.16 25)` |

- All these values are real custom properties in `src/styles/tokens.css` and referenced via `var(...)` by components.
- All pairs pass WCAG AA and APCA (measured by the check script, 0 FAIL 0 WARN).
- The accent is restrained: primary button, focus rings, active progress, selection only. State colors carry meaning and are never the only signal (icon + text + color).

## Typography

- **Family:** system stack with Bengali fallbacks: `"Noto Sans Bengali", "Hind Siliguri", system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`. No webfonts, no reflex pairing.
- **Scale (product, compressed):**

| Step | Token | Value |
|---|---|---|
| xs | `--text-xs` | `0.75rem` (12px) |
| sm | `--text-sm` | `0.875rem` (14px) |
| base | `--text-base` | `1rem` (16px) |
| lg | `--text-lg` | `1.25rem` (20px) |
| xl | `--text-xl` | `1.75rem` (28px) |

- Weights: 400 body, 500 label, 600 emphasis, 700 totals. Line heights `1.25` tight / `1.5` normal.
- All money uses `font-variant-numeric: tabular-nums` (`--font-variant-numeric`).

## Spacing scale

Base unit 4px: `--space-1` 0.25rem / `--space-2` 0.5rem / `--space-3` 0.75rem / `--space-4` 1rem / `--space-6` 1.5rem / `--space-9` 2.25rem / `--space-12` 3rem.

## Component tokens

- **Radii:** `--radius-sm` 4px (chips, small controls), `--radius-md` 8px (cards, inputs, bars), `--radius-pill` 9999px reserved for exactly one role: the primary Add button. No global pill.
- **Shadows:** `--shadow-1` 0 1px 2px / `--shadow-2` 0 2px 6px, both translucent ink. No theatrical elevation; depth comes from hairline borders.
- **Focus:** dashed 2px ring, 2px offset, accent color, on every interactive element (`:focus-visible`).

## Button system

- **Primary:** accent fill, `--on-accent` text, weight 600, pill radius, 44px height. Hover darkens to `--color-accent-strong`. Disabled: surface-2 fill, muted text. Used only for "Add expense".
- **Ghost:** text button, text-2, hover surface-2. Month nav, theme options, "Today", "Save".
- **Icon button:** 36px hit target, muted icon, hover surface-2. Row edit/delete.
- **Danger ghost:** error text, hover error-soft. "Remove budget".
- No box shadows on buttons in any state.

## Motion

- Durations: `--dur-fast` 120ms (hover), `--dur-base` 180ms (toasts, rows), `--dur-slow` 260ms (progress bars).
- Easing: `--ease-out` cubic-bezier(0.22,1,0.36,1). Only `transform` and `opacity` animate.
- Motion is state-change-only: toast entrance, progress fill width, row hover. No page-load ceremony, no blanket reveals.
- `prefers-reduced-motion: reduce` collapses all animation in `base.css`.

## Anti-references

This design must never become: purple-blue gradients, glassmorphism, neon glows, floating stat cards, nested cards, uniform pill-everything, section eyebrow labels, emoji in UI copy, filler copy, blanket scroll reveals, reflex fonts (Inter/Plus Jakarta). The ledger is flat rows with dividers, not cards; the single card is the month summary panel because it is genuinely a self-contained module.