# OSKADUSI Design System (`oskadusi/design`)

Pusat acuan desain resmi, explorer palet warna interaktif, **pustaka 15 logo resmi SMKN 2 Kota Bekasi (SVG & PNG HD)**, mockup langsung, dan pedoman AI agent untuk **OSKADUSI (OSIS SMKN 2 Kota Bekasi)**.

Website ini dibuat agar **desainer grafis** (Canva/Figma/Instagram), **pengembang web** (`oskadusi/oskadusi`, `oskadusi/election`), **siswa/pengurus tanpa akun GitHub**, dan **AI agent** menggunakan satu sumber kebenaran warna, tipografi, dan logo yang sama.

## Dua Tema Resmi (4 Varian)

| Tema | Karakter & Asal Warna | Mode Tersedia | Cocok Untuk |
| :--- | :--- | :---: | :--- |
| **OSIS Solar** (`osis-solar`) | Kuning-oren & emas hangat dari lambang OSIS (`#B4840C` / `#C09000` / `#F0C00C`) dengan aksen merah terracotta (`#B43C30`) | Terang & Gelap | Website utama (`oskadusi.web.id`), poster Classmeet/MPLS/Open Recruitment, feed IG inti |
| **Oxide Copper** (`oxide-copper`) | Hijau-toska patina teroksidasi (`verdigris`) sebagai primary dan tembaga hangat sebagai secondary/accent | Terang & Gelap | Aplikasi e-voting (`oskadusi/election`), portal dokumentasi, dashboard, edisi editorial |

> **Catatan Kontras Penting:** Pada tema **OSIS Solar**, tombol amber/emas (`#EB960A` / `#F5A623`) **wajib** memakai teks gelap (`#1A1308` / `#161006`, kontras >= 7.8:1 AAA) — jangan pakai teks putih.

## Pustaka 15 Logo Resmi (SVG & PNG HD)

Seluruh logo dari paket resmi **FULL LOGO SMKN 2** sudah terintegrasi di `public/logos/` dengan manifest `tokens/logos.json`:
- **Sekolah & OSIS (4):** SMKN 2 Kota Bekasi, OSIS SMKN 2 (Perisai Hitam — untuk latar terang), OSIS SMKN 2 (Tanpa Latar — untuk latar gelap), dan OSIS Nasional.
- **Jurusan & Program (7):** RPL, TKJ, AKL, TBSM, TEI, TET, dan SPW V2.
- **Ekstrakurikuler (4):** IRMA, Japanese Club (JC), KOPPLING, dan PIK-R.

Buka bagian **Unduh Logo Resmi (`#logo`)** di website untuk:
- Filter kategori, pencarian instan, dan uji latar pratinjau (**Otomatis / Terang / Gelap / Transparan**).
- Unduh satuan **SVG vektor** (14 file, tajam tanpa pecah di Figma/Illustrator) atau **PNG HD transparan** (15 file, siap Canva/presentasi).
- Unduh sekaligus sebagai arsip **`.zip`** (`Semua SVG`, `Semua PNG HD`, atau `Paket Lengkap`) beserta catatan cara pakai.
- Salin path file (`public/logos/...`) sekali klik untuk kebutuhan kode & AI agent.

> **Kredit Vector Tracing:** HD tracing oleh **Raden Makdum S.** (`XI RPL Industri - 19`, Instagram `@radnms_` / `@yeartica_`, 11 Juni 2024).

## Fitur Website

- **Live Theme & Mode Switcher** (`OSIS Solar` / `Oxide Copper` + Mode Terang / Gelap), tersimpan di `localStorage` dan URL (`?theme=...&mode=...`).
- **Palette Explorer:** Klik swatch mana saja untuk copy dalam format `HEX`, `RGB`, `HSL`, atau `OKLCH`, dilengkapi badge kontras WCAG 2.1, tampilan skala tonal `50–950`, serta **Cek Kontras Interaktif**.
- **Perbandingan Tema Berdampingan** secara terisolasi.
- **3 Mockup Interaktif** (dengan toggle **Inspeksi Token** & lockup logo resmi):
  1. Landing Page `oskadusi.web.id`
  2. Poster Acara & Feed Instagram (1:1 & Story 9:16, preset *MPLS* menampilkan 6 logo jurusan) + Unduh SVG poster
  3. UI Component Kit & Specimen Tipografi (`Plus Jakarta Sans` + `JetBrains Mono`)
- **Bulk Export Token & Palette Card:** Copy/unduh `CSS Variables`, `Tailwind v3`, `Tailwind v4`, `JSON Tokens (W3C)`, `Daftar HEX`, dan **Palette Card (SVG & PNG HD 2x)** untuk Canva/Figma.
- **Panduan `.agents/` & `AGENTS.md`** beserta prompt siap salin untuk AI agent.

## Menjalankan & Deploy

Repo ini menggunakan **Bun**, **Svelte 5**, **TypeScript**, dan **Vite**.

```bash
bun install
bun run dev
```

Pengaturan Cloudflare Pages / Vercel:
- **Build command:** `bun run build`
- **Output directory:** `dist`

Perintah verifikasi:

```bash
bun run check:tokens   # Cek paritas JSON <-> CSS, tokens/logos.json (< 5 MB), WCAG 2.1, dan .agents/
bun run check          # Typecheck Svelte 5 + TypeScript (0 error, 0 warning)
bun run build          # Build produksi ke folder dist/ (base "./")
```

## Panduan untuk AI Agent

- `AGENTS.md` — Ringkasan arsitektur, matriks tema & logo, aturan kontras wajib, dan checklist verifikasi.
- `.agents/rules/design-system.md` — Aturan workspace selalu-aktif untuk konsistensi warna dan logo.
- `.agents/skills/oskadusi-design/` — Skill lengkap beserta referensi palet, tipografi/layout, komponen/sosmed, dan katalog 15 logo (`references/logos.md`).

---

<sub>© OSKADUSI — OSIS SMKN 2 Kota Bekasi · [oskadusi.web.id](https://oskadusi.web.id) · [@osissmkn2bekasi](https://www.instagram.com/osissmkn2bekasi/)</sub>
