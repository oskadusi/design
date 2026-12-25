<script lang="ts">
  import {
    formatColor,
    getContrastRatio,
    getReadableInk,
    getWcagBadge,
    type ColorFormat,
  } from "../lib/color";
  import { designStore } from "../lib/state.svelte";
  import { getModeTokens, getTheme, SCALE_LABELS, SEMANTIC_GROUPS } from "../lib/tokens";
  import Icon from "./Icon.svelte";

  const formats: { id: ColorFormat; label: string }[] = [
    { id: "hex", label: "HEX" },
    { id: "rgb", label: "RGB" },
    { id: "hsl", label: "HSL" },
    { id: "oklch", label: "OKLCH" },
  ];

  let viewTab = $state<"semantic" | "scales">("semantic");
  let lastCopiedKey = $state<string | null>(null);
  let fgKey = $state("on-primary");
  let bgKey = $state("primary");

  let activeTheme = $derived(getTheme(designStore.theme));
  let tokens = $derived(getModeTokens(designStore.theme, designStore.mode));
  let tokenKeys = $derived(Object.keys(tokens));

  let fgHex = $derived(tokens[fgKey]?.hex ?? tokens.text.hex);
  let bgHex = $derived(tokens[bgKey]?.hex ?? tokens.bg.hex);
  let pairRatio = $derived(getContrastRatio(fgHex, bgHex));
  let passAA = $derived(pairRatio >= 4.5);
  let passAAA = $derived(pairRatio >= 7.0);
  let passLarge = $derived(pairRatio >= 3.0);

  function markCopied(key: string, hex: string, label: string) {
    const val = formatColor(hex, designStore.colorFormat);
    designStore.triggerCopy(val, `${label} → ${val}`, hex);
    lastCopiedKey = key;
    setTimeout(() => {
      if (lastCopiedKey === key) lastCopiedKey = null;
    }, 1500);
  }

  function getSwatchBadge(
    key: string,
    hex: string,
    currentTokens: typeof tokens,
    contrastAgainst?: string
  ) {
    const targetKey =
      contrastAgainst ??
      (key === "primary"
        ? "on-primary"
        : key === "secondary"
          ? "on-secondary"
          : key === "accent"
            ? "on-accent"
            : null);

    if (targetKey && currentTokens[targetKey]) {
      const r = getContrastRatio(hex, currentTokens[targetKey].hex);
      return { ratio: r, badge: getWcagBadge(r), ref: targetKey };
    }
    const rBg = getContrastRatio(hex, currentTokens.bg.hex);
    if (
      key.startsWith("text") ||
      key === "success" ||
      key === "warning" ||
      key === "danger" ||
      key === "info"
    ) {
      return { ratio: rBg, badge: getWcagBadge(rBg), ref: "bg" };
    }
    return null;
  }

  let groupedSwatches = $derived(
    SEMANTIC_GROUPS.map((grp) => ({
      ...grp,
      items: Object.entries(tokens)
        .filter(([, def]) => def.group === grp.id)
        .map(([key, def]) => ({
          key,
          def,
          ink: getReadableInk(def.hex),
          wcag: getSwatchBadge(key, def.hex, tokens, def.contrastAgainst),
          formatted: formatColor(def.hex, designStore.colorFormat),
        })),
    }))
  );

  let scaleFamilies = $derived(
    Object.entries(activeTheme.primitives).map(([family, steps]) => ({
      family,
      label: SCALE_LABELS[family] ?? family,
      steps: Object.entries(steps).map(([step, hex]) => ({
        step,
        hex,
        ink: getReadableInk(hex),
        displayVal:
          designStore.colorFormat === "hex" ? hex : formatColor(hex, designStore.colorFormat),
      })),
    }))
  );

  function applyPairPreset(fg: string, bg: string) {
    fgKey = fg;
    bgKey = bg;
  }
</script>

