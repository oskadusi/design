<script lang="ts">
  import { getOsisLogoUrl } from "../lib/logos";
  import { designStore } from "../lib/state.svelte";
  import Icon from "./Icon.svelte";

  let osisLogoUrl = $derived(getOsisLogoUrl(designStore.mode));
</script>

<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="#top" aria-label="OSKADUSI Design System">
      <img class="brand-logo" src={osisLogoUrl} alt="Logo OSIS SMKN 2 Kota Bekasi" />
      <span class="brand-text">
        <span class="brand-name">OSKADUSI Design</span>
        <span class="brand-sub">SMKN 2 BEKASI · v1.0</span>
      </span>
    </a>

    <nav class="nav-links" aria-label="Navigasi utama">
      <a class="nav-link" href="#palet">Palet</a>
      <a class="nav-link" href="#bandingkan">Bandingkan</a>
      <a class="nav-link" href="#mockup">Mockup</a>
      <a class="nav-link" href="#logo">Logo</a>
      <a class="nav-link" href="#export">Export</a>
      <a class="nav-link" href="#agent">.agents</a>
    </nav>

    <div class="header-controls">
      <div class="segmented" role="group" aria-label="Pilih tema warna">
        <button
          id="btn-theme-osis"
          type="button"
          class={["seg-btn", { active: designStore.theme === "osis-solar" }]}
          aria-pressed={designStore.theme === "osis-solar"}
          onclick={() => designStore.setTheme("osis-solar")}
        >
          <span class="theme-dot" style="background-color: #EB960A;"></span>
          OSIS Solar
        </button>
        <button
          id="btn-theme-oxide"
          type="button"
          class={["seg-btn", { active: designStore.theme === "oxide-copper" }]}
          aria-pressed={designStore.theme === "oxide-copper"}
          onclick={() => designStore.setTheme("oxide-copper")}
        >
          <span class="theme-dot" style="background-color: #1E6F63;"></span>
          Oxide Copper
        </button>
      </div>

      <button
        id="btn-mode-toggle"
        type="button"
        class="icon-btn"
        aria-label={designStore.mode === "light" ? "Aktifkan mode gelap" : "Aktifkan mode terang"}
        title={designStore.mode === "light" ? "Ganti ke Mode Gelap" : "Ganti ke Mode Terang"}
        onclick={() => designStore.toggleMode()}
      >
        <Icon name={designStore.mode === "light" ? "moon" : "sun"} size={17} />
      </button>
    </div>
  </div>
</header>
