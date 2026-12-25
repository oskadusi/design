<script lang="ts">
  import { designStore } from "../lib/state.svelte";
  import { THEME_IDS, THEMES } from "../lib/tokens";
  import Icon from "./Icon.svelte";

  let comparisonItems = $derived(
    THEME_IDS.map((id) => ({
      id,
      theme: THEMES[id],
      t: THEMES[id].modes[designStore.mode],
      isActive: designStore.theme === id,
    }))
  );
</script>

<section id="bandingkan" class="section">
  <div class="container">
    <div class="section-header">
      <div class="section-heading">
        <span class="kicker">PERBANDINGAN TEMA · MODE {designStore.mode === "light" ? "TERANG" : "GELAP"}</span>
        <h2 class="section-title">Kapan Memakai OSIS Solar vs Oxide Copper?</h2>
        <p class="section-subtitle">
          Kedua kartu di bawah dirender terisolasi dengan variabel CSS resminya masing-masing agar
          karakter warna dan kontrasnya bisa dibandingkan langsung secara berdampingan.
        </p>
      </div>
    </div>

    <div class="compare-grid">
      {#each comparisonItems as item (item.id)}
        <article
          class={["compare-card", { "is-active": item.isActive }]}
          data-theme={item.id}
          data-mode={designStore.mode}
        >
          <div class="compare-top">
            <div>
              <h3 class="compare-name">{item.theme.name}</h3>
              <p class="compare-sub">{item.theme.subtitleId} · {item.theme.roleId}</p>
            </div>
            {#if item.isActive}
              <span class="badge badge-primary">Tema Aktif</span>
            {:else}
              <span class="badge badge-neutral">Alternatif</span>
            {/if}
          </div>

          <div class="compare-strip" aria-label="6 warna khas {item.theme.name}">
            <div style="background-color: {item.t.bg.hex};" title="bg {item.t.bg.hex}"></div>
            <div style="background-color: {item.t.text.hex};" title="text {item.t.text.hex}"></div>
            <div style="background-color: {item.t.primary.hex};" title="primary {item.t.primary.hex}"></div>
            <div style="background-color: {item.t.secondary.hex};" title="secondary {item.t.secondary.hex}"></div>
            <div style="background-color: {item.t.accent.hex};" title="accent {item.t.accent.hex}"></div>
            <div style="background-color: {item.t['primary-soft'].hex};" title="primary-soft {item.t['primary-soft'].hex}"></div>
          </div>

          <p class="compare-heritage">{item.theme.heritageId}</p>

          <ul class="compare-list">
            {#each item.theme.useCasesId as useCase (useCase)}
              <li>{useCase}</li>
            {/each}
          </ul>

          <div class="compare-mini-ui">
            <div class="mini-ui-row">
              <span class="btn btn-primary btn-sm" role="presentation">Aksi Utama</span>
              <span class="btn btn-secondary btn-sm" role="presentation">Sekunder</span>
              <span class="badge badge-accent">Highlight</span>
            </div>
            <p style="font-size: 12.5px; color: var(--color-text-muted);">
              Contoh kartu di atas <code>--color-surface</code> ({item.t.surface.hex}) dengan tautan
              <span style="color: var(--color-primary-text); font-weight: 700;">OSKADUSI Hub</span>.
            </p>
          </div>

          <div class="compare-footer">
            <span class="mono" style="font-size: 11px; color: var(--color-text-subtle);">
              {item.t.primary.hex} · {item.t.secondary.hex} · {item.t.accent.hex}
            </span>
            <button
              type="button"
              class={item.isActive ? "btn btn-outline btn-sm" : "btn btn-primary btn-sm"}
              disabled={item.isActive}
              onclick={() => designStore.setTheme(item.id)}
            >
              {#if item.isActive}
                <Icon name="check" size={14} />
                Sedang Dipakai
              {:else}
                Gunakan Tema Ini
                <Icon name="arrow-right" size={14} />
              {/if}
            </button>
          </div>
        </article>
      {/each}
    </div>
  </div>
</section>
