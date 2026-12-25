<script lang="ts">
  import { designStore } from "../lib/state.svelte";
  import { getTheme } from "../lib/tokens";
  import Icon from "./Icon.svelte";

  const repoTree = `oskadusi/design/
├── AGENTS.md
├── .agents/
│   ├── rules/
│   │   └── design-system.md
│   └── skills/
│       └── oskadusi-design/
│           ├── SKILL.md
│           └── references/
│               ├── palettes.md
│               ├── typography-and-layout.md
│               └── components-and-social.md
├── tokens/
│   ├── oskadusi-tokens.json   # Single source of truth
│   └── themes.css             # CSS variables (4 variants)
└── scripts/
    └── check-tokens.mjs       # Parity & WCAG CI check`;

  let activeTheme = $derived(getTheme(designStore.theme));
  let agentPrompt = $derived(
    `Follow the official OSKADUSI design system in oskadusi/design (AGENTS.md and .agents/skills/oskadusi-design/SKILL.md).\n\nUse theme "${designStore.theme}" (${activeTheme.name}) with ${designStore.mode} mode tokens from tokens/oskadusi-tokens.json and tokens/themes.css.\n- Fonts: Plus Jakarta Sans (UI/display) + JetBrains Mono (tokens/code).\n- Ratio: 60% neutral canvas, 30% primary, 10% accent.\n- Keep WCAG 2.1 AA/AAA contrast (on OSIS Solar primary amber buttons, always use dark espresso ink --color-on-primary, never white).\n- Avoid clichés: no purple-on-dark, no glowing borders, no gradient headline fills, no pulsing pills above headlines.`
  );

  function copyPrompt() {
    designStore.triggerCopy(agentPrompt, `Prompt AI Agent (${activeTheme.name})`);
  }
</script>

<section id="agent" class="section">
  <div class="container">
    <div class="section-header">
      <div class="section-heading">
        <span class="kicker">PANDUAN AI AGENT · .AGENTS/ &amp; AGENTS.MD</span>
        <h2 class="section-title">Agen AI Otomatis Paham Acuan OSKADUSI</h2>
        <p class="section-subtitle">
          Repo ini sudah dilengkapi <code>AGENTS.md</code>, aturan <code>.agents/rules/</code>, dan
          skill <code>.agents/skills/oskadusi-design/</code> berbahasa Inggris teknis yang merujuk
          langsung ke file token resmi.
        </p>
      </div>
    </div>

    <div class="agent-grid">
      <div class="agent-card">
        <div style="display: flex; align-items: center; gap: 8px; font-weight: 700; font-size: 15.5px;">
          <Icon name="terminal" size={17} />
          <span>Struktur Referensi di Repo</span>
        </div>

        <pre class="file-tree">{repoTree}</pre>

        <ul class="rule-list">
          <li>
            <strong>Satu sumber kebenaran:</strong> agen membaca <code>tokens/oskadusi-tokens.json</code>
            dan <code>tokens/themes.css</code> tanpa menebak kode hex.
          </li>
          <li>
            <strong>Guardrail kontras otomatis:</strong> skrip <code>bun run check:tokens</code>
            memastikan paritas JSON-CSS dan kelulusan WCAG 2.1 di keempat varian.
          </li>
          <li>
            <strong>Kompatibel lintas repo:</strong> siap diacu oleh <code>oskadusi/oskadusi</code>,
            <code>oskadusi/election</code>, maupun proyek sekolah berikutnya.
          </li>
        </ul>
      </div>

      <div class="agent-card">
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px;">
          <div style="display: flex; align-items: center; gap: 8px; font-weight: 700; font-size: 15.5px;">
            <Icon name="code" size={17} />
            <span>Prompt Cepat untuk AI Agent</span>
          </div>
          <span class="badge badge-primary">{activeTheme.name} · {designStore.mode}</span>
        </div>

        <p style="font-size: 13.5px; color: var(--color-text-muted);">
          Salin prompt ini saat memulai halaman web baru, komponen Svelte/React, atau aset desain
          bersama AI agent agar warna dan tipografi langsung konsisten.
        </p>

        <div class="prompt-box">{agentPrompt}</div>

        <div style="margin-top: auto; display: flex; justify-content: flex-end;">
          <button id="btn-copy-agent-prompt" type="button" class="btn btn-primary btn-sm" onclick={copyPrompt}>
            <Icon name="copy" size={14} />
            Salin Prompt Acuan
          </button>
        </div>
      </div>
    </div>
  </div>
</section>
