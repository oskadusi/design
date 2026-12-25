# OSKADUSI Design System (`oskadusi/design`)

Pusat acuan desain resmi, explorer palet warna interaktif, mockup langsung, dan pedoman AI agent untuk **OSKADUSI (OSIS SMKN 2 Kota Bekasi)**.

Website ini dibuat agar **desainer grafis** (Canva/Figma/Instagram), **pengembang web** (`oskadusi/oskadusi`, `oskadusi/election`), dan **AI agent** menggunakan satu sumber kebenaran warna & tipografi yang sama.

## Dua Tema Resmi (4 Varian)

| Tema | Karakter & Asal Warna | Mode Tersedia | Cocok Untuk |
| :--- | :--- | :---: | :--- |
| **OSIS Solar** (`osis-solar`) | Kuning-oren & emas hangat dari `LOGO_OSIS.webp` (`#B4840C` / `#C09000` / `#F0C00C`) dengan aksen merah terracotta lambang OSIS (`#B43C30`) | Terang & Gelap | Website utama (`oskadusi.web.id`), poster Classmeet/MPLS/Open Recruitment, feed IG inti |
| **Oxide Copper** (`oxide-copper`) | Hijau-toska patina teroksidasi (`verdigris`) sebagai primary dan tembaga hangat sebagai secondary/accent | Terang & Gelap | Aplikasi e-voting (`oskadusi/election`), portal dokumentasi, dashboard, edisi editorial |

> **Catatan Kontras Penting:** Pada tema **OSIS Solar**, tombol amber/emas (`#EB960A` / `#F5A623`) **wajib** memakai teks gelap (`#1A1308` / `#161006`, kontras >= 7.8:1 AAA) — jangan pakai teks putih.

## Fitur Website

- **Live Theme & Mode Switcher** (OSIS Solar / Oxide Copper + Mode Terang / Gelap), tersimpan di `localStorage` dan URL (`?theme=...&mode=...`).
- **Palette Explorer:** Klik swatch mana saja untuk copy dalam format `HEX`, `RGB`, `HSL`, atau `OKLCH`, dilengkapi badge kontras WCAG 2.1, tampilan skala tonal `50–950`, serta **Cek Kontras Interaktif**.
- **Perbandingan Tema Berdampingan** secara terisolasi.
- **3 Mockup Interaktif** (dengan toggle **Inspeksi Token**):
  1. Landing Page `oskadusi.web.id`
  2. Poster Acara & Feed Instagram (1:1 & Story 9:16) + Unduh SVG poster
  3. UI Component Kit & Specimen Tipografi (`Plus Jakarta Sans` + `JetBrains Mono`)
- **Bulk Export Token & Palette Card:** Copy/unduh `CSS Variables`, `Tailwind v3`, `Tailwind v4`, `JSON Tokens (W3C)`, `Daftar HEX`, dan **Palette Card (SVG & PNG HD 2x)** untuk Canva/Figma.
- **Panduan `.agents/` & `AGENTS.md`** beserta prompt siap salin untuk AI agent.

## Menjalankan Secara Lokal

Repo ini menggunakan **Bun**, **Svelte 5**, **TypeScript**, dan **Vite** (sejalan dengan `oskadusi/election`).

```bash
bun install
bun run dev
```

Perintah verifikasi:

```bash
bun run check:tokens   # Cek sinkronisasi tokens JSON <-> CSS, WCAG 2.1, dan file .agents
bun run check          # Typecheck Svelte 5 + TypeScript
bun run build          # Build produksi ke folder dist/ (base "./" siap Vercel/GitHub Pages)
```

## Menggunakan Token di Repo Lain

- **Sumber kebenaran tunggal:**
  - `tokens/oskadusi-tokens.json` — token terstruktur lengkap
  - `tokens/themes.css` — CSS custom properties untuk 4 varian (`[data-theme][data-mode]`)
- **`oskadusi/oskadusi` (React + Tailwind v3):** Buka bagian **Export → Tailwind v3** di website untuk menyalin blok `colors.oskadusi` langsung ke `tailwind.config.js`.
- **`oskadusi/election` (Svelte 5 + CSS):** Salin `tokens/themes.css` ke `frontend/src/`, lalu tambahkan atribut `data-theme="oxide-copper" data-mode="light"` pada elemen `<html>`.

## Panduan untuk AI Agent

Repo ini menyertakan:
- `AGENTS.md` — Ringkasan arsitektur, aturan kontras wajib, matriks tema, dan checklist verifikasi.
- `.agents/rules/design-system.md` — Aturan workspace selalu-aktif untuk konsistensi visual.
- `.agents/skills/oskadusi-design/` — Skill lengkap beserta referensi palet, tipografi/layout, dan pola komponen/sosmed.

---

<sub>© OSKADUSI — OSIS SMKN 2 Kota Bekasi · [oskadusi.web.id](https://oskadusi.web.id) · [@osissmkn2bekasi](https://www.instagram.com/osissmkn2bekasi/)</sub>
