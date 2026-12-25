---
name: oskadusi-design
description: >-
  Use this skill when designing, building, restyling, or reviewing any web UI,
  component library, e-voting screen, landing page, Instagram poster, or brand
  asset for OSKADUSI (OSIS SMKN 2 Kota Bekasi), or when updating color tokens
  in oskadusi/design.
---

# OSKADUSI Design System Skill

Follow this procedure to apply the official OSKADUSI visual identity consistently across codebases and graphic design assets.

## Step 1: Select the Official Theme & Mode

1. Determine the product context:
   - **`osis-solar` (Primary Brand):** Use for the official website (`oskadusi.web.id`), flagship events (Classmeet, MPLS, Pensi, Open Recruitment), Instagram primary feeds, and formal announcements.
   - **`oxide-copper` (Alternative Brand):** Use for `oskadusi/election` e-voting tools, technical documentation, internal dashboards, aspiration portals, and special editorial editions.
2. Confirm whether the deliverable requires **Light**, **Dark**, or **Both** modes. Default to supporting both via `[data-theme="<id>"][data-mode="<light|dark>"]`.

## Step 2: Load Exact Reference Specifications

Read only the reference file(s) needed for the current task:
- Exact semantic tokens, 11-step `50–950` tonal scales, WCAG contrast matrix, and Do/Don't rules:
  [palettes.md](./references/palettes.md)
- Font loading, type scale, spacing, radii, shadows, and responsive grid rules:
  [typography-and-layout.md](./references/typography-and-layout.md)
- Copy-paste component patterns (Svelte 5 CSS vars & Tailwind v3 for `oskadusi/oskadusi`), Instagram 1:1 / 9:16 poster layout rules:
  [components-and-social.md](./references/components-and-social.md)
- Complete 15-logo official asset catalog (`SMKN 2`, `OSIS`, 6 jurusan + `SPW`, 4 ekskul), polarity rules, and co-branding hierarchy:
  [logos.md](./references/logos.md)

The live machine-readable sources of truth are [`../../../tokens/oskadusi-tokens.json`](../../../tokens/oskadusi-tokens.json), [`../../../tokens/logos.json`](../../../tokens/logos.json), and [`../../../tokens/themes.css`](../../../tokens/themes.css).

## Step 3: Implement with Strict Guardrails

1. Consume CSS variables (`--color-*`, `--font-*`, `--radius-*`) or exported Tailwind/JSON tokens — do not hardcode arbitrary hex values.
2. Verify button ink contrast:
   - `osis-solar` amber/gold buttons MUST use dark ink (`--color-on-primary: #1A1308` light / `#161006` dark).
   - `oxide-copper` light buttons (`#1E6F63`) use white ink (`#FFFFFF`); dark buttons (`#4FB8A5`) use deep dark ink (`#081714`).
3. Apply `Plus Jakarta Sans` for UI/headlines and `JetBrains Mono` for token names, kickers, dates/codes, and snippets.
4. Keep layouts restrained and editorial (60-30-10 color balance, 1px `--color-border` structure, zero purple-on-dark, zero glowing borders, zero gradient headline text).
5. Select official logos from `tokens/logos.json`: place `logo-smkn2.svg` leftmost, then `logo-osis-smkn2.svg` on light surfaces or `logo-osis-smkn2-nobg.png` on dark surfaces, then any collaborating department/club logo. Preserve `>= 25%` clear space.

## Step 4: Validate

When working inside `oskadusi/design`, run:
```bash
bun run check:tokens   # Confirms JSON <-> CSS parity, tokens/logos.json (<5 MB), WCAG 2.1, and doc completeness
bun run check          # Confirms Svelte 5 + TypeScript correctness (0 errors, 0 warnings)
bun run build          # Confirms clean production bundle with relative asset paths
```
When applying tokens in another OSKADUSI repo, verify visually in both light and dark modes (or whichever mode the app targets) and confirm zero contrast regressions on primary buttons, links, form errors, badges, and co-branded logos.
