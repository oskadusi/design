<script lang="ts">
  import AgentGuideSection from "./components/AgentGuideSection.svelte";
  import HeroSection from "./components/HeroSection.svelte";
  import MockupShowcase from "./components/MockupShowcase.svelte";
  import PaletteExplorer from "./components/PaletteExplorer.svelte";
  import SiteHeader from "./components/SiteHeader.svelte";
  import ThemeCompare from "./components/ThemeCompare.svelte";
  import Toast from "./components/Toast.svelte";
  import TokenExporter from "./components/TokenExporter.svelte";

  const logoUrl = `${import.meta.env.BASE_URL}LOGO_OSIS.webp`;
</script>

<SiteHeader />

<main>
  <HeroSection />
  <PaletteExplorer />
  <ThemeCompare />
  <MockupShowcase />
  <TokenExporter />
  <AgentGuideSection />
</main>

<footer class="site-footer">
  <div class="container footer-inner">
    <div class="footer-left">
      <img src={logoUrl} alt="Logo OSIS SMKN 2 Kota Bekasi" />
      <div style="line-height: 1.35;">
        <div style="font-size: 13.5px; font-weight: 700;">OSKADUSI Design System</div>
        <div style="font-size: 12px; color: var(--color-text-subtle);">
          OSIS SMKN 2 Kota Bekasi · Leading with purpose, serving with passion.
        </div>
      </div>
    </div>

    <div class="footer-links">
      <a href="https://oskadusi.web.id" target="_blank" rel="noreferrer">oskadusi.web.id</a>
      <a href="https://github.com/oskadusi/design" target="_blank" rel="noreferrer">GitHub Repo</a>
      <a href="https://www.instagram.com/osissmkn2bekasi/" target="_blank" rel="noreferrer">
        @osissmkn2bekasi
      </a>
    </div>
  </div>
</footer>

<Toast />
