const posterArtists = {
  versus: 'pomni', local: 'jax', arcade: 'caine', boss: 'abstractedkaufmo',
  survival: 'gummigoo', training: 'zooble', challenge: 'bubble', story: 'ragatha',
  tournament: 'kinger'
};

function modeOption(mode, index) {
  return `<button type="button" class="mode-card program-option${index ? '' : ' current-mode show-play'}" data-mode="${mode.id}">
    <img src="marquee/${posterArtists[mode.id]}.webp" alt="" decoding="async">
    <span class="mode-name">${mode.name}</span><span class="mode-go" aria-hidden="true">›</span>
  </button>`;
}

export function marqueeHome({ modes, fighters, stages, recovery, checkpoint }) {
  const first = modes[0];
  return `<section class="arcade-lobby" aria-labelledby="show-title">
    <div class="show-layer" aria-hidden="true"><div class="show-scenery"></div><div class="show-rays"></div><div class="show-ink"></div>
      <div class="show-orbit"></div>
      <img src="marquee/jax.webp" class="show-cast show-jax" alt="" decoding="async">
      <img src="marquee/caine.webp" class="show-cast show-caine" alt="" decoding="async">
      <img src="marquee/pomni.webp" class="show-cast show-pomni" alt="" decoding="async">
      <div class="show-sparks"><i>✦</i><i>✧</i><i>✦</i><i>✦</i></div>
    </div>
    <div class="lobby-console">
      <div class="show-copy"><h1 id="show-title" aria-label="Digital Circus — Encore !">
        <span class="show-letters" aria-hidden="true">DIGITAL</span>
        <span class="show-letters show-color" aria-hidden="true"><b>C</b><b>I</b><b>R</b><b>C</b><b>U</b><b>S</b></span>
        <span class="show-ribbon" aria-hidden="true">ENCORE !</span>
      </h1></div>
      ${recovery || checkpoint ? `<div class="lobby-saves">${recovery}${checkpoint}</div>` : ''}
      <section class="program-board" aria-labelledby="modes-title">
        <div class="program-heading"><h2 id="modes-title">Modes de jeu</h2><button data-action="visits">Escales GLITCH ↗</button></div>
        <div class="modes-grid"><div class="program-options">${modes.map(modeOption).join('')}</div>
          <div class="replay-actions" aria-label="Rediffusions"><button data-action="last-replay">Revoir le duel</button><button data-action="import-replay">Importer</button><button data-action="export-replay">Exporter</button></div>
        </div>
      </section>
    </div>
    <aside class="lobby-bill" aria-label="Mode sélectionné"><span>LE GRAND DUEL</span><h2>${first.name}</h2><p>${first.description}</p><small>${fighters} combattants · ${stages} arènes</small></aside>
  </section>`;
}
