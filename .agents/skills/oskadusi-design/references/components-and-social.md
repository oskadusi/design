# Component Recipes & Social Media Asset Guide

## 1. Svelte 5 + Vanilla CSS (`oskadusi/election` & `oskadusi/design`)

Import `tokens/themes.css` once at entry (`src/main.ts`), then set attributes on `<html>`:

```html
<html lang="id" data-theme="oxide-copper" data-mode="light">
```

Standard primary button and card recipe:

```css
.btn-primary {
  background-color: var(--color-primary);
  color: var(--color-on-primary);
  border-radius: var(--radius-md);
  font-weight: 600;
}
.btn-primary:hover {
  background-color: var(--color-primary-hover);
}

.card {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
}
```

## 2. React 19 + Tailwind CSS v3 (`oskadusi/oskadusi`)

Use the **Tailwind v3** export tab in the design hub website to copy semantic colors + primitive scales directly into `tailwind.config.js` under `theme.extend.colors.oskadusi`.

Example JSX with safe contrast:

```tsx
<button className="rounded-[10px] bg-oskadusi-primary px-4 py-2.5 text-sm font-semibold text-oskadusi-on-primary hover:bg-oskadusi-primary-hover">
  Lihat Program Kerja
</button>

<span className="rounded-full bg-oskadusi-primary-soft px-2.5 py-1 text-xs font-bold text-oskadusi-primary-text">
  Divisi Media
</span>
```

## 3. Instagram Poster & Story Specifications

| Format | Dimensions | Aspect Ratio | Safe Margins | Layout Structure |
| :--- | :---: | :---: | :---: | :--- |
| Feed Post | `1080 × 1080 px` | `1:1` | `88 px` horizontal, `80 px` vertical | Top dual accent strip (`primary` + `30% accent`), logo + event code pill, oversized 2-line headline (`Plus Jakarta Sans` 800), date/location strip, bottom CTA pill + `@osissmkn2bekasi` footer |
| Story | `1080 × 1920 px` | `9:16` | `72 px` horizontal, `220 px` top/bottom clear for IG chrome | Progress indicator aesthetic, logo & badge, bold headline, 3 numbered schedule cards (`--color-surface-subtle`), bottom pill CTA |

- Prefer **`osis-solar`** for school-wide celebrations and recruitment (`Classmeet`, `MPLS`, `Open Recruitment`).
- Prefer **`oxide-copper`** for e-voting reminders, editorial threads, and technical/system notices.
- Export vector SVG posters directly from the **Poster & Feed IG** tab on the design hub for import into Figma, Illustrator, or Canva.

## 4. Official Logo Kit & Co-Branding Guidelines

- Canonical manifest: `tokens/logos.json` (`15` official logos across `public/logos/svg/` and `public/logos/png/`).
- **Polarity rule:** Use `logos/svg/logo-osis-smkn2.svg` (black shield) on light surfaces and `logos/png/logo-osis-smkn2-nobg.png` (transparent, no shield) on dark surfaces.
- **Co-branding order:** Left-to-right `SMKN 2 Kota Bekasi` (`logo-smkn2.svg`) → divider → `OSIS SMKN 2` → optional `Jurusan / SPW / Ekskul` logo(s).
- Never distort aspect ratio, recolor official emblems, or place them on busy photography without a solid/scrimmed container.
- For complete per-logo paths, usage notes, and tracing credits, read [logos.md](./logos.md).
