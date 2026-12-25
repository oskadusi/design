import { getContrastRatio, getReadableInk, getWcagBadge } from "./color";
import { THEMES, TOKEN_META, type ThemeId, type ThemeMode } from "./tokens";

export type ExportFormat = "css" | "tailwind-v3" | "tailwind-v4" | "json" | "hex-list";
export type ExportScope = "active" | "all";
export type PosterPresetId = "classmeet" | "oprek" | "mpls";

export interface PosterPreset {
  id: PosterPresetId;
  tabLabel: string;
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  date: string;
  location: string;
  cta: string;
  schedule: string[];
  code: string;
}

export const POSTER_PRESETS: PosterPreset[] = [
  {
    id: "classmeet",
    tabLabel: "Classmeet 2026",
    eyebrow: "EVENT TAHUNAN · OSKADUSI",
    titleLine1: "CLASSMEET",
    titleLine2: "DUA BEKASI",
    subtitle: "Sportivitas, kreativitas, dan solidaritas antarkelas SMKN 2 Kota Bekasi.",
    date: "16–18 Des 2026",
    location: "Lapangan Utama SMKN 2 Bekasi",
    cta: "Daftar via oskadusi.web.id",
    schedule: ["Futsal & Basket 3×3", "E-Sports Tournament", "Bazar Karya Siswa"],
    code: "CM-26",
  },
  {
    id: "oprek",
    tabLabel: "Open Recruitment",
    eyebrow: "PENDAFTARAN DIBUKA · 2026/2027",
    titleLine1: "BERGABUNG",
    titleLine2: "OSKADUSI",
    subtitle: "Saatnya ambil peran nyata dalam kepemimpinan, acara, media, dan aspirasi siswa.",
    date: "10–24 Agu 2026",
    location: "Sekretariat OSIS & Online",
    cta: "Isi Formulir Seleksi",
    schedule: ["Seleksi Administrasi", "Wawancara Divisi", "Pengumuman Pengurus"],
    code: "OR-27",
  },
  {
    id: "mpls",
    tabLabel: "MPLS SMKN 2",
    eyebrow: "SELAMAT DATANG · ANGKATAN BARU",
    titleLine1: "MPLS",
    titleLine2: "GENERASI 26",
    subtitle: "Mengenal budaya, jurusan unggulan, dan ruang berkarya di SMKN 2 Kota Bekasi.",
    date: "13–15 Jul 2026",
    location: "Aula & Kampus SMKN 2 Bekasi",
    cta: "Unduh Panduan Peserta",
    schedule: ["Orientasi & Tata Tertib", "Tur Lab & Bengkel", "Demo Ekstrakurikuler"],
    code: "MP-26",
  },
];

export function generateCssVariables(
  scope: ExportScope,
  themeId: ThemeId,
  mode: ThemeMode
): string {
  const header = `/* OSKADUSI Design System v${TOKEN_META.version} — CSS Custom Properties */\n`;
  if (scope === "active") {
    const tokens = THEMES[themeId].modes[mode];
    const lines = Object.entries(tokens).map(
      ([key, def]) => `  --color-${key}: ${def.hex}; /* ${def.labelId} */`
    );
    return `${header}[data-theme="${themeId}"][data-mode="${mode}"] {\n  color-scheme: ${mode};\n${lines.join("\n")}\n}\n`;
  }

  const blocks: string[] = [];
  for (const id of ["osis-solar", "oxide-copper"] as ThemeId[]) {
    for (const m of ["light", "dark"] as ThemeMode[]) {
      const tokens = THEMES[id].modes[m];
      const selector =
        id === "osis-solar" && m === "light"
          ? `:root,\n[data-theme="${id}"][data-mode="${m}"]`
          : `[data-theme="${id}"][data-mode="${m}"]`;
      const lines = Object.entries(tokens).map(([key, def]) => `  --color-${key}: ${def.hex};`);
      blocks.push(`${selector} {\n  color-scheme: ${m};\n${lines.join("\n")}\n}`);
    }
  }
  return `${header}\n${blocks.join("\n\n")}\n`;
}

