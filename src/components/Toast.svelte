<script lang="ts">
  import { designStore } from "../lib/state.svelte";
  import Icon from "./Icon.svelte";
</script>

{#if designStore.toast}
  <div class="toast" role="status" aria-live="polite">
    {#if designStore.toast.swatch}
      <span class="toast-swatch" style="background-color: {designStore.toast.swatch};"></span>
    {:else}
      <Icon name="check" size={15} />
    {/if}
    <span>{designStore.toast.message}</span>
  </div>
{/if}
