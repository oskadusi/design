<script lang="ts">
  import {
    downloadSvg,
    generatePosterSvg,
    POSTER_PRESETS,
    type PosterPresetId,
  } from "../lib/exporters";
  import { assetUrl, getOsisLogoUrl, getSchoolLogoUrl } from "../lib/logos";
  import { designStore } from "../lib/state.svelte";
  import { getTheme } from "../lib/tokens";
  import Icon from "./Icon.svelte";

  const schoolLogoUrl = getSchoolLogoUrl();
  let osisLogoUrl = $derived(getOsisLogoUrl(designStore.mode));

  const jurusanStrip = [
    { short: "RPL", path: "logos/svg/logo-rpl.svg" },
    { short: "TKJ", path: "logos/svg/logo-tkj.svg" },
    { short: "AKL", path: "logos/svg/logo-akl.svg" },
    { short: "TBSM", path: "logos/svg/logo-tbsm.svg" },
    { short: "TEI", path: "logos/svg/logo-tei.svg" },
    { short: "TET", path: "logos/svg/logo-tet.svg" },
  ];

  let activeTab = $state<"landing" | "poster" | "uikit">("landing");
  let inspectTokens = $state(false);
  let posterPresetId = $state<PosterPresetId>("classmeet");

  // Interactive form controls state inside UI Kit tab
  let sampleName = $state("Raka Pratama");
  let sampleDivision = $state("media");
  let sampleAgree = $state(true);
  let sampleNotify = $state(true);

  let activeTheme = $derived(getTheme(designStore.theme));
  let activePreset = $derived(
    POSTER_PRESETS.find((p) => p.id === posterPresetId) ?? POSTER_PRESETS[0]
  );

  const programs = [
    {
      title: "Classmeet 2026",
      tag: "Olahraga & Seni",
      badgeClass: "badge-primary",
      desc: "Ajang kompetisi futsal, basket 3×3, e-sports, dan bazar kreativitas antarkelas tiap akhir semester.",
      date: "Des 2026",
      div: "Divisi Acara",
    },
    {
      title: "MPLS Generasi Baru",
      tag: "Orientasi",
      badgeClass: "badge-accent",
      desc: "Pengenalan lingkungan sekolah, budaya disiplin, jurusan unggulan, serta tur ekstrakurikuler.",
      date: "Jul 2026",
      div: "Pengurus Inti",
    },
    {
      title: "Ruang Aspirasi",
      tag: "Advokasi",
      badgeClass: "badge-info",
      desc: "Kanal terbuka bagi siswa SMKN 2 Kota Bekasi untuk menyampaikan saran fasilitas dan kegiatan.",
      date: "Aktif Sepanjang Tahun",
      div: "Divisi Aspirasi",
    },
  ];

  const typeSpecimens = [
    {
      label: "Display · 44px / 800",
      spec: "Plus Jakarta Sans · LH 1.06 · -0.03em",
      style: "font-size: clamp(30px, 3.6vw, 44px); font-weight: 800; line-height: 1.06; letter-spacing: -0.03em;",
      sample: "Memimpin dengan Karya",
    },
    {
      label: "H1 · 32px / 800",
      spec: "Plus Jakarta Sans · LH 1.12 · -0.025em",
      style: "font-size: 32px; font-weight: 800; line-height: 1.12; letter-spacing: -0.025em;",
      sample: "Program Kerja OSKADUSI",
    },
    {
      label: "H2 · 24px / 700",
      spec: "Plus Jakarta Sans · LH 1.22 · -0.02em",
      style: "font-size: 24px; font-weight: 700; line-height: 1.22; letter-spacing: -0.02em;",
      sample: "Keterlibatan Siswa SMKN 2 Bekasi",
    },
    {
      label: "H3 · 18px / 700",
      spec: "Plus Jakarta Sans · LH 1.32 · -0.015em",
      style: "font-size: 18px; font-weight: 700; line-height: 1.32; letter-spacing: -0.015em;",
      sample: "Pendaftaran Divisi Media & Komunikasi",
    },
    {
      label: "Body · 15px / 400",
      spec: "Plus Jakarta Sans · LH 1.62 · 0em",
      style: "font-size: 15px; font-weight: 400; line-height: 1.62;",
      sample: "Setiap kegiatan OSIS dirancang terbuka, transparan, dan nyaman dibaca di layar maupun cetak.",
    },
    {
      label: "Caption · 12.5px / 600",
      spec: "Plus Jakarta Sans · LH 1.45 · +0.01em",
      style: "font-size: 12.5px; font-weight: 600; line-height: 1.45; letter-spacing: 0.01em; color: var(--color-text-muted);",
      sample: "Diperbarui 25 Desember 2026 · Sekretariat OSKADUSI",
    },
    {
      label: "Mono Token · 12.5px / 500",
      spec: "JetBrains Mono · LH 1.5 · 0em",
      style: "font-family: var(--font-mono); font-size: 12.5px; font-weight: 500; color: var(--color-primary-text);",
      sample: "--color-primary: var(--color-primary); /* AAA checked */",
    },
  ];

  function handleDownloadPosterSvg() {
    const svg = generatePosterSvg(designStore.theme, designStore.mode, posterPresetId);
    const filename = `oskadusi-poster-${posterPresetId}-${designStore.theme}-${designStore.mode}.svg`;
    downloadSvg(filename, svg);
    designStore.triggerCopy(filename, `Mengunduh Poster SVG (${activePreset.tabLabel})`);
  }
