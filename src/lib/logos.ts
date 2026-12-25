import rawLogos from "../../tokens/logos.json";
import type { ThemeMode } from "./tokens";

export type LogoCategory = "core" | "jurusan" | "ekskul";
export type LogoSurface = "light" | "dark" | "any";

export interface LogoAsset {
  id: string;
  name: string;
  shortName: string;
  category: LogoCategory;
  svgPath: string | null;
  pngPath: string;
  previewPath: string;
  recommendedSurface: LogoSurface;
  whenToUseId: string;
  whenToUseEn: string;
  tags: string[];
}

export const LOGO_META = {
  name: rawLogos.name,
  organization: rawLogos.organization,
  version: rawLogos.version,
};

export const LOGO_CREDITS = rawLogos.credits;
export const LOGO_RULES = rawLogos.rules;
export const LOGOS = rawLogos.logos as unknown as LogoAsset[];

export const LOGO_CATEGORIES: { id: "all" | LogoCategory; labelId: string }[] = [
  { id: "all", labelId: "Semua" },
  { id: "core", labelId: "Sekolah & OSIS" },
  { id: "jurusan", labelId: "Jurusan & SPW" },
  { id: "ekskul", labelId: "Ekskul" },
];

export const CATEGORY_LABELS: Record<LogoCategory, string> = {
  core: "Sekolah & OSIS",
  jurusan: "Jurusan & SPW",
  ekskul: "Ekstrakurikuler",
};

export const SURFACE_LABELS: Record<LogoSurface, string> = {
  light: "Latar Terang",
  dark: "Latar Gelap",
  any: "Semua Latar",
};

export function assetUrl(relPath: string): string {
  const clean = relPath.replace(/^\/+/, "");
  return `${import.meta.env.BASE_URL}${clean}`;
}

/**
 * Returns the polarity-appropriate official OSIS SMKN 2 logo:
 * - Light surfaces: black-shield vector SVG (logo-osis-smkn2.svg)
 * - Dark surfaces: transparent no-shield emblem PNG (logo-osis-smkn2-nobg.png)
 */
export function getOsisLogoUrl(mode: ThemeMode): string {
  return mode === "light"
    ? assetUrl("logos/svg/logo-osis-smkn2.svg")
    : assetUrl("logos/png/logo-osis-smkn2-nobg.png");
}

export function getSchoolLogoUrl(): string {
  return assetUrl("logos/svg/logo-smkn2.svg");
}

export function getLogoById(id: string): LogoAsset | undefined {
  return LOGOS.find((item) => item.id === id);
}

export function fileNameFromPath(relPath: string): string {
  const parts = relPath.split("/");
  return parts[parts.length - 1] ?? relPath;
}
