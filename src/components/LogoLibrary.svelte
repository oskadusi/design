<script lang="ts">
  import {
    assetUrl,
    CATEGORY_LABELS,
    fileNameFromPath,
    LOGO_CATEGORIES,
    LOGO_CREDITS,
    LOGO_RULES,
    LOGOS,
    SURFACE_LABELS,
    type LogoAsset,
    type LogoCategory,
  } from "../lib/logos";
  import { designStore } from "../lib/state.svelte";
  import { downloadLogoBundle, type LogoBundleKind } from "../lib/zip";
  import Icon from "./Icon.svelte";

  type BackdropMode = "auto" | "light" | "dark" | "checker";

  const backdropOptions: { id: BackdropMode; label: string }[] = [
    { id: "auto", label: "Otomatis" },
    { id: "light", label: "Terang" },
    { id: "dark", label: "Gelap" },
    { id: "checker", label: "Transparan" },
  ];

  let selectedCategory = $state<"all" | LogoCategory>("all");
  let searchQuery = $state("");
  let backdropMode = $state<BackdropMode>("auto");
  let downloadingBundle = $state<LogoBundleKind | null>(null);

  let categoryCounts = $derived({
    all: LOGOS.length,
    core: LOGOS.filter((l) => l.category === "core").length,
    jurusan: LOGOS.filter((l) => l.category === "jurusan").length,
    ekskul: LOGOS.filter((l) => l.category === "ekskul").length,
  });

  let svgTotal = $derived(LOGOS.filter((l) => l.svgPath).length);

  let filteredLogos = $derived(
    LOGOS.filter((logo) => {
      if (selectedCategory !== "all" && logo.category !== selectedCategory) return false;
      const q = searchQuery.trim().toLowerCase();
      if (!q) return true;
      return (
        logo.name.toLowerCase().includes(q) ||
        logo.shortName.toLowerCase().includes(q) ||
        logo.id.toLowerCase().includes(q) ||
        logo.whenToUseId.toLowerCase().includes(q) ||
        logo.tags.some((t) => t.toLowerCase().includes(q))
      );
    })
  );

  function getBackdropClass(logo: LogoAsset): string {
    if (backdropMode === "light") return "backdrop-light";
    if (backdropMode === "dark") return "backdrop-dark";
    if (backdropMode === "checker") return "backdrop-checker";
    // Auto mode adapts cleanly to logo polarity recommendation
    if (logo.recommendedSurface === "dark") return "backdrop-dark";
    if (logo.recommendedSurface === "light") return "backdrop-light";
    return designStore.mode === "dark" ? "backdrop-dark" : "backdrop-light";
  }

  function copyLogoPath(logo: LogoAsset) {
    const target = logo.svgPath ?? logo.pngPath;
    designStore.triggerCopy(`public/${target}`, `Path ${logo.shortName} → public/${target}`);
  }

  async function handleBundle(kind: LogoBundleKind) {
    if (downloadingBundle) return;
    downloadingBundle = kind;
    try {
      const { count, filename } = await downloadLogoBundle(kind);
      designStore.triggerCopy(filename, `Berhasil mengunduh ${filename} (${count} file + panduan)`);
    } catch {
      designStore.triggerCopy("Gagal membuat arsip ZIP — coba unduh file satu per satu.");
    } finally {
      downloadingBundle = null;
    }
  }
</script>

