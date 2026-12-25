<script lang="ts">
  import { formatColor, getReadableInk } from "../lib/color";
  import { downloadSvg, generateHexList, generatePaletteCardSvg } from "../lib/exporters";
  import { getOsisLogoUrl, getSchoolLogoUrl } from "../lib/logos";
  import { designStore } from "../lib/state.svelte";
  import { getModeTokens, getTheme } from "../lib/tokens";
  import Icon from "./Icon.svelte";

  const schoolLogoUrl = getSchoolLogoUrl();
  let osisLogoUrl = $derived(getOsisLogoUrl(designStore.mode));

  let activeTheme = $derived(getTheme(designStore.theme));
  let tokens = $derived(getModeTokens(designStore.theme, designStore.mode));

  let ratioBars = $derived([
    { key: "bg", pct: "60%", label: "Kanvas", cls: "ratio-60", hex: tokens.bg.hex },
    { key: "primary", pct: "30%", label: "Primary", cls: "ratio-30", hex: tokens.primary.hex },
    { key: "accent", pct: "10%", label: "Accent", cls: "ratio-10", hex: tokens.accent.hex },
  ]);

  let keyChips = $derived([
    { key: "primary", label: "Primary", hex: tokens.primary.hex },
    { key: "secondary", label: "Secondary", hex: tokens.secondary.hex },
    { key: "accent", label: "Accent", hex: tokens.accent.hex },
    { key: "surface", label: "Surface", hex: tokens.surface.hex },
  ]);

  function copyColor(hex: string, label: string) {
    const val = formatColor(hex, designStore.colorFormat);
    designStore.triggerCopy(val, `${label} (${val})`, hex);
  }

  function copyAllHex() {
    const list = generateHexList(designStore.theme, designStore.mode);
    designStore.triggerCopy(list, `Daftar HEX ${activeTheme.name}`);
  }

  function quickDownloadCard() {
    const svg = generatePaletteCardSvg(designStore.theme);
    downloadSvg(`oskadusi-${designStore.theme}-palette-card.svg`, svg);
    designStore.triggerCopy(
      `oskadusi-${designStore.theme}-palette-card.svg`,
      `Mengunduh Palette Card ${activeTheme.name}`
    );
  }
</script>

<section id="top" class="hero">
  <div class="container hero-grid">
    <div>
      <span class="kicker">SISTEM DESAIN RESMI · OSIS SMKN 2 KOTA BEKASI</span>
      <h1 class="hero-title">Acuan Warna &amp; Identitas Visual OSKADUSI.</h1>
      <p class="hero-desc">
        Satu sumber kebenaran untuk tim desain grafis, pengembang web, dan AI agent di seluruh
        ekosistem OSKADUSI. Pilih tema <strong>OSIS Solar</strong> atau
        <strong>Oxide Copper</strong>, salin kode warna instan, uji mockup langsung, dan unduh
        15 logo resmi SVG/PNG beserta Palette Card siap pakai.
      </p>

      <div class="hero-actions">
        <a class="btn btn-primary" href="#palet">
          <Icon name="palette" size={16} />
          Jelajahi Palet
        </a>
        <a class="btn btn-outline" href="#logo">
          <Icon name="download" size={16} />
          Unduh Logo (15)
        </a>
        <button id="btn-hero-download-card" type="button" class="btn btn-ghost" onclick={quickDownloadCard}>
          <Icon name="code" size={16} />
          Palette Card
        </button>
      </div>

      <div class="hero-meta">
        <div class="meta-item">
          <span class="meta-val">2 Tema · 4 Varian</span>
          <span class="meta-lbl">Light &amp; Dark terverifikasi WCAG</span>
        </div>
        <div class="meta-item">
          <span class="meta-val">15 Logo Resmi</span>
          <span class="meta-lbl">SVG vektor &amp; PNG HD siap unduh</span>
        </div>
        <div class="meta-item">
          <span class="meta-val">.agents/ &amp; AGENTS.md</span>
          <span class="meta-lbl">Siap dibaca lintas AI agent</span>
        </div>
      </div>
    </div>

    <aside class="specimen-card" aria-label="Kartu pratinjau tema aktif">
      <div class="ratio-strip" role="group" aria-label="Proporsi warna 60-30-10">
        {#each ratioBars as bar (bar.key)}
          <button
            type="button"
            class="ratio-seg {bar.cls}"
            style="background-color: {bar.hex}; color: {getReadableInk(bar.hex)};"
            title="Klik untuk menyalin {bar.label} ({formatColor(bar.hex, designStore.colorFormat)})"
            onclick={() => copyColor(bar.hex, bar.label)}
          >
            <span class="ratio-pct">{bar.pct} · {bar.label}</span>
            <span class="ratio-hex">{formatColor(bar.hex, "hex")}</span>
          </button>
        {/each}
      </div>

      <div class="specimen-body">
        <div class="specimen-top">
          <div class="specimen-crest">
            <div class="logo-lockup" aria-label="SMKN 2 Kota Bekasi dan OSIS SMKN 2">
              <img src={schoolLogoUrl} alt="Logo SMKN 2 Kota Bekasi" />
              <span class="logo-divider" aria-hidden="true"></span>
              <img src={osisLogoUrl} alt="Logo OSIS SMKN 2 Kota Bekasi" />
            </div>
            <div>
              <div class="specimen-name">{activeTheme.name}</div>
              <div class="specimen-role">
                {activeTheme.subtitleId} · {designStore.mode === "light" ? "Mode Terang" : "Mode Gelap"}
              </div>
            </div>
          </div>
          <span class="badge badge-primary">Aktif</span>
        </div>

        <p class="specimen-heritage">{activeTheme.heritageId}</p>

        <div class="specimen-chips">
          {#each keyChips as chip (chip.key)}
            <button
              type="button"
              class="chip-copy"
              onclick={() => copyColor(chip.hex, chip.label)}
              title="Salin {chip.label}"
            >
              <span class="chip-left">
                <span class="chip-dot" style="background-color: {chip.hex};"></span>
                <span class="chip-label">{chip.label}</span>
              </span>
              <span class="chip-val">{formatColor(chip.hex, designStore.colorFormat)}</span>
            </button>
          {/each}
        </div>

        <div class="specimen-footer">
          <span style="font-size: 12px; color: var(--color-text-subtle);">
            Klik warna mana saja untuk menyalin
          </span>
          <button id="btn-copy-all-hex" type="button" class="btn btn-outline btn-sm" onclick={copyAllHex}>
            <Icon name="copy" size={14} />
            Salin Semua HEX
          </button>
        </div>
      </div>
    </aside>
  </div>
</section>