<section id="palet" class="section">
  <div class="container">
    <div class="section-header">
      <div class="section-heading">
        <span class="kicker">PALET WARNA · {activeTheme.name.toUpperCase()}</span>
        <h2 class="section-title">Klik Swatch untuk Copy Instan</h2>
        <p class="section-subtitle">
          Seluruh nilai warna disinkronkan dari <code>tokens/oskadusi-tokens.json</code> dan
          diverifikasi kontras WCAG 2.1 untuk mode terang maupun gelap.
        </p>
      </div>
    </div>

    <div class="explorer-toolbar">
      <div class="segmented" role="tablist" aria-label="Tampilan palet">
        <button
          id="tab-palette-semantic"
          type="button"
          role="tab"
          class={["seg-btn", { active: viewTab === "semantic" }]}
          aria-selected={viewTab === "semantic"}
          onclick={() => (viewTab = "semantic")}
        >
          Token Semantik (24)
        </button>
        <button
          id="tab-palette-scales"
          type="button"
          role="tab"
          class={["seg-btn", { active: viewTab === "scales" }]}
          aria-selected={viewTab === "scales"}
          onclick={() => (viewTab = "scales")}
        >
          Skala Warna 50–950
        </button>
      </div>

      <div class="segmented" role="group" aria-label="Format salin warna">
        {#each formats as fmt (fmt.id)}
          <button
            id="btn-fmt-{fmt.id}"
            type="button"
            class={["seg-btn", { active: designStore.colorFormat === fmt.id }]}
            aria-pressed={designStore.colorFormat === fmt.id}
            onclick={() => designStore.setFormat(fmt.id)}
          >
            {fmt.label}
          </button>
        {/each}
      </div>
    </div>

    {#if viewTab === "semantic"}
      {#each groupedSwatches as grp (grp.id)}
        <div class="token-group">
          <div class="group-head">
            <h3 class="group-title">{grp.titleId}</h3>
            <span class="group-desc">{grp.descId}</span>
          </div>

          <div class="swatch-grid">
            {#each grp.items as item (item.key)}
              <button
                type="button"
                class="swatch-card"
                onclick={() => markCopied(`sem-${item.key}`, item.def.hex, item.def.labelId)}
                aria-label="Salin {item.def.labelId} ({item.formatted})"
              >
                <div class="swatch-preview" style="background-color: {item.def.hex}; color: {item.ink};">
                  {#if item.wcag}
                    <span
                      class="swatch-wcag"
                      style="background-color: color-mix(in srgb, {item.ink} 16%, transparent); color: {item.ink};"
                      title="Kontras terhadap --color-{item.wcag.ref}"
                    >
                      {item.wcag.badge} · {item.wcag.ratio.toFixed(1)}
                    </span>
                  {:else}
                    <span
                      class="swatch-wcag"
                      style="background-color: color-mix(in srgb, {item.ink} 14%, transparent); color: {item.ink};"
                    >
                      Token
                    </span>
                  {/if}

                  <span
                    class={["swatch-copy-hint", { copied: lastCopiedKey === `sem-${item.key}` }]}
                    style="background-color: color-mix(in srgb, {item.ink} 18%, transparent); color: {item.ink};"
                  >
                    <Icon name={lastCopiedKey === `sem-${item.key}` ? "check" : "copy"} size={13} />
                  </span>
                </div>

                <div class="swatch-info">
                  <div class="swatch-name-row">
                    <span class="swatch-label">{item.def.labelId}</span>
                  </div>
                  <span class="swatch-value">{item.formatted}</span>
                  <span class="swatch-var">--color-{item.key}</span>
                  <span class="swatch-role">{item.def.roleId}</span>
                </div>
              </button>
            {/each}
          </div>
        </div>
      {/each}
    {:else}
      <div class="scale-list">
        {#each scaleFamilies as fam (fam.family)}
          <div class="scale-card">
            <div class="scale-head">
              <span class="scale-title">{fam.label}</span>
              <span class="scale-key">{fam.family}</span>
            </div>
            <div class="scale-strip">
              {#each fam.steps as st (st.step)}
                <button
                  type="button"
                  class="scale-step"
                  style="background-color: {st.hex}; color: {st.ink};"
                  title="Salin {fam.family}-{st.step}: {st.displayVal}"
                  onclick={() => markCopied(`${fam.family}-${st.step}`, st.hex, `${fam.family}-${st.step}`)}
                >
                  <span class="step-num">{st.step}</span>
                  <span class="step-code">
                    {lastCopiedKey === `${fam.family}-${st.step}` ? "Tersalin" : st.displayVal}
                  </span>
                </button>
              {/each}
            </div>
          </div>
        {/each}
      </div>
    {/if}

    <!-- Interactive WCAG Contrast Checker -->
    <div class="contrast-panel">
      <div class="contrast-head">
        <div class="contrast-title">
          <Icon name="contrast" size={18} />
          <span>Cek Kontras Interaktif (WCAG 2.1)</span>
        </div>

        <div class="preset-row">
          <button type="button" class="preset-pill" onclick={() => applyPairPreset("on-primary", "primary")}>
            Primary CTA
          </button>
          <button type="button" class="preset-pill" onclick={() => applyPairPreset("text", "bg")}>
            Teks Utama
          </button>
          <button type="button" class="preset-pill" onclick={() => applyPairPreset("primary-text", "primary-soft")}>
            Badge Merek
          </button>
          <button type="button" class="preset-pill" onclick={() => applyPairPreset("on-accent", "accent")}>
            Badge Aksen
          </button>
        </div>
      </div>

      <div class="contrast-grid">
        <div class="contrast-controls">
          <div>
            <label class="field-label" for="contrast-fg">Warna Teks (Foreground)</label>
            <select id="contrast-fg" class="select-input" bind:value={fgKey}>
              {#each tokenKeys as k (k)}
                <option value={k}>{tokens[k].labelId} — --color-{k} ({tokens[k].hex})</option>
              {/each}
            </select>
          </div>

          <div>
            <label class="field-label" for="contrast-bg">Warna Latar (Background)</label>
            <select id="contrast-bg" class="select-input" bind:value={bgKey}>
              {#each tokenKeys as k (k)}
                <option value={k}>{tokens[k].labelId} — --color-{k} ({tokens[k].hex})</option>
              {/each}
            </select>
          </div>

          <div class="contrast-score">
            <div>
              <div class="score-num">{pairRatio.toFixed(2)}:1</div>
              <div class="score-sub">{fgHex} di atas {bgHex}</div>
            </div>
            <div class="score-badges">
              <span class={["badge", { "badge-success": passAAA, "badge-danger": !passAAA }]}>
                AAA {passAAA ? "Lulus" : "Gagal"}
              </span>
              <span class={["badge", { "badge-success": passAA, "badge-danger": !passAA }]}>
                AA {passAA ? "Lulus" : "Gagal"}
              </span>
              <span class={["badge", { "badge-success": passLarge, "badge-danger": !passLarge }]}>
                AA Besar {passLarge ? "Lulus" : "Gagal"}
              </span>
            </div>
          </div>
        </div>

        <div
          class="contrast-preview"
          style="background-color: {bgHex}; color: {fgHex}; border-color: {tokens.border.hex};"
        >
          <span class="mono" style="font-size: 11px; letter-spacing: 0.08em; opacity: 0.88;">
            PRATINJAU KETERBACAAN · {activeTheme.name.toUpperCase()}
          </span>
          <div class="contrast-preview-title">Suara Siswa, Energi Perubahan.</div>
          <p class="contrast-preview-body">
            Contoh keterbacaan paragraf normal (14.5px) untuk memastikan poster, antarmuka web, dan
            dokumen resmi OSKADUSI nyaman dibaca oleh semua siswa.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>
