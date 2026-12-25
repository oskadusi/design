# Official SMKN 2 Kota Bekasi & OSKADUSI Logo Reference

Synced 1:1 with `tokens/logos.json` and `public/logos/{svg,png}/` (v1.0.0).

## 1. Complete Asset Table (15 Official Logos)

All SVG files (`public/logos/svg/`) are pure scalable vectors copied verbatim from the official HD tracing pack. All PNG files (`public/logos/png/`) are transparent RGBA HD rasters (`<= 1.03 MB`, crisp up to `1600 px+`).

| ID | Category | Display Name | SVG Path (`public/`) | PNG Path (`public/`) | Surface | When to Use |
| :--- | :--- | :--- | :--- | :--- | :---: | :--- |
| `smkn2` | `core` | SMKN 2 Kota Bekasi | `logos/svg/logo-smkn2.svg` | `logos/png/logo-smkn2.png` | `any` | Primary school crest. Always leftmost in co-branded lockups. |
| `osis-smkn2` | `core` | OSIS SMKN 2 (Perisai Hitam) | `logos/svg/logo-osis-smkn2.svg` | `logos/png/logo-osis-smkn2.png` | `light` | Official OSKADUSI crest with black shield. **Use on Light surfaces & Light mode UI.** |
| `osis-smkn2-nobg` | `core` | OSIS SMKN 2 (Tanpa Latar) | *(PNG only)* | `logos/png/logo-osis-smkn2-nobg.png` | `dark` | Transparent OSKADUSI emblem without black shield. **Use on Dark surfaces & Dark mode UI.** |
| `osis-nasional` | `core` | OSIS Nasional (Standar) | `logos/svg/logo-osis-nasional.svg` | `logos/png/logo-osis-nasional.png` | `any` | Standard national OSIS emblem without school wordmark. For inter-school templates or subtle badges. |
| `rpl` | `jurusan` | Rekayasa Perangkat Lunak (RPL) | `logos/svg/logo-rpl.svg` | `logos/png/logo-rpl.png` | `any` | RPL / Software Engineering showcases, MPLS, and department collaborations. |
| `tkj` | `jurusan` | Teknik Komputer dan Jaringan (TKJ) | `logos/svg/logo-tkj.svg` | `logos/png/logo-tkj.png` | `any` | TKJ / Networking events, competitions, MPLS, and department media. |
| `akl` | `jurusan` | Akuntansi dan Keuangan Lembaga (AKL) | `logos/svg/logo-akl.svg` | `logos/png/logo-akl.png` | `any` | AKL / Finance & Entrepreneurship events, MPLS, and certificates. |
| `tbsm` | `jurusan` | Teknik dan Bisnis Sepeda Motor (TBSM) | `logos/svg/logo-tbsm.svg` | `logos/png/logo-tbsm.png` | `any` | TBSM / Automotive workshops, MPLS, and department collaborations. |
| `tei` | `jurusan` | Teknik Elektronika Industri (TEI) | `logos/svg/logo-tei.svg` | `logos/png/logo-tei.png` | `any` | TEI / Industrial Electronics. Deep navy shape — add light framing or generous clear space on dark UI. |
| `tet` | `jurusan` | Teknik Energi Terbaharukan (TET) | `logos/svg/logo-tet.svg` | `logos/png/logo-tet.png` | `any` | TET / Renewable Energy projects, MPLS, and green-tech announcements. |
| `spw` | `jurusan` | Sekolah Pencetak Wirausaha (SPW V2) | `logos/svg/logo-spw.svg` | `logos/png/logo-spw.png` | `any` | Student entrepreneurship program, market day, and bazaar posters. |
| `ekskul-irma` | `ekskul` | Ikatan Remaja Masjid (IRMA) | `logos/svg/logo-ekskul-irma.svg` | `logos/png/logo-ekskul-irma.png` | `any` | Islamic youth organization events, PHBI, and joint OSIS programs. |
| `ekskul-jc` | `ekskul` | Japanese Club (JC) | `logos/svg/logo-ekskul-jc.svg` | `logos/png/logo-ekskul-jc.png` | `any` | Cultural festivals, MPLS club demos, and JC collaborations. |
| `ekskul-koppling` | `ekskul` | KOPPLING (Pecinta Lingkungan) | `logos/svg/logo-ekskul-koppling.svg` | `logos/png/logo-ekskul-koppling.png` | `any` | Eco-campaigns, Adiwiyata programs, and Earth Day events. |
| `ekskul-pikr` | `ekskul` | PIK-R (Konseling Remaja) | `logos/svg/logo-ekskul-pikr.svg` | `logos/png/logo-ekskul-pikr.png` | `any` | Student wellness, anti-bullying, and peer counseling campaigns. |

> `public/LOGO_OSIS.webp` is retained only for backward compatibility. New UI and design assets must pull from `public/logos/`.

## 2. Polarity & Mode Switching Rule (Mandatory)

```ts
// Recommended helper pattern (see src/lib/logos.ts)
const osisLogo = mode === "light"
  ? "logos/svg/logo-osis-smkn2.svg"       // Black shield backing — crisp on light canvas
  : "logos/png/logo-osis-smkn2-nobg.png"; // Transparent emblem — blends cleanly on dark canvas
```

- **DO** swap the OSIS logo dynamically when toggling Light vs Dark themes.
- **DON'T** put the black-shield SVG inside an extra heavy dark box on light backgrounds (the shield already frames itself cleanly).
- **DON'T** put the no-background PNG (`logo-osis-smkn2-nobg.png`) on bright white/ivory surfaces if its gold strokes lose contrast; use `logo-osis-smkn2.svg` instead.

## 3. Co-Branding Order & Clear Space

1. **Left-to-right hierarchy:**
   `SMKN 2 Kota Bekasi` (`logo-smkn2.svg`) → **1px vertical divider** → `OSIS SMKN 2` (`logo-osis-smkn2.svg` or `-nobg.png`) → optional `Jurusan / SPW / Ekskul` collaborator logo(s).
2. **Minimum clear space:** `>= 25%` of logo height on every side.
3. **Sizing:** Match optical height (e.g., `24–26 px` compact navbars, `34–40 px` headers/footers/posters), using `object-fit: contain; width: auto;` so aspect ratios are never stretched.
4. **Prohibitions:** Never recolor official emblems, add drop shadows/glows behind them, crop edges, or place directly over busy photography without a solid or scrimmed container.

## 4. Format Guide & Attribution

- **Web / Figma / Illustrator / Print:** Prefer **SVG** (infinite resolution). Import into Figma via drag-and-drop or `Shift + Ctrl + K`.
- **Canva / Slides / Non-SVG platforms:** Use the transparent **PNG HD** file in `public/logos/png/`.
- **Non-GitHub users:** Point them to the **Pustaka Logo Resmi** (`#logo`) section on the `oskadusi/design` website to download individual SVGs/PNGs or `.zip` bundles directly.
- **Attribution:** HD vector tracing by **Raden Makdum S.** (`XI RPL Industri - 19`, Instagram `@radnms_` / `@yeartica_`, June 11, 2024).