</script>

<section id="mockup" class="section">
  <div class="container">
    <div class="section-header">
      <div class="section-heading">
        <span class="kicker">MOCKUP INTERAKTIF · {activeTheme.name.toUpperCase()}</span>
        <h2 class="section-title">Lihat Palet di Produk &amp; Konten Nyata</h2>
        <p class="section-subtitle">
          Ganti tema atau mode Terang/Gelap di bagian atas — ketiga mockup ini otomatis berubah
          mengikuti token aktif. Aktifkan <strong>Inspeksi Token</strong> untuk melihat variabel
          yang dipakai tiap elemen.
        </p>
      </div>
    </div>

    <div class="mockup-toolbar">
      <div class="segmented" role="tablist" aria-label="Pilih jenis mockup">
        <button
          id="tab-mockup-landing"
          type="button"
          role="tab"
          class={["seg-btn", { active: activeTab === "landing" }]}
          aria-selected={activeTab === "landing"}
          onclick={() => (activeTab = "landing")}
        >
          Landing Page OSKADUSI
        </button>
        <button
          id="tab-mockup-poster"
          type="button"
          role="tab"
          class={["seg-btn", { active: activeTab === "poster" }]}
          aria-selected={activeTab === "poster"}
          onclick={() => (activeTab = "poster")}
        >
          Poster &amp; Feed IG
        </button>
        <button
          id="tab-mockup-uikit"
          type="button"
          role="tab"
          class={["seg-btn", { active: activeTab === "uikit" }]}
          aria-selected={activeTab === "uikit"}
          onclick={() => (activeTab = "uikit")}
        >
          UI Kit &amp; Tipografi
        </button>
      </div>

      <button
        id="btn-inspect-tokens"
        type="button"
        class={["inspect-toggle", { active: inspectTokens }]}
        aria-pressed={inspectTokens}
        onclick={() => (inspectTokens = !inspectTokens)}
      >
        <Icon name="eye" size={15} />
        Inspeksi Token: {inspectTokens ? "Aktif" : "Mati"}
      </button>
    </div>

    {#if activeTab === "landing"}
      <div class="browser-frame" aria-label="Mockup Landing Page oskadusi.web.id">
        <div class="browser-bar">
          <div class="browser-dots" aria-hidden="true">
            <span></span><span></span><span></span>
          </div>
          <div class="browser-url">https://oskadusi.web.id</div>
        </div>

        <div class="mock-nav">
          <div class="mock-nav-brand">
            <div class="logo-lockup lockup-sm">
              <img src={schoolLogoUrl} alt="Logo SMKN 2 Kota Bekasi" />
              <span class="logo-divider" aria-hidden="true"></span>
              <img src={osisLogoUrl} alt="Logo OSIS SMKN 2 Kota Bekasi" />
            </div>
            <span>OSKADUSI</span>
            {#if inspectTokens}
              <span class="token-pin">--color-surface</span>
            {/if}
          </div>
          <div class="mock-nav-links">
            <span>Beranda</span>
            <span>Program Kerja</span>
            <span>Aspirasi</span>
            <span>Berita</span>
          </div>
          <span class="btn btn-primary btn-sm" role="presentation">
            Gabung
            {#if inspectTokens}
              <span class="token-pin">--color-primary</span>
            {/if}
          </span>
        </div>

        <div class="mock-hero">
          <div class="mock-hero-inner">
            <span class="kicker" style="margin-bottom: 10px;">
              OSIS SMKN 2 KOTA BEKASI · 2026/2027
              {#if inspectTokens}
                <span class="token-pin">--color-primary-text</span>
              {/if}
            </span>
            <h3>
              Bergerak Bersama, Memimpin Masa Depan.
              {#if inspectTokens}
                <span class="token-pin">--color-text</span>
              {/if}
            </h3>
            <p>
              Wadah resmi kolaborasi, kreativitas, dan advokasi aspirasi siswa SMKN 2 Kota Bekasi
              melalui program kerja berdampak dan platform digital terbuka.
              {#if inspectTokens}
                <span class="token-pin">--color-text-muted</span>
              {/if}
            </p>
            <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 22px;">
              <span class="btn btn-primary btn-sm" role="presentation">Lihat Program Kerja</span>
              <span class="btn btn-outline btn-sm" role="presentation">Kirim Aspirasi</span>
            </div>
          </div>
        </div>

        <div class="mock-stats">
          <div class="mock-stat">
            <div class="mock-stat-num">1.200+</div>
            <div class="mock-stat-lbl">Siswa Terjangkau</div>
          </div>
          <div class="mock-stat">
            <div class="mock-stat-num">18</div>
            <div class="mock-stat-lbl">Program Kerja Aktif</div>
          </div>
          <div class="mock-stat">
            <div class="mock-stat-num">
              6
              {#if inspectTokens}
                <span class="token-pin">--color-surface-subtle</span>
              {/if}
            </div>
            <div class="mock-stat-lbl">Divisi Pengurus</div>
          </div>
        </div>

        <div class="mock-programs">
          {#each programs as prog (prog.title)}
            <article class="mock-prog-card">
              <div>
                <span class="badge {prog.badgeClass}">
                  {prog.tag}
                  {#if inspectTokens}
                    <span class="token-pin">{prog.badgeClass === "badge-accent" ? "--color-accent-soft" : prog.badgeClass === "badge-primary" ? "--color-primary-soft" : "--color-info"}</span>
                  {/if}
                </span>
              </div>
              <h4 class="mock-prog-title">{prog.title}</h4>
              <p class="mock-prog-desc">{prog.desc}</p>
              <div class="mock-prog-meta">
                <span>{prog.div}</span>
                <span>{prog.date}</span>
              </div>
            </article>
          {/each}
        </div>
      </div>
    {:else if activeTab === "poster"}
      <div class="poster-controls">
        <div class="segmented" role="group" aria-label="Preset poster acara">
          {#each POSTER_PRESETS as preset (preset.id)}
            <button
              id="btn-poster-{preset.id}"
              type="button"
              class={["seg-btn", { active: posterPresetId === preset.id }]}
              aria-pressed={posterPresetId === preset.id}
              onclick={() => (posterPresetId = preset.id)}
            >
              {preset.tabLabel}
            </button>
          {/each}
        </div>

        <button
          id="btn-download-poster-svg"
          type="button"
          class="btn btn-outline btn-sm"
          onclick={handleDownloadPosterSvg}
        >
          <Icon name="download" size={14} />
          Unduh Poster Acuan (SVG)
        </button>
      </div>

      <div class="poster-stage">
        <div>
          <div class="poster-label">
            <span>INSTAGRAM FEED · 1:1 (1080 × 1080)</span>
            <span>{activeTheme.name} · {designStore.mode}</span>
          </div>
          <div class="ig-feed">
            <div class="poster-accent-bar" aria-hidden="true"></div>

            <div class="ig-feed-top">
              <div>
                <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
                  <div class="logo-lockup lockup-md">
                    <img src={schoolLogoUrl} alt="Logo SMKN 2 Kota Bekasi" />
                    <span class="logo-divider" aria-hidden="true"></span>
                    <img src={osisLogoUrl} alt="Logo OSIS SMKN 2 Kota Bekasi" />
                  </div>
                  <span class="badge badge-neutral mono">{activePreset.code}</span>
                  {#if inspectTokens}
                    <span class="token-pin">--color-bg</span>
                  {/if}
                </div>
                <span class="kicker" style="margin-top: 14px; margin-bottom: 0; font-size: 10.5px;">
                  {activePreset.eyebrow}
                </span>
              </div>

              <div class="ig-feed-geom" aria-hidden="true">
                <div class="ig-feed-geom-circle"></div>
                <div class="ig-feed-geom-dot"></div>
              </div>
            </div>

            <div>
              <h3 class="ig-headline">
                {activePreset.titleLine1}
                <span class="hl">
                  {activePreset.titleLine2}
                  {#if inspectTokens}
                    <span class="token-pin">--color-primary-text</span>
                  {/if}
                </span>
              </h3>
              <p class="ig-sub">{activePreset.subtitle}</p>
              {#if posterPresetId === "mpls"}
                <div class="mpls-jurusan-strip" aria-label="6 Logo Jurusan SMKN 2 Kota Bekasi">
                  {#each jurusanStrip as jur (jur.short)}
                    <div class="mpls-jurusan-item" title={jur.short}>
                      <img src={assetUrl(jur.path)} alt="Logo {jur.short}" />
                      <span>{jur.short}</span>
                    </div>
                  {/each}
                </div>
              {/if}
            </div>

            <div class="ig-meta-strip">
              <span class="ig-meta-item">
                <Icon name="calendar" size={14} />
                {activePreset.date}
              </span>
              <span class="ig-meta-item" style="color: var(--color-text-muted);">
                <Icon name="map-pin" size={14} />
                {activePreset.location}
              </span>
            </div>

            <div class="ig-feed-footer">
              <span class="ig-cta-pill">
                {activePreset.cta}
                {#if inspectTokens}
                  <span class="token-pin">--color-primary</span>
                {/if}
              </span>
              <div style="text-align: right; line-height: 1.25;">
                <div style="font-size: 12.5px; font-weight: 700;">@osissmkn2bekasi</div>
                <div class="mono" style="font-size: 10px; color: var(--color-text-subtle);">
                  SMKN 2 KOTA BEKASI
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div class="poster-label">
            <span>INSTAGRAM STORY · 9:16 (1080 × 1920)</span>
            <span>PRATINJAU</span>
          </div>
          <div class="ig-story">
            <div>
              <div class="story-bars" aria-hidden="true">
                <span></span><span></span><span></span>
              </div>

              <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 18px;">
                <span class="badge badge-accent">
                  {activePreset.code}
                  {#if inspectTokens}
                    <span class="token-pin">--color-accent-soft</span>
                  {/if}
                </span>
                <div class="logo-lockup lockup-xs">
                  <img src={schoolLogoUrl} alt="Logo SMKN 2 Kota Bekasi" />
                  <span class="logo-divider" aria-hidden="true"></span>
                  <img src={osisLogoUrl} alt="Logo OSIS SMKN 2 Kota Bekasi" />
                </div>
              </div>

              <span class="kicker" style="font-size: 10px; margin-bottom: 6px;">{activePreset.eyebrow}</span>
              <h4 style="font-size: 28px; font-weight: 800; line-height: 1.02; letter-spacing: -0.03em;">
                {activePreset.titleLine1}
                <span style="display: block; color: var(--color-primary-text);">{activePreset.titleLine2}</span>
              </h4>

              <div class="story-schedule">
                {#each activePreset.schedule as item, idx (item)}
                  <div class="story-row">
                    <span class="story-num">0{idx + 1}</span>
                    <span>{item}</span>
                  </div>
                {/each}
              </div>
            </div>

            <div>
              <div
                style="text-align: center; font-size: 11.5px; color: var(--color-text-muted); margin-bottom: 10px;"
              >
                {activePreset.date} · {activePreset.location}
              </div>
              <div
                class="btn btn-primary btn-sm"
                style="width: 100%; border-radius: 999px;"
                role="presentation"
              >
                {activePreset.cta}
              </div>
            </div>
          </div>
        </div>
      </div>
    {:else}
      <div class="kit-grid">
        <div class="kit-card">
          <div class="kit-card-title">
            <span>Tombol &amp; Aksi</span>
            {#if inspectTokens}
              <span class="token-pin">--color-on-primary</span>
            {/if}
          </div>
          <div class="kit-btn-row">
            <button type="button" class="btn btn-primary">Primary</button>
            <button type="button" class="btn btn-secondary">Secondary</button>
            <button type="button" class="btn btn-accent">Accent</button>
            <button type="button" class="btn btn-outline">Outline</button>
            <button type="button" class="btn btn-ghost">Ghost</button>
            <button type="button" class="btn btn-danger">Danger</button>
            <button type="button" class="btn btn-primary" disabled>Disabled</button>
          </div>
          <div style="margin-top: 18px; display: flex; flex-wrap: wrap; gap: 8px;">
            <span class="badge badge-primary">Primary</span>
            <span class="badge badge-accent">Accent</span>
            <span class="badge badge-neutral">Netral</span>
            <span class="badge badge-success">Berhasil</span>
            <span class="badge badge-warning">Peringatan</span>
            <span class="badge badge-danger">Galat</span>
            <span class="badge badge-info">Info</span>
          </div>
        </div>

        <div class="kit-card">
          <div class="kit-card-title">
            <span>Alert Semantik</span>
            {#if inspectTokens}
              <span class="token-pin">status tokens</span>
            {/if}
          </div>
          <div class="alert-stack">
            <div class="alert-box alert-success">
              <Icon name="check-circle" size={17} />
              <div class="alert-text">
                <strong>Pendaftaran Tersimpan</strong>
                Data tim Classmeet 2026 kelas XI RPL 1 telah diterima.
              </div>
            </div>
            <div class="alert-box alert-warning">
              <Icon name="alert-triangle" size={17} />
              <div class="alert-text">
                <strong>Batas Waktu Dekat</strong>
                Pengumpulan desain poster ditutup dalam 24 jam.
              </div>
            </div>
            <div class="alert-box alert-danger">
              <Icon name="x-circle" size={17} />
              <div class="alert-text">
                <strong>Format Tidak Sesuai</strong>
                Pastikan NIS terdiri dari angka yang valid.
              </div>
            </div>
            <div class="alert-box alert-info">
              <Icon name="info" size={17} />
              <div class="alert-text">
                <strong>Pembaruan Sistem</strong>
                Palet v1.0 sinkron dengan repositori oskadusi/design.
              </div>
            </div>
          </div>
        </div>

        <div class="kit-card kit-card-full">
          <div class="kit-card-title">
            <span>Formulir &amp; Kontrol Interaktif</span>
            {#if inspectTokens}
              <span class="token-pin">--color-border-strong</span>
            {/if}
          </div>
          <div class="form-grid">
            <div>
              <label class="field-label" for="kit-name">Nama Pengurus</label>
              <input id="kit-name" class="text-input" type="text" bind:value={sampleName} />
            </div>
            <div>
              <label class="field-label" for="kit-div">Divisi OSKADUSI</label>
              <select id="kit-div" class="select-input" bind:value={sampleDivision}>
                <option value="bph">Pengurus Inti (BPH)</option>
                <option value="acara">Divisi Acara &amp; Program Kerja</option>
                <option value="media">Divisi Komunikasi &amp; Media</option>
                <option value="aspirasi">Divisi Aspirasi Siswa</option>
                <option value="it">Tim Pengembang / IT</option>
              </select>
            </div>
            <div>
              <label class="field-label" for="kit-err">Contoh Validasi Error</label>
              <input
                id="kit-err"
                class="text-input input-error"
                type="email"
                value="bukan-email-resmi"
                readonly
              />
              <div class="error-msg">Masukkan alamat email sekolah yang valid.</div>
            </div>
            <div style="display: flex; flex-direction: column; justify-content: center;">
              <div class="check-row" style="margin-top: 0;">
                <label class="custom-check">
                  <input type="checkbox" bind:checked={sampleAgree} />
                  <span>Setuju pedoman visual</span>
                </label>

                <button
                  type="button"
                  class="switch-btn"
                  role="switch"
                  aria-checked={sampleNotify}
                  onclick={() => (sampleNotify = !sampleNotify)}
                >
                  <span class={["switch-track", { on: sampleNotify }]}>
                    <span class="switch-thumb"></span>
                  </span>
                  <span>Notifikasi rilis token</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="kit-card kit-card-full">
          <div class="kit-card-title">
            <span>Skala Tipografi — Plus Jakarta Sans &amp; JetBrains Mono</span>
            <span class="mono" style="font-size: 11px; color: var(--color-text-subtle);">
              Google Fonts
            </span>
          </div>
          <div class="type-list">
            {#each typeSpecimens as t (t.label)}
              <div class="type-row">
                <div class="type-spec">
                  <strong style="display: block; color: var(--color-text); font-family: var(--font-sans); font-size: 12.5px;">
                    {t.label}
                  </strong>
                  {t.spec}
                </div>
                <div style={t.style}>{t.sample}</div>
              </div>
            {/each}
          </div>
        </div>
      </div>
    {/if}
  </div>
</section>
