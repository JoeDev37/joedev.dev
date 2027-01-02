function ScrollRoll({ position }: { position: "top" | "bottom" }) {
  return <div class={`vault-scroll-rod vault-scroll-${position}`} aria-hidden="true">
    <span class="vault-rod-shaft" />
    <span class="vault-rod-neck vault-rod-left" />
    <span class="vault-rod-neck vault-rod-right" />
    <span class="vault-rod-finial vault-rod-left" />
    <span class="vault-rod-finial vault-rod-right" />
    <span class="vault-rod-tip vault-rod-left" />
    <span class="vault-rod-tip vault-rod-right" />
    <span class="vault-rod-collar vault-rod-left" />
    <span class="vault-rod-collar vault-rod-right" />
    <span class="vault-rod-paper" />
  </div>
}

export function VaultScroll() {
  return <div class="vault-stage">
    <div class="vault-wander" aria-hidden="true">
      <svg viewBox="0 0 64 72" class="vault-specter">
        <path class="vault-ghost-body" d="M8 33 C8 16 17 5 32 5 C47 5 56 17 56 33 C56 45 54 54 56 63 C50 57 47 58 42 65 C37 58 32 58 27 65 C22 57 17 58 10 64 C9 53 8 43 8 33 Z" fill="currentColor" />
        <g fill="#302744"><ellipse cx="23" cy="31" rx="3.5" ry="5.5" /><ellipse cx="41" cy="31" rx="3.5" ry="5.5" /></g>
      </svg>
    </div>
    <div class="vault-scroll-art" data-open="false" role="button" tabindex={0}
      aria-expanded="false" aria-label="Unroll the scroll">
      <div class="vault-scroll-scene">
        <div class="vault-scroll-sheet">
          <div class="vault-paper-frame" aria-hidden="true">
            <i class="vault-paper-corner vault-corner-tl" />
            <i class="vault-paper-corner vault-corner-tr" />
            <i class="vault-paper-corner vault-corner-bl" />
            <i class="vault-paper-corner vault-corner-br" />
          </div>
          <div class="vault-scroll-inscription">
            <span class="vault-inscription-ornament" aria-hidden="true" />
            <span class="vault-scroll-writing">Soon...</span>
            <span class="vault-inscription-ornament" aria-hidden="true" />
          </div>
        </div>
        <ScrollRoll position="bottom" />
        <ScrollRoll position="top" />
      </div>
    </div>
  </div>
}
