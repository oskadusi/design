# AGENTS.md — OSKADUSI Design System (`oskadusi/design`)

This repository is the **official visual reference, interactive palette hub, logo kit, and single source of truth** for **OSKADUSI (OSIS SMKN 2 Kota Bekasi)**.

## Canonical Sources of Truth

Never invent or guess hex codes or logo paths. Always read from these canonical files:

- [`tokens/oskadusi-tokens.json`](./tokens/oskadusi-tokens.json) — Machine-readable definitions for both official themes (`osis-solar` and `oxide-copper`), Light & Dark modes, semantic roles, typography, spacing, radii, and 11-step `50–950` primitive scales.
- [`tokens/themes.css`](./tokens/themes.css) — CSS custom properties scoped via `[data-theme][data-mode]`, synced 1:1 with `tokens/oskadusi-tokens.json`.
- [`tokens/logos.json`](./tokens/logos.json) — Machine-readable manifest for all **15 official logos** (school, OSIS variants, 6 jurusan + SPW, 4 ekskul) with polarity rules, paths, and attribution.
- [`public/logos/svg/`](./public/logos/svg/) (14 vector SVGs) & [`public/logos/png/`](./public/logos/png/) (15 transparent HD PNGs). (`public/LOGO_OSIS.webp` is kept solely for backward compatibility.)

For deeper, on-demand procedures and full color/layout/logo tables, activate the workspace skill [`.agents/skills/oskadusi-design/SKILL.md`](./.agents/skills/oskadusi-design/SKILL.md).

## Official Themes Decision Matrix

| Theme ID | Name | Mood & Heritage | Light/Dark Role | Best Used For |
| :--- | :--- | :--- | :--- | :--- |
| `osis-solar` | **OSIS Solar** | Golden Amber & Warm Orange derived from the OSIS crest gold (`#B4840C`/`#C09000`/`#F0C00C`) + crest terracotta (`#B43C30`) | **Primary Brand** · Energetic & Official | `oskadusi.web.id` flagship site, Classmeet/MPLS/Open Recruitment posters, Instagram core feeds, certificates |
| `oxide-copper` | **Oxide Copper** | Oxidized Verdigris Patina primary + Raw/Burnished Copper secondary/accent over mineral chalk/slate neutrals | **Alternative Brand** · Editorial & Modern | `oskadusi/election` e-voting UI, documentation portals, internal dashboards, aspiration hubs, special editorial issues |

Both themes ship verified **Light** and **Dark** modes (4 total variants). Never mix `osis-solar` brand tokens with `oxide-copper` brand tokens inside the same screen unless showing a side-by-side comparison.

## Official Logo Selection Matrix

| Context | File to Use (`public/`) | Surface Rule |
| :--- | :--- | :--- |
| **School (SMKN 2 Kota Bekasi)** | `logos/svg/logo-smkn2.svg` (PNG fallback: `logos/png/logo-smkn2.png`) | Any surface; **always leftmost** in co-branded lockups |
| **OSIS SMKN 2 — Light Mode** | `logos/svg/logo-osis-smkn2.svg` (black shield) | Light surfaces / Light mode UI |
| **OSIS SMKN 2 — Dark Mode** | `logos/png/logo-osis-smkn2-nobg.png` (transparent, no shield) | Dark surfaces / Dark mode UI |
| **OSIS Nasional (generic)** | `logos/svg/logo-osis-nasional.svg` | Inter-school templates or badges |
| **Jurusan & Program (7)** | `logos/svg/logo-{rpl,tkj,akl,tbsm,tei,tet,spw}.svg` | Right of OSIS logo when collaborating; see `references/logos.md` |
| **Ekstrakurikuler (4)** | `logos/svg/logo-ekskul-{irma,jc,koppling,pikr}.svg` | Right of OSIS logo on co-hosted events |

Full table, PNG fallbacks, clear-space rules, and attribution (**Raden Makdum S.**, `@radnms_` / `@yeartica_`) live in [`.agents/skills/oskadusi-design/references/logos.md`](./.agents/skills/oskadusi-design/references/logos.md).

