<script lang="ts">
  import AgentGuideSection from "./components/AgentGuideSection.svelte";
  import HeroSection from "./components/HeroSection.svelte";
  import LogoLibrary from "./components/LogoLibrary.svelte";
  import MockupShowcase from "./components/MockupShowcase.svelte";
  import PaletteExplorer from "./components/PaletteExplorer.svelte";
  import SiteHeader from "./components/SiteHeader.svelte";
  import ThemeCompare from "./components/ThemeCompare.svelte";
  import Toast from "./components/Toast.svelte";
  import TokenExporter from "./components/TokenExporter.svelte";
  import { getOsisLogoUrl, getSchoolLogoUrl, LOGO_CREDITS } from "./lib/logos";
  import { designStore } from "./lib/state.svelte";

  const schoolLogoUrl = getSchoolLogoUrl();
  let osisLogoUrl = $derived(getOsisLogoUrl(designStore.mode));
</script>

<SiteHeader />

<main>
  <HeroSection />
  <PaletteExplorer />
  <ThemeCompare />
  <MockupShowcase />
  <LogoLibrary />
  <TokenExporter />
  <AgentGuideSection />
</main>

<footer class="site-footer">
  <div class="container footer-inner">
    <div class="footer-left">
      <div class="logo-lockup footer-lockup">
        <img src={schoolLogoUrl} alt="Logo SMKN 2 Kota Bekasi" />
        <span class="logo-divider" aria-hidden="true"></span>
        <img src={osisLogoUrl} alt="Logo OSIS SMKN 2 Kota Bekasi" />
      </div>
      <div style="line-height: 1.38;">
        <div style="font-size: 13.5px; font-weight: 700;">OSKADUSI Design System</div>
        <div style="font-size: 12px; color: var(--color-text-subtle);">
          OSIS SMKN 2 Kota Bekasi · Vector tracing oleh {LOGO_CREDITS.tracedBy} ({LOGO_CREDITS.instagram[0]})
        </div>
      </div>
    </div>

    <div class="footer-links">
      <a href="#logo">Unduh Logo</a>
      <a href="https://oskadusi.web.id" target="_blank" rel="noreferrer">oskadusi.web.id</a>
      <a href="https://github.com/oskadusi/design" target="_blank" rel="noreferrer">GitHub Repo</a>
      <a href="https://www.instagram.com/osissmkn2bekasi/" target="_blank" rel="noreferrer">
        @osissmkn2bekasi
      </a>
    </div>
  </div>
  <p class="container footer-credit">
    design with love by
    <a href="https://github.com/whyfren" target="_blank" rel="noreferrer">whyfren</a>
    (@fren.tsx)
  </p>
</footer>

<Toast />
