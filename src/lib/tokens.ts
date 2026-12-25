import rawTokens from "../../tokens/oskadusi-tokens.json";

export type ThemeId = "osis-solar" | "oxide-copper";
export type ThemeMode = "light" | "dark";
export type TokenGroup = "surface" | "brand" | "status";

export interface TokenDefinition {
  hex: string;
  labelId: string;
  group: TokenGroup;
  roleId: string;
  roleEn: string;
  contrastAgainst?: string;
}

export interface ThemeDefinition {
  id: ThemeId;
  name: string;
  subtitleId: string;
  subtitleEn: string;
  roleId: string;
  roleEn: string;
  heritageId: string;
  heritageEn: string;
  useCasesId: string[];
  useCasesEn: string[];
  modes: Record<ThemeMode, Record<string, TokenDefinition>>;
  primitives: Record<string, Record<string, string>>;
}

export const TOKEN_META = {
  name: rawTokens.name,
  organization: rawTokens.organization,
  website: rawTokens.website,
  version: rawTokens.version,
  fonts: rawTokens.fonts,
  spacing: rawTokens.spacing,
  radii: rawTokens.radii,
};

export const THEMES = rawTokens.themes as unknown as Record<ThemeId, ThemeDefinition>;

export const THEME_IDS: ThemeId[] = ["osis-solar", "oxide-copper"];

export const SEMANTIC_GROUPS: { id: TokenGroup; titleId: string; descId: string }[] = [
  {
    id: "surface",
    titleId: "Permukaan & Teks",
    descId: "Latar kanvas (60%), batas struktur 1px, dan hierarki keterbacaan teks.",
  },
  {
    id: "brand",
    titleId: "Identitas Utama & Aksen",
    descId: "Warna karakter merek (30%) dan penekanan selektif (10%) beserta pasangan tinta kontras aman.",
  },
  {
    id: "status",
    titleId: "Status & Umpan Balik",
    descId: "Warna semantik untuk alert, validasi formulir, jadwal, dan indikator sistem.",
  },
];

export const SCALE_LABELS: Record<string, string> = {
  "solar-amber": "Solar Amber (Primary)",
  "osis-gold": "OSIS Gold (Secondary)",
  "crest-terracotta": "Crest Terracotta (Accent)",
  "warm-neutral": "Warm Neutral",
  patina: "Verdigris Patina (Primary)",
  copper: "Raw Copper (Secondary / Accent)",
  "mineral-neutral": "Mineral Neutral",
};

export function getTheme(id: ThemeId): ThemeDefinition {
  return THEMES[id];
}

export function getModeTokens(themeId: ThemeId, mode: ThemeMode): Record<string, TokenDefinition> {
  return THEMES[themeId].modes[mode];
}
