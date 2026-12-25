# OSKADUSI Color Palettes & Verified Contrast Matrix

Synced 1:1 with `tokens/oskadusi-tokens.json` and `tokens/themes.css` (v1.0.0).

## 1. Semantic Tokens (4 Variants)

| Token (`--color-*`) | `osis-solar` Light | `osis-solar` Dark | `oxide-copper` Light | `oxide-copper` Dark | Usage Role |
| :--- | :---: | :---: | :---: | :---: | :--- |
| `bg` | `#FCF9F2` | `#110E0A` | `#F4F7F6` | `#0C1413` | Main page canvas (60%) |
| `surface` | `#FFFFFF` | `#1A150F` | `#FFFFFF` | `#131F1D` | Cards, panels, modals, inputs |
| `surface-subtle` | `#F5EFE0` | `#241D14` | `#E8F0ED` | `#1B2C29` | Alternate bands, tab wells, sidebars |
| `surface-strong` | `#EAE0C8` | `#30271B` | `#D5E4DF` | `#243A36` | Hover surfaces, active rows |
| `border` | `#DFD2B5` | `#382D1F` | `#C5D7D1` | `#283E3A` | Hairline 1px structural dividers |
| `border-strong` | `#C7B287` | `#54432D` | `#9BB8AE` | `#3E5D57` | Form inputs, focused boundaries |
| `text` | `#1C170F` | `#F8F3E8` | `#101E1C` | `#ECF4F2` | Primary headings & body copy |
| `text-muted` | `#5C4E38` | `#C4B49A` | `#425B56` | `#A3BDB7` | Descriptions & subtitles |
| `text-subtle` | `#78684E` | `#96856C` | `#546F6A` | `#78968F` | Metadata, captions, timestamps |
| `primary` | `#EB960A` | `#F5A623` | `#1E6F63` | `#4FB8A5` | Primary CTA fill & active state |
| `primary-hover` | `#D48204` | `#FFBA42` | `#16574E` | `#68C9B7` | Primary hover/pressed fill |
| `primary-soft` | `#FEF2D2` | `#2F220D` | `#DFF2EE` | `#132E29` | Soft badge & active callout fill |
| `primary-text` | `#9A5600` | `#FBC356` | `#15554C` | `#74D2C1` | Accessible brand text & links |
| `on-primary` | `#1A1308` | `#161006` | `#FFFFFF` | `#081714` | Ink rendered on top of `primary` |
| `secondary` | `#E0B010` | `#E8B91A` | `#AE552E` | `#D98258` | Secondary CTA & graphic complement |
| `secondary-soft` | `#FDF6DB` | `#2A230D` | `#FBEBE4` | `#2F1D14` | Soft secondary wash |
| `on-secondary` | `#1A1308` | `#161006` | `#FFFFFF` | `#1A0D07` | Ink rendered on top of `secondary` |
| `accent` | `#B43C30` | `#E05A47` | `#9C4724` | `#E6966C` | Selective emphasis (10%) |
| `accent-soft` | `#FCECE9` | `#331915` | `#F7E5DC` | `#342015` | Soft event badge/tag background |
| `on-accent` | `#FFFFFF` | `#160A08` | `#FFFFFF` | `#1A0D07` | Ink rendered on top of `accent` |
| `success` | `#1B7548` | `#45B97C` | `#1E7454` | `#4BC18D` | Success confirmation & active states |
| `warning` | `#A64E00` | `#F59E0B` | `#A86214` | `#E6A548` | Warnings & deadlines |
| `danger` | `#BD262C` | `#F06060` | `#B83333` | `#EE6B6B` | Validation errors & destructive actions |
| `info` | `#1B5E8F` | `#5CA4D9` | `#24638A` | `#62AED9` | Neutral system notices |

## 2. Primitive Tonal Scales (`50`–`950`)

### `osis-solar`
- **`solar-amber`:** `50:#FFFBEB` `100:#FEF3C7` `200:#FDE08B` `300:#FBC34A` `400:#F5A623` `500:#EB960A` `600:#C97504` `700:#9A5600` `800:#784106` `900:#5C3108` `950:#2E1703`
- **`osis-gold`:** `50:#FEFCF0` `100:#FDF6CF` `200:#F9E896` `300:#F4D654` `400:#E8B91A` `500:#D1A008` `600:#B4840C` `700:#8C6409` `800:#6B4B0A` `900:#4F3609` `950:#281A04`
- **`crest-terracotta`:** `50:#FEF2F0` `100:#FCE1DC` `200:#F7BFB6` `300:#EE9385` `400:#E05A47` `500:#C84435` `600:#B43C30` `700:#8F2D24` `800:#6E221B` `900:#501914` `950:#290B08`
- **`warm-neutral`:** `50:#FCF9F2` `100:#F5EFE0` `200:#EAE0C8` `300:#DFD2B5` `400:#C4B49A` `500:#96856C` `600:#78684E` `700:#5C4E38` `800:#382D1F` `900:#241D14` `950:#110E0A`

### `oxide-copper`
- **`patina`:** `50:#F0FAF8` `100:#D8F2EC` `200:#B0E4DA` `300:#7ED1C2` `400:#4FB8A5` `500:#2E9685` `600:#1E6F63` `700:#15554C` `800:#12433D` `900:#0F3531` `950:#071D1A`
- **`copper`:** `50:#FDF5F0` `100:#F9E5DA` `200:#F2C6B0` `300:#E69E7C` `400:#D98258` `500:#C66A3E` `600:#AE552E` `700:#8E4222` `800:#6E331B` `900:#512514` `950:#291108`
- **`mineral-neutral`:** `50:#F4F7F6` `100:#E8F0ED` `200:#D5E4DF` `300:#C5D7D1` `400:#A3BDB7` `500:#78968F` `600:#546F6A` `700:#425B56` `800:#283E3A` `900:#1B2C29` `950:#0C1413`

## 3. Do & Don't Contrast Rules

- **DO** put `#1A1308` (`--color-on-primary`) on `#EB960A` (`osis-solar` light primary) — **7.80:1 AAA**.
- **DON'T** put `#FFFFFF` on `#EB960A` or `#E0B010` — fails WCAG AA normal text.
- **DO** use `--color-primary-text` (`#9A5600` on light, `#FBC356` on dark) for colored text, kickers, and inline links.
- **DO** validate any edits via `bun run check:tokens`.
- **Heritage note:** `osis-solar` honors the authentic colors extracted from `LOGO_OSIS.webp` (`#B4840C`, `#C09000`, `#F0C00C`, `#B43C30`, `#181818`).