<section id="logo" class="section">
  <div class="container">
    <div class="section-header">
      <div class="section-heading">
        <span class="kicker">PUSTAKA LOGO RESMI · SMKN 2 KOTA BEKASI</span>
        <h2 class="section-title">Unduh Logo Resmi (SVG &amp; PNG HD)</h2>
        <p class="section-subtitle">
          Seluruh {LOGOS.length} logo sekolah, OSKADUSI, jurusan, SPW, dan ekstrakurikuler siap
          diunduh langsung dari halaman ini tanpa perlu membuka GitHub. Pilih format
          <strong>SVG</strong> untuk hasil vektor tajam di Figma/Illustrator, atau
          <strong>PNG HD</strong> transparan untuk Canva dan presentasi.
        </p>
      </div>
    </div>

    <div class="logo-bulk-bar" role="group" aria-label="Unduh paket logo ZIP">
      <div class="logo-bulk-info">
        <Icon name="package" size={18} />
        <div>
          <strong>Unduh Sekaligus (.zip)</strong>
          <span>Termasuk file panduan penggunaan singkat &amp; kredit tracing.</span>
        </div>
      </div>

      <div class="logo-bulk-actions">
        <button
          id="btn-zip-svg"
          type="button"
          class="btn btn-outline btn-sm"
          disabled={downloadingBundle !== null}
          onclick={() => handleBundle("svg")}
        >
          <Icon name="download" size={14} />
          {downloadingBundle === "svg" ? "Menyiapkan..." : `Semua SVG (${svgTotal})`}
        </button>
        <button
          id="btn-zip-png"
          type="button"
          class="btn btn-outline btn-sm"
          disabled={downloadingBundle !== null}
          onclick={() => handleBundle("png")}
        >
          <Icon name="download" size={14} />
          {downloadingBundle === "png" ? "Menyiapkan..." : `Semua PNG HD (${LOGOS.length})`}
        </button>
        <button
          id="btn-zip-all"
          type="button"
          class="btn btn-primary btn-sm"
          disabled={downloadingBundle !== null}
          onclick={() => handleBundle("all")}
        >
          <Icon name="download" size={14} />
          {downloadingBundle === "all" ? "Mengemas ZIP..." : "Paket Lengkap (.zip)"}
        </button>
      </div>
    </div>

    <div class="logo-controls">
      <div class="segmented" role="tablist" aria-label="Filter kategori logo">
        {#each LOGO_CATEGORIES as cat (cat.id)}
          <button
            id="tab-logo-{cat.id}"
            type="button"
            role="tab"
            class={["seg-btn", { active: selectedCategory === cat.id }]}
            aria-selected={selectedCategory === cat.id}
            onclick={() => (selectedCategory = cat.id)}
          >
            {cat.labelId} ({categoryCounts[cat.id]})
          </button>
        {/each}
      </div>

      <div class="logo-controls-right">
        <div class="logo-search-wrap">
          <span class="logo-search-icon" aria-hidden="true">
            <Icon name="search" size={15} />
          </span>
          <input
            id="input-logo-search"
            type="search"
            class="text-input logo-search"
            placeholder="Cari: OSIS, RPL, IRMA..."
            bind:value={searchQuery}
            aria-label="Cari logo"
          />
        </div>

        <div class="segmented" role="group" aria-label="Latar pratinjau logo">
          {#each backdropOptions as opt (opt.id)}
            <button
              id="btn-backdrop-{opt.id}"
              type="button"
              class={["seg-btn", { active: backdropMode === opt.id }]}
              aria-pressed={backdropMode === opt.id}
              onclick={() => (backdropMode = opt.id)}
            >
              {opt.label}
            </button>
          {/each}
        </div>
      </div>
    </div>

    {#if filteredLogos.length === 0}
      <div class="logo-empty">
        <p>Tidak ada logo yang cocok dengan pencarian <strong>"{searchQuery}"</strong>.</p>
        <button
          type="button"
          class="btn btn-outline btn-sm"
          onclick={() => {
            searchQuery = "";
            selectedCategory = "all";
          }}
        >
          Tampilkan Semua Logo
        </button>
      </div>
    {:else}
      <div class="logo-grid">
        {#each filteredLogos as logo (logo.id)}
          <article class="logo-card">
            <div class={["logo-stage", getBackdropClass(logo)]}>
              <img
                src={assetUrl(logo.previewPath)}
                alt="Logo {logo.name}"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div class="logo-card-body">
              <div class="logo-card-badges">
                <span class="badge badge-neutral">{CATEGORY_LABELS[logo.category]}</span>
                <span
                  class={[
                    "badge",
                    {
                      "badge-primary": logo.recommendedSurface !== "any",
                      "badge-info": logo.recommendedSurface === "any",
                    },
                  ]}
                >
                  {SURFACE_LABELS[logo.recommendedSurface]}
                </span>
              </div>

              <div class="logo-card-title-row">
                <h3 class="logo-card-title">{logo.name}</h3>
                <span class="mono logo-card-code">{logo.shortName}</span>
              </div>

              <p class="logo-card-desc">{logo.whenToUseId}</p>

              <div class="logo-card-actions">
                {#if logo.svgPath}
                  <a
                    class="btn btn-primary btn-sm"
                    href={assetUrl(logo.svgPath)}
                    download={fileNameFromPath(logo.svgPath)}
                  >
                    <Icon name="download" size={13} />
                    SVG
                  </a>
                {/if}
                <a
                  class={logo.svgPath ? "btn btn-outline btn-sm" : "btn btn-primary btn-sm"}
                  href={assetUrl(logo.pngPath)}
                  download={fileNameFromPath(logo.pngPath)}
                >
                  <Icon name="download" size={13} />
                  PNG
                </a>
                <button
                  type="button"
                  class="btn btn-ghost btn-sm logo-copy-btn"
                  title="Salin path file untuk kode / AI agent"
                  aria-label="Salin path {logo.name}"
                  onclick={() => copyLogoPath(logo)}
                >
                  <Icon name="copy" size={13} />
                  Path
                </button>
              </div>
            </div>
          </article>
        {/each}
      </div>
    {/if}

    <div class="logo-credit-bar">
      <div class="logo-tip">
        <strong>Tips Pemakaian &amp; Urutan Co-Branding:</strong>
        <span>
          {LOGO_RULES.polarity} Untuk kolaborasi, urutkan dari kiri:
          <strong>SMKN 2 → OSIS SMKN 2 → Jurusan/Ekskul</strong>. Impor SVG ke Figma dengan
          drag-and-drop atau pintasan <kbd>Shift</kbd> + <kbd>Ctrl</kbd> + <kbd>K</kbd>.
        </span>
      </div>
      <div class="logo-credit">
        <span class="mono" style="font-size: 11px; color: var(--color-text-subtle);">
          HD TRACING BY
        </span>
        <strong>{LOGO_CREDITS.tracedBy}</strong>
        <span>{LOGO_CREDITS.class} · {LOGO_CREDITS.instagram.join(" / ")}</span>
      </div>
    </div>
  </div>
</section>
