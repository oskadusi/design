# AGENTS.md — OSKADUSI Design System (`oskadusi/design`)

This repository is the **official visual reference, interactive palette hub, and single source of truth** for **OSKADUSI (OSIS SMKN 2 Kota Bekasi)**.

## Canonical Sources of Truth

Never invent or guess hex codes. Always read from these canonical files:

- [`tokens/oskadusi-tokens.json`](./tokens/oskadusi-tokens.json) — Machine-readable definitions for both official themes (`osis-solar` and `oxide-copper`), Light & Dark modes, semantic roles, typography, spacing, radii, and 11-step `50–950` primitive scales.
- [`tokens/themes.css`](./tokens/themes.css) — CSS custom properties scoped via `[data-theme][data-mode]`, synced 1:1 with `tokens/oskadusi-tokens.json`.
- [`public/LOGO_OSIS.webp`](./public/LOGO_OSIS.webp) — Authentic OSIS SMKN 2 Kota Bekasi crest.

For deeper, on-demand procedures and full color/layout tables, activate the workspace skill [`.agents/skills/oskadusi-design/SKILL.md`](./.agents/skills/oskadusi-design/SKILL.md).

## Official Themes Decision Matrix

| Theme ID | Name | Mood & Heritage | Light/Dark Role | Best Used For |
| :--- | :--- | :--- | :--- | :--- |
| `osis-solar` | **OSIS Solar** | Golden Amber & Warm Orange derived from `LOGO_OSIS.webp` (`#B4840C`/`#C09000`/`#F0C00C`) + crest terracotta (`#B43C30`) | **Primary Brand** · Energetic & Official | `oskadusi.web.id` flagship site, Classmeet/MPLS/Open Recruitment posters, Instagram core feeds, certificates |
| `oxide-copper` | **Oxide Copper** | Oxidized Verdigris Patina primary + Raw/Burnished Copper secondary/accent over mineral chalk/slate neutrals | **Alternative Brand** · Editorial & Modern | `oskadusi/election` e-voting UI, documentation portals, internal dashboards, aspiration hubs, special editorial issues |

Both themes ship verified **Light** and **Dark** modes (4 total variants). Never mix `osis-solar` brand tokens with `oxide-copper` brand tokens inside the same screen unless showing a side-by-side comparison.

## Non-Negotiable Visual Rules

1. **Dark ink on amber buttons (critical):** `osis-solar` primary (`#EB960A` light / `#F5A623` dark) and secondary (`#E0B010` / `#E8B91A`) **MUST** use dark espresso ink (`--color-on-primary`: `#1A1308` / `#161006`, >= 7.8:1 AAA) — **never white text**. For brand-colored links/text on light surfaces, use `--color-primary-text` (`#9A5600`, >= 5.09:1 AA).
2. **60-30-10 balance:** ~60% neutral canvas (`--color-bg`, `--color-surface`), ~30% primary brand color, ~10% selective accent.
3. **Typography:** `Plus Jakarta Sans` (weights 400–800) for display, headings, and UI body; `JetBrains Mono` (weights 400–600) for tokens, code, and metadata kickers.
4. **WCAG 2.1 contrast floor:** Primary body text >= 7.0:1 (AAA); muted text, subtle metadata, links, and button labels >= 4.5:1 (AA).
5. **Visual discipline (forbidden clichés):**
   - No purple/violet accents on dark backgrounds.
   - No glowing colored outlines or heavy neon box shadows.
   - No gradient text fills across headline keywords.
   - No biscuit/pill badge with a pulsing dot placed directly above headlines.
   - No decorative grid-line or particle-mesh backgrounds.
   - No over-nested card stacks (max 1 nested surface card inside another).

## Working Inside This Repository (`oskadusi/design`)

- **Package manager:** Bun (`bun install`, `bun run dev`).
- **Website language:** Bahasa Indonesia for all user-facing UI, mockups, and `README.md`. Keep `AGENTS.md`, `.agents/`, code identifiers, and token keys in technical English.
- **Svelte 5:** Use runes (`$state`, `$derived`) and standard DOM event props (`onclick`), not legacy Svelte 4 syntax.
- **Relative asset paths:** Keep `base: "./"` in `vite.config.ts` and reference `LOGO_OSIS.webp` via `${import.meta.env.BASE_URL}LOGO_OSIS.webp` so both Vercel and GitHub Pages work without 404s.
- **Whenever changing any color token:** update **both** `tokens/oskadusi-tokens.json` and `tokens/themes.css`, plus reference docs in `.agents/skills/oskadusi-design/references/palettes.md`.
- **Mandatory verification before finishing:**
  ```bash
  bun run check:tokens   # JSON <-> CSS parity, WCAG 2.1 contrast, required .agents docs
  bun run check          # svelte-check + tsc
  bun run build          # Vite production bundle
  ```

## Consuming This Design System in Other OSKADUSI Repos

- **`oskadusi/oskadusi` (React 19 + Tailwind CSS v3):** Copy the Tailwind v3 preset from the website exporter (or map CSS vars from `tokens/themes.css` into `tailwind.config.js`). Ensure `Plus Jakarta Sans` is loaded (already configured in `oskadusi/oskadusi`).
- **`oskadusi/election` (Svelte 5 + Vanilla CSS):** Drop `tokens/themes.css` into `frontend/src/`, set `data-theme="oxide-copper"` (or `"osis-solar"`) and `data-mode` on `<html>`, and consume `--color-*`, `--font-*`, and `--radius-*` variables directly.
- **Non-web design tools (Canva, Figma, Illustrator):** Download the `1200×800` Palette Card SVG/PNG (2x) or `1080×1080` Instagram Poster SVG directly from the hub website, or copy the HEX List export.
