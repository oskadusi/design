# Typography, Spacing & Layout Reference

## Fonts

Load from Google Fonts (matching `oskadusi/oskadusi`):

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
  rel="stylesheet"
/>
```

- `--font-sans`: `'Plus Jakarta Sans', system-ui, -apple-system, BlinkMacSystemFont, sans-serif`
- `--font-mono`: `'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace`

## Type Scale

| Role | Size | Weight | Line Height | Tracking | Font |
| :--- | :--- | :---: | :---: | :---: | :--- |
| Hero Display | `clamp(38px, 5vw, 58px)` | 800 | `1.04` | `-0.035em` | Plus Jakarta Sans |
| Section Title (`h2`) | `clamp(28px, 3.2vw, 38px)` | 800 | `1.12` | `-0.025em` | Plus Jakarta Sans |
| Card Title (`h3`/`h4`) | `16px–20px` | 700 | `1.25–1.35` | `-0.015em` | Plus Jakarta Sans |
| Body | `15px–16.5px` | 400 | `1.6–1.65` | `0em` | Plus Jakarta Sans |
| Caption / Label | `12px–13.5px` | 500–600 | `1.45` | `+0.01em` | Plus Jakarta Sans |
| Eyebrow / Kicker | `11.5px` | 600 | `1.2` | `+0.12em` uppercase | JetBrains Mono |
| Token / Code | `11px–12.5px` | 500–600 | `1.5–1.62` | `0em` | JetBrains Mono |

## Spacing & Shape Tokens

- **Spacing scale:** `4px`, `8px`, `12px`, `16px`, `20px`, `24px`, `32px`, `40px`, `48px`, `64px` (`--space-1` through `--space-16`).
- **Radii:**
  - `--radius-xs`: `4px` (inline code pins)
  - `--radius-sm`: `6px` (small buttons, segmented active tab, scale steps)
  - `--radius-md`: `10px` (standard buttons, inputs, alerts)
  - `--radius-lg`: `14px` (swatch cards, program cards, poster frames)
  - `--radius-xl`: `20px` (feature panels, browser mockup, specimen card)
  - `--radius-full`: `9999px` (badges, pills, toasts)
- **Container width:** `min(1240px, 100% - 40px)` desktop; `calc(100% - 28px)` mobile (`<= 720px`).
- **Elevation:** Prefer `1px solid var(--color-border)` structure with restrained shadows (`--shadow-sm` / `--shadow-md` / `--shadow-lg`) calibrated per light vs dark mode.

## Color Proportion (60-30-10)

- **60% Neutral Canvas:** `--color-bg`, `--color-surface`, `--color-surface-subtle`
- **30% Primary Identity:** `--color-primary`, `--color-primary-soft`, `--color-primary-text`
- **10% Accent / Emphasis:** `--color-accent`, `--color-accent-soft`, semantic status badges

## Responsive Breakpoints

- Desktop: `> 1060px` (2-column hero, 3-column program cards, 11-column primitive scale strip)
- Tablet: `<= 1060px` (single-column split sections, 6-column primitive scale wrap, compact header)
- Mobile: `<= 720px` (stacked header controls, 4-column primitive scale wrap, zero horizontal overflow)
