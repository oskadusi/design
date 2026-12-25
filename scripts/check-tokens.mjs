import { existsSync, readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dir, "..");
const jsonPath = resolve(root, "tokens/oskadusi-tokens.json");
const cssPath = resolve(root, "tokens/themes.css");

const tokensJson = JSON.parse(readFileSync(jsonPath, "utf8"));
const cssText = readFileSync(cssPath, "utf8");

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function relativeLuminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(a, b) {
  const [l1, l2] = [relativeLuminance(a), relativeLuminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

function extractCssBlock(selectorSnippet) {
  const escaped = selectorSnippet.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`${escaped}\\s*\\{([\\s\\S]*?)\\}`, "m");
  const match = cssText.match(re);
  if (!match) return null;
  const vars = {};
  for (const line of match[1].matchAll(/--color-([a-z-]+)\s*:\s*(#[0-9a-fA-F]{6})\s*;/g)) {
    vars[line[1]] = line[2].toUpperCase();
  }
  return vars;
}

const contrastChecks = [
  ["text", "bg", 7.0],
  ["text", "surface", 7.0],
  ["text-muted", "bg", 4.5],
  ["text-subtle", "bg", 4.5],
  ["on-primary", "primary", 4.5],
  ["primary-text", "bg", 4.5],
  ["primary-text", "primary-soft", 4.5],
  ["on-secondary", "secondary", 4.5],
  ["on-accent", "accent", 4.5],
  ["accent", "surface", 4.5],
];

const requiredDocs = [
  "AGENTS.md",
  ".agents/rules/design-system.md",
  ".agents/skills/oskadusi-design/SKILL.md",
  ".agents/skills/oskadusi-design/references/palettes.md",
  ".agents/skills/oskadusi-design/references/typography-and-layout.md",
  ".agents/skills/oskadusi-design/references/components-and-social.md",
  ".agents/skills/oskadusi-design/references/logos.md",
];

let failed = false;

console.log("Checking OSKADUSI token parity & WCAG 2.1 contrast...\n");

for (const [themeId, theme] of Object.entries(tokensJson.themes)) {
  for (const mode of ["light", "dark"]) {
    const label = `${themeId} [${mode}]`;
    const selector = `[data-theme="${themeId}"][data-mode="${mode}"]`;
    const cssVars = extractCssBlock(selector);
    const jsonTokens = theme.modes[mode];

    if (!cssVars) {
      console.error(`FAIL ${label}: CSS block not found for ${selector}`);
      failed = true;
      continue;
    }

    const jsonKeys = Object.keys(jsonTokens).sort();
    const cssKeys = Object.keys(cssVars).sort();
    const mismatches = [];

    for (const key of jsonKeys) {
      const expected = jsonTokens[key].hex.toUpperCase();
      const actual = cssVars[key];
      if (!actual) {
        mismatches.push(`missing --color-${key} in themes.css`);
      } else if (actual !== expected) {
        mismatches.push(`--color-${key}: JSON=${expected} vs CSS=${actual}`);
      }
    }

    for (const key of cssKeys) {
      if (!jsonTokens[key]) {
        mismatches.push(`extra --color-${key} in themes.css not found in JSON`);
      }
    }

    if (mismatches.length > 0) {
      console.error(`FAIL ${label} parity:`);
      for (const m of mismatches) console.error(`  - ${m}`);
      failed = true;
    } else {
      console.log(`PASS ${label} parity (${jsonKeys.length} tokens match 1:1)`);
    }

    let contrastFailures = 0;
    for (const [fg, bg, min] of contrastChecks) {
      const fgHex = jsonTokens[fg].hex;
      const bgHex = jsonTokens[bg].hex;
      const ratio = contrastRatio(fgHex, bgHex);
      if (ratio < min) {
        console.error(
          `FAIL ${label} contrast: ${fg} (${fgHex}) on ${bg} (${bgHex}) = ${ratio.toFixed(2)}:1 (min ${min}:1)`
        );
        contrastFailures++;
        failed = true;
      }
    }
    if (contrastFailures === 0) {
      console.log(`PASS ${label} WCAG contrast (${contrastChecks.length}/${contrastChecks.length} pairs)`);
    }
  }
}

console.log("\nChecking official logo manifest (tokens/logos.json)...\n");
const logosPath = resolve(root, "tokens/logos.json");
const MAX_ASSET_BYTES = 5 * 1024 * 1024;
if (!existsSync(logosPath)) {
  console.error("FAIL missing tokens/logos.json");
  failed = true;
} else {
  const logosJson = JSON.parse(readFileSync(logosPath, "utf8"));
  let logoErrors = 0;
  for (const entry of logosJson.logos) {
    const checkList = [
      entry.svgPath,
      entry.pngPath,
      entry.previewPath,
    ].filter(Boolean);
    for (const rel of checkList) {
      const full = resolve(root, "public", rel);
      if (!existsSync(full)) {
        console.error(`FAIL logo [${entry.id}] missing: public/${rel}`);
        logoErrors++;
        failed = true;
      } else {
        const size = statSync(full).size;
        if (size === 0 || size > MAX_ASSET_BYTES) {
          console.error(`FAIL logo [${entry.id}] invalid size (${size} bytes): public/${rel}`);
          logoErrors++;
          failed = true;
        }
      }
    }
  }
  if (logoErrors === 0) {
    const svgCount = logosJson.logos.filter((l) => l.svgPath).length;
    console.log(
      `PASS tokens/logos.json (${logosJson.logos.length} logos, ${svgCount} SVGs, ${logosJson.logos.length} PNGs, all < 5 MB)`
    );
  }
}

console.log("\nChecking agent guideline files...\n");
for (const rel of requiredDocs) {
  const full = resolve(root, rel);
  if (!existsSync(full) || statSync(full).size === 0) {
    console.error(`FAIL missing or empty: ${rel}`);
    failed = true;
  } else {
    console.log(`PASS ${rel} (${statSync(full).size} bytes)`);
  }
}

if (failed) {
  console.error("\nToken verification FAILED.");
  process.exit(1);
}

console.log("\nAll OSKADUSI design tokens, logos, WCAG checks, and agent docs PASSED.");