## Non-Negotiable Visual Rules

1. **Dark ink on amber buttons (critical):** `osis-solar` primary (`#EB960A` light / `#F5A623` dark) and secondary (`#E0B010` / `#E8B91A`) **MUST** use dark espresso ink (`--color-on-primary`: `#1A1308` / `#161006`, >= 7.8:1 AAA) — **never white text**. For brand-colored links/text on light surfaces, use `--color-primary-text` (`#9A5600`, >= 5.09:1 AA).
2. **60-30-10 balance:** ~60% neutral canvas (`--color-bg`, `--color-surface`), ~30% primary brand color, ~10% selective accent.
3. **Typography:** `Plus Jakarta Sans` (weights 400–800) for display, headings, and UI body; `JetBrains Mono` (weights 400–600) for tokens, code, and metadata kickers.
4. **WCAG 2.1 contrast floor:** Primary body text >= 7.0:1 (AAA); muted text, subtle metadata, links, and button labels >= 4.5:1 (AA).
5. **Logo polarity & co-branding:** Use `logo-osis-smkn2.svg` on light surfaces and `logo-osis-smkn2-nobg.png` on dark surfaces. Order co-branded lockups left-to-right: `SMKN 2` → `OSIS SMKN 2` → `Jurusan/SPW/Ekskul`. Never distort or recolor official emblems.
6. **Visual discipline (forbidden clichés):**
   - No purple/violet accents on dark backgrounds.
   - No glowing colored outlines or heavy neon box shadows.
   - No gradient text fills across headline keywords.
   - No biscuit/pill badge with a pulsing dot placed directly above headlines.
   - No decorative grid-line or particle-mesh backgrounds.
   - No over-nested card stacks (max 1 nested surface card inside another).

## Working Inside This Repository (`oskadusi/design`)

- **Package manager:** Bun (`bun install`, `bun run dev`).
- **Website language:** Bahasa Indonesia for all user-facing UI, mockups, and `README.md`. Keep `AGENTS.md`, `.agents/`, code identifiers, and token keys in technical English.
- **Svelte 5:** Use runes (`$state`, `$derived`), `class={[...]}` array/object syntax, and standard DOM event props (`onclick`).
- **Relative asset paths:** Keep `base: "./"` in `vite.config.ts` and resolve all assets via `${import.meta.env.BASE_URL}` (`assetUrl()` in `src/lib/logos.ts`) so Cloudflare Pages, Vercel, and GitHub Pages work without 404s.
- **Whenever changing any color token or logo:** update the canonical JSON (`tokens/oskadusi-tokens.json` or `tokens/logos.json`), `tokens/themes.css` (for colors), and matching reference docs under `.agents/skills/oskadusi-design/references/`.
- **Mandatory verification before finishing:**
  ```bash
  bun run check:tokens   # JSON <-> CSS parity, tokens/logos.json (<5 MB), WCAG 2.1, .agents docs
  bun run check          # svelte-check + tsc (0 errors, 0 warnings)
  bun run build          # Vite production bundle -> dist/
  ```

## Consuming This Design System in Other OSKADUSI Repos

- **`oskadusi/oskadusi` (React 19 + Tailwind CSS v3):** Copy the Tailwind v3 preset from the website exporter (or map CSS vars from `tokens/themes.css` into `tailwind.config.js`), and copy needed SVGs/PNGs from `public/logos/`.
- **`oskadusi/election` (Svelte 5 + Vanilla CSS):** Drop `tokens/themes.css` into `frontend/src/`, set `data-theme="oxide-copper"` (or `"osis-solar"`) and `data-mode` on `<html>`, and include `logo-smkn2.svg` + polarity-matched OSIS logo.
- **Non-web design tools (Canva, Figma, Illustrator):** Download individual SVGs/PNGs or `.zip` logo bundles directly from the `#logo` section, plus the `1200×800` Palette Card SVG/PNG (2x) or `1080×1080` Instagram Poster SVG.
