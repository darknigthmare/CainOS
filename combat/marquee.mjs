const modePosters = {
  versus:     { artist: 'pomni', tone: 'rose' },
  local:      { artist: 'jax', tone: 'violet' },
  arcade:     { artist: 'caine', tone: 'gold' },
  boss:       { artist: 'abstractedkaufmo', tone: 'violet' },
  survival:   { artist: 'gummigoo', tone: 'mint' },
  training:   { artist: 'zooble', tone: 'blue' },
  challenge:  { artist: 'bubble', tone: 'blue' },
  story:      { artist: 'ragatha', tone: 'rose' },
  tournament: { artist: 'kinger', tone: 'gold' }
};

function modeCard(mode) {
  const { artist, tone } = modePosters[mode.id];
  const genre = mode.eyebrow.split(' / ').at(-1);
  return `<button type="button" class="mode-card marquee-mode tone-${tone}" data-mode="${mode.id}">
    <span class="mode-cutout" aria-hidden="true"><img src="marquee/${artist}.webp" alt="" loading="lazy" decoding="async"></span>
    <span class="mode-type">${genre}</span>
    <span class="mode-name">${mode.name}</span>
    <span class="mode-description">${mode.description}</span>
    <span class="mode-go" aria-hidden="true"></span>
  </button>`;
}

export function marqueeHome({ modes, fighters, stages, recovery, checkpoint }) {
  return `${recovery}<section class="show-marquee" aria-labelledby="show-title">
    <div class="show-layer" aria-hidden="true">
      <div class="show-scenery"></div><div class="show-rays"></div><div class="show-ink"></div>
      <div class="show-orbit"></div>
      <img src="marquee/jax.webp" class="show-cast show-jax" alt="" decoding="async">
      <img src="marquee/caine.webp" class="show-cast show-caine" alt="" decoding="async">
      <img src="marquee/pomni.webp" class="show-cast show-pomni" alt="" decoding="async">
      <div class="show-sparks"><i>✦</i><i>✧</i><i>✦</i><i>✦</i></div>
    </div>
    <div class="show-copy">
      <p class="show-kicker"><span aria-hidden="true"></span> LE GRAND DUEL</p>
      <h1 id="show-title" aria-label="Digital Circus — Encore !">
        <span class="show-letters" aria-hidden="true">DIGITAL</span>
        <span class="show-letters show-color" aria-hidden="true"><b>C</b><b>I</b><b>R</b><b>C</b><b>U</b><b>S</b></span>
        <span class="show-ribbon" aria-hidden="true">ENCORE !</span>
      </h1>
      <div class="marquee-actions"><button class="show-play" data-mode="versus"><span aria-hidden="true"></span> Lancer un duel</button><a href="#modes-title" class="show-program-link">Modes de jeu <span aria-hidden="true">↓</span></a></div>
    </div>
    <div class="show-stub"><span><strong>${fighters}</strong> combattants</span><i aria-hidden="true">✦</i><span><strong>${stages}</strong> arènes</span><i aria-hidden="true">✦</i><span><strong>${modes.length}</strong> modes</span></div>
  </section>
  ${checkpoint}<section class="show-program" aria-labelledby="modes-title">
    <div class="marquee-heading"><h2 id="modes-title" tabindex="-1">À l’affiche</h2><div class="show-rule" aria-hidden="true"></div><button class="visits-link" data-action="visits">Escales GLITCH <span class="exit-arrow" aria-hidden="true"></span></button></div>
    <div class="modes-grid marquee-modes">${modes.map(modeCard).join('')}
      <section class="show-replay" aria-label="Replays"><div><span class="replay-spool" aria-hidden="true">▷</span><h3>Rediffusions</h3></div><div class="replay-actions"><button data-action="last-replay">Revoir le dernier duel</button><button data-action="import-replay">Importer</button><button data-action="export-replay">Exporter</button></div></section>
    </div>
  </section>`;
}