export function generateTailwindV3(themeId: ThemeId, mode: ThemeMode): string {
  const theme = THEMES[themeId];
  const tokens = theme.modes[mode];
  const semanticEntries = Object.entries(tokens)
    .map(([k, v]) => `        "${k}": "${v.hex}",`)
    .join("\n");

  const scaleEntries = Object.entries(theme.primitives)
    .map(([family, steps]) => {
      const stepLines = Object.entries(steps)
        .map(([step, hex]) => `          ${step}: "${hex}",`)
        .join("\n");
      return `        "${family}": {\n${stepLines}\n        },`;
    })
    .join("\n");

  return `// tailwind.config.js — Preset ${theme.name} (${mode === "light" ? "Terang" : "Gelap"})
// Siap ditempel ke repo oskadusi/oskadusi (Tailwind CSS v3)
/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      colors: {
        oskadusi: {
${semanticEntries}
        },
${scaleEntries}
      },
    },
  },
};
`;
}

export function generateTailwindV4(themeId: ThemeId, mode: ThemeMode): string {
  const theme = THEMES[themeId];
  const tokens = theme.modes[mode];
  const semantic = Object.entries(tokens)
    .map(([k, v]) => `  --color-oskadusi-${k}: ${v.hex};`)
    .join("\n");
  const primitives = Object.entries(theme.primitives)
    .flatMap(([family, steps]) =>
      Object.entries(steps).map(([step, hex]) => `  --color-${family}-${step}: ${hex};`)
    )
    .join("\n");

  return `/* Tailwind CSS v4 @theme — ${theme.name} (${mode === "light" ? "Terang" : "Gelap"}) */
@theme {
  --font-sans: "Plus Jakarta Sans", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;

${semantic}

${primitives}
}
`;
}

export function generateJsonTokens(
  scope: ExportScope,
  themeId: ThemeId,
  mode: ThemeMode
): string {
  const buildModeObj = (tId: ThemeId, m: ThemeMode) =>
    Object.fromEntries(
      Object.entries(THEMES[tId].modes[m]).map(([key, def]) => [
        key,
        {
          $type: "color",
          $value: def.hex,
          $description: def.roleEn,
        },
      ])
    );

  if (scope === "active") {
    return JSON.stringify(
      {
        $schema: "https://tr.designtokens.org/format/",
        theme: themeId,
        mode,
        color: buildModeObj(themeId, mode),
      },
      null,
      2
    );
  }

  return JSON.stringify(
    {
      $schema: "https://tr.designtokens.org/format/",
      name: TOKEN_META.name,
      version: TOKEN_META.version,
      themes: {
        "osis-solar": {
          light: buildModeObj("osis-solar", "light"),
          dark: buildModeObj("osis-solar", "dark"),
        },
        "oxide-copper": {
          light: buildModeObj("oxide-copper", "light"),
          dark: buildModeObj("oxide-copper", "dark"),
        },
      },
    },
    null,
    2
  );
}

export function generateHexList(themeId: ThemeId, mode: ThemeMode): string {
  const theme = THEMES[themeId];
  const tokens = theme.modes[mode];
  const header = `OSKADUSI — ${theme.name} (${mode === "light" ? "Mode Terang" : "Mode Gelap"})\nSiap disalin ke Canva, Figma, Illustrator, atau Photoshop\n${"─".repeat(58)}\n`;
  const lines = Object.entries(tokens).map(
    ([key, def]) => `${def.hex}  |  ${def.labelId.padEnd(20)}  |  --color-${key}`
  );
  return `${header}${lines.join("\n")}\n`;
}

export function getExportContent(
  format: ExportFormat,
  scope: ExportScope,
  themeId: ThemeId,
  mode: ThemeMode
): { content: string; filename: string; mime: string } {
  const suffix = scope === "all" ? "all-themes" : `${themeId}-${mode}`;
  switch (format) {
    case "css":
      return {
        content: generateCssVariables(scope, themeId, mode),
        filename: `oskadusi-${suffix}.css`,
        mime: "text/css",
      };
    case "tailwind-v3":
      return {
        content: generateTailwindV3(themeId, mode),
        filename: `tailwind.config.${themeId}-${mode}.js`,
        mime: "text/javascript",
      };
    case "tailwind-v4":
      return {
        content: generateTailwindV4(themeId, mode),
        filename: `oskadusi-theme-${themeId}-${mode}.css`,
        mime: "text/css",
      };
    case "json":
      return {
        content: generateJsonTokens(scope, themeId, mode),
        filename: `oskadusi-${suffix}.tokens.json`,
        mime: "application/json",
      };
    default:
      return {
        content: generateHexList(themeId, mode),
        filename: `oskadusi-${themeId}-${mode}-hex.txt`,
        mime: "text/plain",
      };
  }
}

