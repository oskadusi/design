---
description: Always-on design system constraints for OSKADUSI (OSIS SMKN 2 Kota Bekasi) UI, mockups, and visual tokens.
---

# OSKADUSI Design System Rule

Apply these constraints whenever creating, editing, or reviewing UI components, pages, posters, or design tokens in this repository (and any OSKADUSI consumer project referencing it).

## 1. Authoritative Token Source
- Read colors strictly from `tokens/oskadusi-tokens.json` and `tokens/themes.css`.
- Only two official themes exist:
  - `osis-solar` (Primary: Golden Amber `#EB960A` light / `#F5A623` dark; Secondary: OSIS Gold `#E0B010` / `#E8B91A`; Accent: Crest Terracotta `#B43C30` / `#E05A47`).
  - `oxide-copper` (Primary: Verdigris Patina `#1E6F63` light / `#4FB8A5` dark; Secondary: Raw Copper `#AE552E` / `#D98258`; Accent: Burnished/Hammered Copper `#9C4724` / `#E6966C`).
- Never introduce ad-hoc unapproved brand colors or mix the two themes inside one product screen (except side-by-side comparison views scoped via `[data-theme]`).

## 2. Contrast & Accessibility Guardrails
- On `osis-solar` buttons/chips using `--color-primary` or `--color-secondary`, ALWAYS pair with dark espresso ink (`--color-on-primary`: `#1A1308` light / `#161006` dark). Never put white text on amber or gold fills.
- For brand-colored text, links, or kickers on light or soft backgrounds, use `--color-primary-text` (`#9A5600` in OSIS Solar Light, `#15554C` in Oxide Copper Light), never `--color-primary`.
- Every visible foreground/background text pair must satisfy WCAG 2.1 AA (`>= 4.5:1`), with primary body text targeting AAA (`>= 7.0:1`).
- Keep crisp visible `:focus-visible` outlines using `--color-primary-text` on all interactive controls.

## 3. Typography, Spacing & Surface Discipline
- UI & display font: `Plus Jakarta Sans` (400–800). Token/code/kicker font: `JetBrains Mono` (400–600).
- Use the 60-30-10 proportion: 60% neutral canvas (`--color-bg` / `--color-surface`), 30% primary, 10% accent.
- Define separation through subtle tonal steps (`--color-surface-subtle`) and 1px hairline borders (`--color-border`), with restrained elevation shadows.
- Border radii follow `--radius-sm` (`6px`), `--radius-md` (`10px`), `--radius-lg` (`14px`), `--radius-xl` (`20px`), and `--radius-full` for pills/badges.

## 4. Logo Usage & Co-Branding
- Pull official school, OSIS, department (`RPL`, `TKJ`, `AKL`, `TBSM`, `TEI`, `TET`, `SPW`), and club (`IRMA`, `JC`, `KOPPLING`, `PIK-R`) logos strictly from `tokens/logos.json` and `public/logos/{svg,png}/`.
- Enforce polarity: `logos/svg/logo-osis-smkn2.svg` (black shield) on light surfaces; `logos/png/logo-osis-smkn2-nobg.png` (transparent, no shield) on dark surfaces.
- Order co-branded lockups left-to-right: `SMKN 2 Kota Bekasi` → `OSIS SMKN 2` → `Jurusan / SPW / Ekskul`. Keep `>= 25%` clear space; never stretch or recolor official emblems.

## 5. Forbidden Aesthetic Clichés
- Do NOT use purple/violet accents on dark themes.
- Do NOT apply glowing colored borders, neon outlines, or gradient text fills on headlines.
- Do NOT place pulsing-dot biscuit pills above main `<h1>` headlines.
- Do NOT add grid-line/mesh backgrounds or deep card-inside-card-inside-card nesting.

## 6. Synchronization & Verification
- Any token or logo edit must keep `tokens/oskadusi-tokens.json`, `tokens/themes.css`, `tokens/logos.json`, and `.agents/skills/oskadusi-design/references/` synchronized.
- Always run `bun run check:tokens`, `bun run check`, and `bun run build` after modifying tokens, logos, or UI code.
