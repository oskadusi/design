<script lang="ts">
  import {
    downloadSvg,
    downloadSvgAsPng,
    downloadTextFile,
    generatePaletteCardSvg,
    getExportContent,
    type ExportFormat,
    type ExportScope,
  } from "../lib/exporters";
  import { designStore } from "../lib/state.svelte";
  import { getTheme } from "../lib/tokens";
  import Icon from "./Icon.svelte";

  const exportTabs: { id: ExportFormat; label: string }[] = [
    { id: "css", label: "CSS Variables" },
    { id: "tailwind-v3", label: "Tailwind v3" },
    { id: "tailwind-v4", label: "Tailwind v4" },
    { id: "json", label: "JSON Tokens" },
    { id: "hex-list", label: "Daftar HEX" },
  ];

  let format = $state<ExportFormat>("css");
  let scope = $state<ExportScope>("active");
  let isExportingPng = $state(false);

  let activeTheme = $derived(getTheme(designStore.theme));
  let supportsAllScope = $derived(format === "css" || format === "json");
  let effectiveScope = $derived<ExportScope>(supportsAllScope ? scope : "active");
  let exported = $derived(getExportContent(format, effectiveScope, designStore.theme, designStore.mode));
  let paletteCardSvg = $derived(generatePaletteCardSvg(designStore.theme));

  function copyCode() {
    designStore.triggerCopy(exported.content, `${exported.filename}`);
  }

  function downloadCode() {
    downloadTextFile(exported.filename, exported.content, exported.mime);
    designStore.triggerCopy(exported.filename, `Mengunduh ${exported.filename}`);
  }

  function handleDownloadSvgCard() {
    const filename = `oskadusi-${designStore.theme}-palette-card.svg`;
    downloadSvg(filename, paletteCardSvg);
    designStore.triggerCopy(filename, `Mengunduh ${filename}`);
  }

  async function handleDownloadPngCard() {
    isExportingPng = true;
    const filename = `oskadusi-${designStore.theme}-palette-card-2x.png`;
    const ok = await downloadSvgAsPng(filename, paletteCardSvg, 2, 1200, 800);
    isExportingPng = false;
    designStore.triggerCopy(
      filename,
      ok ? `Mengunduh ${filename} (2400×1600)` : "Gagal membuat PNG — coba unduh SVG"
    );
  }
</script>

<section id="export" class="section">
  <div class="container">
    <div class="section-header">
      <div class="section-heading">
        <span class="kicker">EXPORT TOKEN &amp; ASET DESAINER</span>
        <h2 class="section-title">Siap Pakai untuk Kode, Figma &amp; Canva</h2>
        <p class="section-subtitle">
          Salin langsung variabel CSS, konfigurasi Tailwind v3 (<code>oskadusi/oskadusi</code>), Tailwind v4,
          token W3C JSON, daftar HEX, atau unduh Palette Card vektor/PNG resolusi tinggi.
        </p>
      </div>
    </div>

    <div class="export-grid">
      <div class="export-panel">
        <div class="export-head">
          <div class="segmented" role="tablist" aria-label="Format export kode">
            {#each exportTabs as tab (tab.id)}
              <button
                id="tab-export-{tab.id}"
                type="button"
                role="tab"
                class={["seg-btn", { active: format === tab.id }]}
                aria-selected={format === tab.id}
                onclick={() => (format = tab.id)}
              >
                {tab.label}
              </button>
            {/each}
          </div>

          {#if supportsAllScope}
            <div class="segmented" role="group" aria-label="Cakupan export">
              <button
                type="button"
                class={["seg-btn", { active: scope === "active" }]}
                onclick={() => (scope = "active")}
              >
                Tema Aktif
              </button>
              <button
                type="button"
                class={["seg-btn", { active: scope === "all" }]}
                onclick={() => (scope = "all")}
              >
                Semua 4 Varian
              </button>
            </div>
          {/if}
        </div>

        <pre class="code-block"><code>{exported.content}</code></pre>

        <div class="export-foot">
          <span class="export-filename">{exported.filename}</span>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <button id="btn-export-download" type="button" class="btn btn-outline btn-sm" onclick={downloadCode}>
              <Icon name="download" size={14} />
              Unduh File
            </button>
            <button id="btn-export-copy" type="button" class="btn btn-primary btn-sm" onclick={copyCode}>
              <Icon name="copy" size={14} />
              Salin Kode
            </button>
          </div>
        </div>
      </div>

      <aside class="card-preview-box" aria-label="Palette Card untuk Desainer">
        <div style="display: flex; align-items: flex-start; justify-content: space-between; gap: 10px;">
          <div>
            <h3 style="font-size: 16.5px; font-weight: 700; letter-spacing: -0.015em;">
              Palette Card — {activeTheme.name}
            </h3>
            <p style="font-size: 13px; color: var(--color-text-muted); margin-top: 3px;">
              Mencakup mode Terang, mode Gelap, skala primer 50–950, dan catatan tipografi.
            </p>
          </div>
          <span class="badge badge-primary">1200×800</span>
        </div>

        <div class="card-preview-svg">
          {@html paletteCardSvg}
        </div>

        <div style="display: flex; flex-wrap: wrap; gap: 8px;">
          <button
            id="btn-download-card-svg"
            type="button"
            class="btn btn-outline btn-sm"
            style="flex: 1 1 140px;"
            onclick={handleDownloadSvgCard}
          >
            <Icon name="download" size={14} />
            Unduh SVG (Vektor)
          </button>
          <button
            id="btn-download-card-png"
            type="button"
            class="btn btn-primary btn-sm"
            style="flex: 1 1 140px;"
            disabled={isExportingPng}
            onclick={handleDownloadPngCard}
          >
            <Icon name="download" size={14} />
            {isExportingPng ? "Membuat PNG..." : "Unduh PNG (HD 2x)"}
          </button>
        </div>
      </aside>
    </div>
  </div>
</section>