function escapeXml(str: string): string {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/**
 * Generates a pure-vector 1200x800 SVG Palette Sheet safe for Canvas PNG export (no external images).
 */
export function generatePaletteCardSvg(themeId: ThemeId): string {
  const theme = THEMES[themeId];
  const light = theme.modes.light;
  const dark = theme.modes.dark;
  const featuredKeys = ["bg", "surface", "text", "primary", "secondary", "accent", "success", "info"];

  const renderSwatchRow = (
    modeTokens: typeof light,
    y: number,
    panelBg: string,
    panelText: string,
    panelMuted: string,
    border: string,
    label: string
  ) => {
    const swatches = featuredKeys
      .map((key, idx) => {
        const def = modeTokens[key];
        const x = 68 + idx * 134;
        const ink = getReadableInk(def.hex);
        const ratio =
          key === "text" || key === "success" || key === "info"
            ? getContrastRatio(def.hex, modeTokens.bg.hex)
            : key === "primary"
              ? getContrastRatio(modeTokens["on-primary"].hex, def.hex)
              : key === "secondary"
                ? getContrastRatio(modeTokens["on-secondary"].hex, def.hex)
                : key === "accent"
                  ? getContrastRatio(modeTokens["on-accent"].hex, def.hex)
                  : getContrastRatio(modeTokens.text.hex, def.hex);
        const badge = getWcagBadge(ratio);
        return `
        <g transform="translate(${x}, ${y + 38})">
          <rect width="120" height="86" rx="10" fill="${def.hex}" stroke="${border}" stroke-width="1"/>
          <rect x="8" y="8" width="44" height="18" rx="9" fill="${ink}" fill-opacity="0.16"/>
          <text x="30" y="20.5" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="9.5" font-weight="700" fill="${ink}" text-anchor="middle">${badge}</text>
          <text x="10" y="74" font-family="JetBrains Mono, ui-monospace, monospace" font-size="11.5" font-weight="600" fill="${ink}">${def.hex}</text>
          <text x="2" y="106" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="11.5" font-weight="700" fill="${panelText}">${escapeXml(def.labelId)}</text>
          <text x="2" y="121" font-family="JetBrains Mono, ui-monospace, monospace" font-size="9.5" fill="${panelMuted}">--color-${key}</text>
        </g>`;
      })
      .join("");

    return `
      <rect x="48" y="${y}" width="1104" height="180" rx="16" fill="${panelBg}" stroke="${border}" stroke-width="1.2"/>
      <text x="68" y="${y + 26}" font-family="JetBrains Mono, ui-monospace, monospace" font-size="11" font-weight="600" letter-spacing="1.4" fill="${panelMuted}">${escapeXml(label)}</text>
      ${swatches}
    `;
  };

  const scaleFamilyKey = themeId === "osis-solar" ? "solar-amber" : "patina";
  const scaleSteps = Object.entries(theme.primitives[scaleFamilyKey]);
  const scaleBars = scaleSteps
    .map(([step, hex], i) => {
      const x = 48 + i * 100.36;
      const ink = getReadableInk(hex);
      return `
        <g transform="translate(${x.toFixed(1)}, 608)">
          <rect width="94" height="68" rx="8" fill="${hex}" stroke="${light.border.hex}" stroke-width="0.75"/>
          <text x="10" y="24" font-family="JetBrains Mono, ui-monospace, monospace" font-size="10.5" font-weight="600" fill="${ink}">${step}</text>
          <text x="10" y="54" font-family="JetBrains Mono, ui-monospace, monospace" font-size="10.5" fill="${ink}">${hex}</text>
        </g>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
  <rect width="1200" height="800" fill="${light.bg.hex}"/>
  <rect x="0" y="0" width="1200" height="8" fill="${light.primary.hex}"/>
  <rect x="0" y="0" width="380" height="8" fill="${light.accent.hex}"/>

  <!-- Header -->
  <g transform="translate(48, 46)">
    <rect width="46" height="46" rx="12" fill="${light.primary.hex}"/>
    <circle cx="23" cy="23" r="12" fill="none" stroke="${light["on-primary"].hex}" stroke-width="3"/>
    <circle cx="23" cy="23" r="4" fill="${light["on-primary"].hex}"/>
    <text x="62" y="21" font-family="JetBrains Mono, ui-monospace, monospace" font-size="11.5" font-weight="600" letter-spacing="1.6" fill="${light["primary-text"].hex}">OSKADUSI · SMKN 2 KOTA BEKASI</text>
    <text x="62" y="50" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="34" font-weight="800" letter-spacing="-0.8" fill="${light.text.hex}">${escapeXml(theme.name)}</text>
    <text x="62" y="74" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="14.5" font-weight="500" fill="${light["text-muted"].hex}">${escapeXml(theme.subtitleId)} — ${escapeXml(theme.roleId)}</text>
  </g>

  <g transform="translate(940, 56)">
    <rect width="212" height="44" rx="22" fill="${light["surface-subtle"].hex}" stroke="${light.border.hex}"/>
    <text x="106" y="27" font-family="JetBrains Mono, ui-monospace, monospace" font-size="11.5" font-weight="600" fill="${light.text.hex}" text-anchor="middle">v${TOKEN_META.version} · oskadusi.web.id</text>
  </g>

  <!-- Light Mode Row -->
  ${renderSwatchRow(light, 162, light.surface.hex, light.text.hex, light["text-muted"].hex, light.border.hex, "MODE TERANG (LIGHT) · SEMANTIC TOKENS")}

  <!-- Dark Mode Row -->
  ${renderSwatchRow(dark, 368, dark.bg.hex, dark.text.hex, dark["text-muted"].hex, dark.border.hex, "MODE GELAP (DARK) · SEMANTIC TOKENS")}

  <!-- Primitive Scale -->
  <text x="48" y="592" font-family="JetBrains Mono, ui-monospace, monospace" font-size="11" font-weight="600" letter-spacing="1.4" fill="${light["text-muted"].hex}">SKALA PRIMER · ${escapeXml(scaleFamilyKey.toUpperCase())} (50–950)</text>
  ${scaleBars}

  <!-- Footer -->
  <line x1="48" y1="712" x2="1152" y2="712" stroke="${light.border.hex}" stroke-width="1"/>
  <text x="48" y="744" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="13" font-weight="700" fill="${light.text.hex}">Tipografi Resmi: Plus Jakarta Sans (Display &amp; Body) · JetBrains Mono (Token &amp; Kode)</text>
  <text x="48" y="766" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="12" fill="${light["text-subtle"].hex}">Aturan rasio: 60% Neutral Canvas · 30% Primary · 10% Accent. Seluruh pasangan teks terverifikasi WCAG 2.1 AA/AAA.</text>
  <text x="1152" y="754" font-family="JetBrains Mono, ui-monospace, monospace" font-size="11.5" font-weight="600" fill="${light["primary-text"].hex}" text-anchor="end">github.com/oskadusi/design</text>
</svg>`;
}

/**
 * Generates a downloadable 1080x1080 vector Instagram Feed poster in the active theme & preset.
 */
export function generatePosterSvg(
  themeId: ThemeId,
  mode: ThemeMode,
  presetId: PosterPresetId
): string {
  const tokens = THEMES[themeId].modes[mode];
  const preset = POSTER_PRESETS.find((p) => p.id === presetId) ?? POSTER_PRESETS[0];

  const scheduleRows = preset.schedule
    .map(
      (item, idx) => `
      <g transform="translate(88, ${728 + idx * 54})">
        <rect width="34" height="34" rx="8" fill="${tokens["primary-soft"].hex}"/>
        <text x="17" y="22" font-family="JetBrains Mono, ui-monospace, monospace" font-size="14" font-weight="600" fill="${tokens["primary-text"].hex}" text-anchor="middle">0${idx + 1}</text>
        <text x="52" y="23" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="23" font-weight="600" fill="${tokens.text.hex}">${escapeXml(item)}</text>
      </g>`
    )
    .join("");

  const words = preset.subtitle.split(" ");
  let subLine1 = "";
  let subLine2 = "";
  for (const w of words) {
    if ((subLine1 + " " + w).trim().length <= 46) {
      subLine1 = (subLine1 + " " + w).trim();
    } else {
      subLine2 = (subLine2 + " " + w).trim();
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080" viewBox="0 0 1080 1080">
  <rect width="1080" height="1080" fill="${tokens.bg.hex}"/>
  <rect x="0" y="0" width="1080" height="22" fill="${tokens.primary.hex}"/>
  <rect x="0" y="0" width="320" height="22" fill="${tokens.accent.hex}"/>

  <!-- Decorative geometric frame -->
  <rect x="760" y="130" width="232" height="232" rx="36" fill="${tokens["primary-soft"].hex}"/>
  <circle cx="876" cy="246" r="76" fill="${tokens.primary.hex}"/>
  <circle cx="942" cy="316" r="34" fill="${tokens.accent.hex}"/>

  <!-- Top bar -->
  <text x="88" y="128" font-family="JetBrains Mono, ui-monospace, monospace" font-size="19" font-weight="600" letter-spacing="2.6" fill="${tokens["primary-text"].hex}">${escapeXml(preset.eyebrow)}</text>
  <rect x="88" y="156" width="84" height="6" rx="3" fill="${tokens.accent.hex}"/>

  <!-- Event Code Pill -->
  <rect x="88" y="228" width="122" height="44" rx="22" fill="${tokens["surface-subtle"].hex}" stroke="${tokens.border.hex}" stroke-width="2"/>
  <text x="149" y="257" font-family="JetBrains Mono, ui-monospace, monospace" font-size="18" font-weight="600" fill="${tokens.text.hex}" text-anchor="middle">${escapeXml(preset.code)}</text>

  <!-- Main Headline -->
  <text x="88" y="388" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="108" font-weight="800" letter-spacing="-3.5" fill="${tokens.text.hex}">${escapeXml(preset.titleLine1)}</text>
  <text x="88" y="492" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="108" font-weight="800" letter-spacing="-3.5" fill="${tokens["primary-text"].hex}">${escapeXml(preset.titleLine2)}</text>

  <!-- Subtitle -->
  <text x="88" y="562" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="27" font-weight="500" fill="${tokens["text-muted"].hex}">${escapeXml(subLine1)}</text>
  <text x="88" y="598" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="27" font-weight="500" fill="${tokens["text-muted"].hex}">${escapeXml(subLine2)}</text>

  <!-- Metadata Strip -->
  <rect x="88" y="644" width="904" height="58" rx="14" fill="${tokens.surface.hex}" stroke="${tokens.border.hex}" stroke-width="1.5"/>
  <text x="118" y="681" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="21" font-weight="700" fill="${tokens.text.hex}">${escapeXml(preset.date)}</text>
  <text x="360" y="681" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="21" font-weight="500" fill="${tokens["text-muted"].hex}">·  ${escapeXml(preset.location)}</text>

  <!-- Highlights -->
  ${scheduleRows}

  <!-- Bottom CTA Footer -->
  <line x1="88" y1="922" x2="992" y2="922" stroke="${tokens.border.hex}" stroke-width="2"/>
  <rect x="88" y="952" width="400" height="68" rx="14" fill="${tokens.primary.hex}"/>
  <text x="288" y="995" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="23" font-weight="700" fill="${tokens["on-primary"].hex}" text-anchor="middle">${escapeXml(preset.cta)}</text>

  <text x="992" y="982" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="21" font-weight="700" fill="${tokens.text.hex}" text-anchor="end">@osissmkn2bekasi</text>
  <text x="992" y="1010" font-family="JetBrains Mono, ui-monospace, monospace" font-size="16" fill="${tokens["text-subtle"].hex}" text-anchor="end">SMKN 2 KOTA BEKASI</text>
</svg>`;
}

export function downloadTextFile(filename: string, content: string, mime = "text/plain"): void {
  const blob = new Blob([content], { type: `${mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadSvg(filename: string, svgString: string): void {
  downloadTextFile(filename, svgString, "image/svg+xml");
}

export async function downloadSvgAsPng(
  filename: string,
  svgString: string,
  scale = 2,
  width = 1200,
  height = 800
): Promise<boolean> {
  return new Promise((resolve) => {
    const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = width * scale;
        canvas.height = height * scale;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          URL.revokeObjectURL(url);
          resolve(false);
          return;
        }
        ctx.scale(scale, scale);
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL("image/png");
        const a = document.createElement("a");
        a.href = dataUrl;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        resolve(true);
      } catch {
        URL.revokeObjectURL(url);
        resolve(false);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(false);
    };
    img.src = url;
  });
}
