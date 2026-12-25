import { copyToClipboard, type ColorFormat } from "./color";
import type { ThemeId, ThemeMode } from "./tokens";

export interface ToastState {
  message: string;
  swatch?: string;
  id: number;
}

class DesignStore {
  theme = $state<ThemeId>("osis-solar");
  mode = $state<ThemeMode>("light");
  colorFormat = $state<ColorFormat>("hex");
  toast = $state<ToastState | null>(null);
  private toastTimer: ReturnType<typeof setTimeout> | null = null;
  private toastSeq = 0;

  constructor() {
    if (typeof window !== "undefined") {
      try {
        const params = new URLSearchParams(window.location.search);
        const t = params.get("theme") ?? localStorage.getItem("oskadusi-theme");
        const m = params.get("mode") ?? localStorage.getItem("oskadusi-mode");
        const f = localStorage.getItem("oskadusi-format");
        if (t === "osis-solar" || t === "oxide-copper") this.theme = t;
        if (m === "light" || m === "dark") this.mode = m;
        if (f === "hex" || f === "rgb" || f === "hsl" || f === "oklch") {
          this.colorFormat = f;
        }
      } catch {
        // Ignore storage restrictions.
      }
      this.applyDom(false);
    }
  }

  setTheme(next: ThemeId) {
    this.theme = next;
    this.applyDom(true);
  }

  setMode(next: ThemeMode) {
    this.mode = next;
    this.applyDom(true);
  }

  toggleMode() {
    this.setMode(this.mode === "light" ? "dark" : "light");
  }

  setFormat(next: ColorFormat) {
    this.colorFormat = next;
    try {
      localStorage.setItem("oskadusi-format", next);
    } catch {
      // Ignore storage errors.
    }
  }

  private applyDom(updateUrl: boolean) {
    if (typeof document === "undefined") return;
    document.documentElement.dataset.theme = this.theme;
    document.documentElement.dataset.mode = this.mode;
    try {
      localStorage.setItem("oskadusi-theme", this.theme);
      localStorage.setItem("oskadusi-mode", this.mode);
      if (updateUrl) {
        const url = new URL(window.location.href);
        url.searchParams.set("theme", this.theme);
        url.searchParams.set("mode", this.mode);
        window.history.replaceState({}, "", url.toString());
      }
    } catch {
      // Ignore history/storage restrictions.
    }
  }

  async triggerCopy(value: string, label?: string, swatch?: string) {
    const ok = await copyToClipboard(value);
    const id = ++this.toastSeq;
    const message = ok
      ? label
        ? `Disalin: ${label}`
        : `Disalin: ${value}`
      : "Gagal menyalin — salin manual dari pratinjau";
    this.toast = { message, swatch: ok ? swatch : undefined, id };
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      if (this.toast?.id === id) {
        this.toast = null;
      }
    }, 2400);
  }
}

export const designStore = new DesignStore();
