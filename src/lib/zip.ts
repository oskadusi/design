import { assetUrl, LOGO_CREDITS, LOGO_RULES, LOGOS } from "./logos";

export interface ZipEntry {
  name: string;
  data: Uint8Array;
}

const CRC32_TABLE = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let j = 0; j < 8; j++) {
    c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  CRC32_TABLE[i] = c >>> 0;
}

export function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc = CRC32_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function getDosDateTime(date = new Date()): { time: number; date: number } {
  const year = Math.max(1980, date.getFullYear()) - 1980;
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = Math.floor(date.getSeconds() / 2);
  return {
    time: (hours << 11) | (minutes << 5) | seconds,
    date: (year << 9) | (month << 5) | day,
  };
}

/**
 * Zero-dependency STORE (uncompressed, method 0) ZIP builder with UTF-8 flag (0x0800)
 * and standard IEEE 802.3 CRC-32 checksums.
 */
export function createZipBytes(entries: ZipEntry[]): Uint8Array {
  const encoder = new TextEncoder();
  const { time: dosTime, date: dosDate } = getDosDateTime();

  const localParts: Uint8Array[] = [];
  const centralParts: Uint8Array[] = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBytes = encoder.encode(entry.name);
    const data = entry.data;
    const checksum = crc32(data);
    const size = data.length;

    // Local file header (30 bytes + name)
    const local = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(local.buffer);
    lv.setUint32(0, 0x04034b50, true); // local header signature
    lv.setUint16(4, 20, true); // version needed to extract (2.0)
    lv.setUint16(6, 0x0800, true); // UTF-8 filename flag
    lv.setUint16(8, 0, true); // compression method: STORE
    lv.setUint16(10, dosTime, true);
    lv.setUint16(12, dosDate, true);
    lv.setUint32(14, checksum, true);
    lv.setUint32(18, size, true); // compressed size
    lv.setUint32(22, size, true); // uncompressed size
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true); // extra field length
    local.set(nameBytes, 30);

    localParts.push(local, data);

    // Central directory header (46 bytes + name)
    const central = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(central.buffer);
    cv.setUint32(0, 0x02014b50, true); // central header signature
    cv.setUint16(4, 20, true); // version made by
    cv.setUint16(6, 20, true); // version needed
    cv.setUint16(8, 0x0800, true); // UTF-8 flag
    cv.setUint16(10, 0, true); // STORE
    cv.setUint16(12, dosTime, true);
    cv.setUint16(14, dosDate, true);
    cv.setUint32(16, checksum, true);
    cv.setUint32(20, size, true);
    cv.setUint32(24, size, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true); // extra len
    cv.setUint16(32, 0, true); // comment len
    cv.setUint16(34, 0, true); // disk number start
    cv.setUint16(36, 0, true); // internal file attrs
    cv.setUint32(38, 0, true); // external file attrs
    cv.setUint32(42, offset, true); // relative offset of local header
    central.set(nameBytes, 46);

    centralParts.push(central);
    offset += local.length + data.length;
  }

  const centralSize = centralParts.reduce((acc, part) => acc + part.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true); // end of central dir signature
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  const totalLength = offset + centralSize + eocd.length;
  const output = new Uint8Array(totalLength);
  let cursor = 0;
  for (const part of localParts) {
    output.set(part, cursor);
    cursor += part.length;
  }
  for (const part of centralParts) {
    output.set(part, cursor);
    cursor += part.length;
  }
  output.set(eocd, cursor);
  return output;
}

export function createZipBlob(entries: ZipEntry[]): Blob {
  const bytes = createZipBytes(entries);
  const copy = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(copy).set(bytes);
  return new Blob([copy], { type: "application/zip" });
}

export function downloadBlob(filename: string, blob: Blob): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function buildReadmeText(): string {
  return [
    "OSKADUSI & SMKN 2 KOTA BEKASI — OFFICIAL LOGO KIT",
    "=================================================",
    "",
    "Cara Pakai Format SVG (Figma / Illustrator / Canva):",
    "- SVG adalah format vektor yang tidak pecah saat diperbesar.",
    "- Di Figma: drag & drop file SVG langsung, atau tekan SHIFT + CTRL + K lalu pilih file.",
    "- Gunakan PNG HD transparan untuk platform yang tidak mendukung unggahan SVG.",
    "",
    "Aturan Pemilihan & Penempatan Logo:",
    `- Latar Terang / Mode Terang: ${LOGO_RULES.polarity}`,
    `- Urutan Co-Branding: ${LOGO_RULES.coBrandingOrder}`,
    `- Ruang Bersih: ${LOGO_RULES.clearSpace}`,
    "",
    "Daftar File:",
    ...LOGOS.map(
      (l) =>
        `- ${l.shortName.padEnd(10)} | ${l.name} | SVG: ${l.svgPath ?? "(tidak tersedia)"} | PNG: ${l.pngPath}`
    ),
    "",
    "Kredit Tracing Vektor:",
    `Traced by: ${LOGO_CREDITS.tracedBy} (${LOGO_CREDITS.class})`,
    `Instagram: ${LOGO_CREDITS.instagram.join(" / ")}`,
    `Tanggal: ${LOGO_CREDITS.date}`,
    "",
    "Repositori resmi: https://github.com/oskadusi/design",
    "",
  ].join("\n");
}

export type LogoBundleKind = "svg" | "png" | "all";

export async function downloadLogoBundle(
  kind: LogoBundleKind
): Promise<{ count: number; filename: string }> {
  const targets: string[] = [];
  for (const logo of LOGOS) {
    if ((kind === "svg" || kind === "all") && logo.svgPath) {
      targets.push(logo.svgPath);
    }
    if (kind === "png" || kind === "all") {
      targets.push(logo.pngPath);
    }
  }

  const fetched = await Promise.all(
    targets.map(async (relPath) => {
      const res = await fetch(assetUrl(relPath));
      if (!res.ok) {
        throw new Error(`Failed to fetch ${relPath}: HTTP ${res.status}`);
      }
      const buf = new Uint8Array(await res.arrayBuffer());
      return { name: relPath, data: buf };
    })
  );

  const readmeBytes = new TextEncoder().encode(buildReadmeText());
  const entries: ZipEntry[] = [{ name: "CARA-PAKAI-LOGO.txt", data: readmeBytes }, ...fetched];
  const filename =
    kind === "svg"
      ? "OSKADUSI-SMKN2-Logos-SVG.zip"
      : kind === "png"
        ? "OSKADUSI-SMKN2-Logos-PNG.zip"
        : "OSKADUSI-SMKN2-Logos-Lengkap.zip";

  downloadBlob(filename, createZipBlob(entries));
  return { count: fetched.length, filename };
}
