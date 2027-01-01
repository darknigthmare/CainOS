# CainOS

CainOS is a retro C&A mainframe-style interactive web app inspired by The Amazing Digital Circus.

## Digital Circus — Encore

CainOS includes **Circus Combat — Encore**, a shared combat application and
standalone game adapted from the real CQC engine of `shadow-codec-ops`.
The playable game version is **0.7.0**. The original GLITCH wardrobe dates from **18 November 2026**. The **24 November 2026** continuation adds ten abstraction fighters, a calm appearance for abstracted Queenie, two original arenas and fifteen illustrated projectile motifs.

- In CainOS: complete the existing first-use calibration, then launch **Circus Combat**.
- Direct game: open **`/combat/`** on the same static server.
- Independent distribution: run **`npm run build:combat`**, then serve **`dist-combat/`**.
- Production tracker: **[DIGITAL_CIRCUS_COMBAT_TRACKER.xlsx](docs/DIGITAL_CIRCUS_COMBAT_TRACKER.xlsx)**.
- Controls, architecture, references and remaining work: **[Digital Circus — Encore](docs/DIGITAL_CIRCUS_ENCORE.md)**.
- General fighting-game guide, contextual decisions and character associations: **[Encore bible index](docs/bible/README.md)**.
- To equip a crossover, open the fighter or opponent’s wardrobe and select **Filtrer les tenues**. Choose the series and **Fusion originale** to see the character’s redesigned body. [Compare the fusion portraits and combat stances](docs/COMBAT_GALERIE_FUSIONS.md) or [browse the GLITCH wardrobe and arena gallery](docs/COMBAT_CROSSOVERS_GLITCH.md).

The campaign catalogue contains **64 fighters, 640 techniques, 35 shared arenas (26 non-crossover and nine crossover), 581 costumes and 184 searchable archive entries**. Fourteen original fighters retain their kits, 40 promoted archive NPCs use the extension kits described below, and ten abstractions have separate simulation bodies and adapted kits. The 64 dedicated stage arrangements reuse shared scenery and are counted separately. Its nine standard modes are joined by nine illustrated crossover visits under **Escales GLITCH**. Those nine crossover arenas are already included in the total of 35. The campaign wardrobe contains **52 archive costumes, 64 additional illustrated Circus appearances / 533 PNGs, and 465 crossovers / 4,036 files**. The original fourteen crossover owners retain all 27 appearances each. Within the earlier 40-NPC extension, Ribbit and Queenie each have all 27 crossover bases across the nine collections. Ribbit's nine earlier families retain eleven drawings each; its eighteen newer families and Queenie's 27 families have their portrait and static stance. Kaufmo now also has all 27 static crossover families. Max has six static families in Murder Drones and Meta Runner; 36 other NPCs still have no crossover wardrobe. Combat techniques, crossover designs and projectile motifs are original fan-game adaptations.

### Sideshow et lieux de la série — 14 décembre 2026

La mini-série **Digital Circus: Sideshow** est prise en compte à partir de **The Train One**, de sa bande-annonce officielle et des produits GLITCH documentés. Les trois lots du 14 décembre ajoutent **32 PNG natifs : douze paires de sélection/poses statiques et huit peintures de lieux**. La continuation C corrige Evil Kinger et Evil Orbsman, ajoute Gangle avec son balai, puis ouvre le bureau présidentiel, le fort de coussins et le canyon sous le pont ferroviaire. Les lots précédents restent conservés.

Le catalogue actuel compte **6 347 images et 103 familles statiques**, dont six familles d'invités. Les apparences par défaut et les alias d'archives d'Evil Jax, Evil Ragatha, Bazooble, Evil Kinger et Evil Orbsman utilisent les paires revues. Les identifiants, kits et catalogues des programmes sauvegardés sont conservés. [Voir les neuf nouveaux dessins, leurs références et leur vérification](docs/art-generation/continuation-20261214-c/README.md), puis les [onze fichiers du lot B](docs/art-generation/continuation-20261214-b/README.md) et le [premier lot Sideshow](docs/art-generation/sideshow-20261214/README.md). Les vues de duel et les parties hors champ restent des adaptations documentées ; aucun épisode inédit n'est inventorié par anticipation.

### Le Grand Duel — sélection de combat

Depuis **Versus CPU** ou **Duel local**, choisis ton artiste, passe sur **Adversaire** ou **Joueur 2** selon le mode, puis ouvre **Choisir l’arène**. Les portraits J1 et adversaire montrent les tenues équipées. Choisis un décor dans la galerie et appuie sur **Lever le rideau**. Tu peux revenir aux artistes et conserver tes choix. En mode Histoire, le premier chapitre fixe le lieu de la rencontre.

| Mode | Distribution | Tenues |
| --- | ---: | ---: |
| Versus CPU, duel local et entraînement | 110, dont 46 invités des archives | 599 |
| Programmes scénarisés, tournoi et défis | 64 | 581 |

Les invités utilisent les dessins des archives et les dix commandes du kit d’exhibition. Cinq invités dont l’archive fournit un buste combattent sous forme de projection sur un moniteur du cirque. Les 170 fiches d’archive associées à un combattant ou à une tenue permettent de l’essayer. Les 14 autres représentent des accessoires, effets et icônes.

L’écran-titre animé reprend Pomni, Caine, Jax et la peinture des terrains du cirque. Les 110 miniatures de personnages et les 35 vignettes de décors proviennent des ressources du jeu. Le réglage **Réduire les mouvements** et la préférence système s’appliquent aux portraits, au décor de l’accueil et aux transitions de sélection.

Le duel utilise toute la surface de jeu. **Échap**, **Start** ou le bouton **Pause** ouvre l’entracte. Dans **Liste des coups**, sélectionne l’un des deux artistes pour consulter ses dix techniques et les commandes correspondantes. Le laboratoire d’entraînement et le tableau du tournoi se trouvent aussi dans la pause de leur mode. Dans CainOS, **Bureau CainOS** suspend le jeu et permet de retrouver le même duel à la réouverture. [Voir un duel local, ouvrir la liste des coups, puis reprendre la partie (vidéo).](docs/verification/arena/Plein-ecran.mp4)

### Pomni, Caine and abstraction focus — 27 November 2026

The focused continuation adds **34 native PNGs**: separate portraits and static
stances for **God Caine — Animatez** and **Evil Pomni — Pendantz**, ten distinct
abstraction projectile motifs serving thirteen existing techniques, and twenty
painted narrative panels across the ten abstraction routes. The current catalogue
contains **6,315 illustrations, 575 costumes, 465 crossovers and 91 static-base
families**. The projectile catalogue contains **33 motifs**. No new animation
cycle, fighter kit, arena identity or combat rule is added.

Evil Pomni's two historical archive IDs now resolve to the same reviewed portrait
and documented identity. The old source images remain preserved. God Caine's
product reference stays distinct from the existing monstrous and Bad End
appearances. The new narrative paintings cover each abstraction route's first
prologue and final epilogue; the other forty panels retain their existing dynamic
compositions. These scenes and combat accessories are original Encore designs.

[Focused delivery, references and galleries](docs/art-generation/focus-20261127/README.md)
link the native-file inventory, runtime checks and workbook evidence. Reference
fidelity is reviewed per design; technical tests do not certify pixel-exact
canonical fidelity.

### Completion of the missing static batch — 27 November 2026

This continuation adds **63 native PNGs**: 21 Kaufmo portrait/stance pairs across
its seven remaining collections, six Max pairs in Murder Drones and Meta Runner,
and nine complete scenic paintings. Together with the previous 16 new PNGs,
these newly generated files cover the earlier **79-file missing scope**. None
of those unavailable old bytes is presented as recovered.

At this intermediate checkpoint, the catalogue contains **6,281 illustrations, 573 costumes and 465
crossovers**, including **89 static-base families**. Thirteen of the 27 shared
arenas now use full paintings; fourteen retain their existing three planes.
The 546-costume prefix, 64 fighter kits, 640 moves and simulation rules remain
preserved. The selection menu also adds independent undo, portrait request
tracking, mirrored-player badges and accessible announcements. Character-specific
entrance/exit gestures remain distinct future artwork in the bible.

See the [completion dossier, galleries and verification scope](docs/art-generation/completion-20261127/README.md).
The tracker and bible record the current additions separately from the historical
results below. Crossovers are original Encore designs, and camera widening or
hidden scenery continuity are documented adaptations. No global canonical 1:1
certification is asserted.

### Two guide extensions and initial production — earlier on 27 November 2026

This historical checkpoint describes the first batch published in `cc972c8`.

The original general guide was already integrated. Both complete user-provided
extensions are now preserved and applied to Encore: **68 sections and 214
requirements across the three documents**, including 38 sections and 114 new
requirements. The [bible index](docs/bible/README.md) links 192 character briefs,
12 proposed duos, eight bonus stages, a five-room exploration hub, and explicit
discovery, ownership, installation and mode contracts. These are documented
designs; new tag mechanics, bonus modes and subscription services are not
implemented. Existing free access is preserved.

Production adds **12 native Kaufmo PNGs** (six separate portrait/stance pairs)
and **four complete scenic paintings**: EXIT offices, the under-map grid, Candy
Canyon's royal court and Spudsy's counter. The game loads these paintings as
single backgrounds, keeps their proportions, and suppresses procedural props
whose coordinates belonged to the previous scenes. A request guard prevents a
late old arena preview from replacing the most recent selection. The offline
catalog contains **6,218 illustrations**. The original 540 costume definitions
and order, 64 fighter definitions, 27 stage identities and simulation rules are
preserved.

See the [dated delivery, visual comparisons and verification scope](docs/art-generation/recovery-20261127/README.md).
The tracker now has **14 sheets**, including **Extensions combat** and **Fiches
extensions**: 38 section rows and 254 detailed briefs. Its 42 formulas are
preserved and recalculated; 93,392 historical cells and 22 final previews were
checked, with only 108 explicitly declared cell changes.
The 79 PNGs mentioned in earlier unpublished work could not be recovered; they
are not counted in this new batch. Official reference traits and original
Encore crossovers remain distinct; technical checks do not certify overall
canonical 1:1 fidelity.

### Fighting-game guide associated with the bible — 25 November 2026

The user-provided general guide now maps **30 sections and 100 requirements**
to the actual Encore runtime, the bible and a new **Guide combat** tracker sheet.
The [64 character associations](docs/bible/ASSOCIATIONS_PERSONNAGES.md) connect
existing kits, story routes, rivals, finales, costumes and projectile motifs.

[La Répétition impossible](docs/bible/CAMPAGNE_GLOBALE.md) is a proposed shared
campaign with three acts, twelve chapters and 36 written scene briefs.
[Six stage links and four boss contracts](docs/bible/ARENES_TRANSITIONS_BOSS.md)
are documented as design work. These proposals are not implemented gameplay.
This pass produces no new images or animations and retains the static-base phase.

The current arena total is corrected to **27, including nine crossovers**;
64 dedicated arrangements remain separate. The prior total of 36 counted the
crossovers twice. The [integration matrix](docs/bible/COMBAT_GAMES_GUIDE_INTEGRATION.md)
and [workbook verification](docs/combat-guide-workbook-verification.json)
distinguish current documentation checks from historical runtime QA.

### Recovered and completed static bases — 25 November 2026

This continuation integrates **72 distinct native PNGs: 43 recovered from the
unfinished authoring checkout and 29 generated to complete the remaining pairs**.
The 32 new selectable appearances each have exactly one portrait and one static
stance; eight existing fighters also receive an individual projectile motif.
No animation cycle or extra action drawing is added.

- Five reference-based appearances: Bunny Jax, Maid Ribbit Pendantz, Ghostly
  with vacuum, Ming with trophy and Disappearing Guy with microphone.
- Queenie's 27 original crossover appearances cover all nine collections,
  with three distinct treatments per universe: clothing homage, resident and
  transformed fusion. The six collections completed here are The Gaslight
  District, Knights of Guinevere, Gameoverse, Lackadaisy, SMG4 and Ultra Jump Mania.
- Dedicated static projectile artwork for Queenie, Ribbit, Kaufmo, Ming,
  Ghostly, Orbsman, Oyster and Abel. Their existing move rules and reflection
  behavior are retained; the catalog now contains 23 motifs.

**469 Node tests pass.** Both normal builds contain all **6,202 illustrations**;
6,274 CainOS files and 6,270 standalone files match their sources by SHA-256.
The current production Canvas review covers all 32 appearances (640 checks,
1,920 draws) and all 23 projectile motifs (46 shots, 44 actual reflections,
90 drawing checks). All 6,134 previously tracked asset files remain unchanged.

See the [dated delivery and evidence](docs/art-generation/base-sprites-20261125-b/README.md),
[32-appearance gallery](docs/art-generation/base-sprites-20261125-b/canvas-all/bases-overview.jpg),
[native PNG inventory](docs/art-generation/base-sprites-20261125-b/asset-inventory.json)
and [remaining-work register](docs/art-generation/base-sprites-20261125-b/remaining-work.md).
The workbook is synchronized with this lot. Native Canvas checks do not certify
browser interaction or canonical pixel-exact fidelity; those limits remain
explicit in the evidence.

### Base sprites only — 24 November 2026

The next pass adds **24 appearances and 48 distinct native PNGs**, exactly one
selection portrait and one stance per appearance. Six reference-based Circus
variants are Contortionist Zooble, Hotdog Cart Abel, Café Jax, Café Caine,
Ribbit-Suit Jax and Cocktail Zooble. The folded body, cart and visible overlaps
remain part of their documented composition; hidden anatomy is not invented.

Ribbit gains three original styles in each of the six remaining collections:
The Gaslight District, Knights of Guinevere, Gameoverse, Lackadaisy, SMG4 and
Ultra Jump Mania. Its nine collections therefore all have their base artwork.
These are original Encore designs, with separate clothing homages, residents
and transformed fusion bodies.

The new families use their own static stance throughout the existing combat
states. They add no action drawings or animation frames. Their geometry remains
fixed while the actor moves and turns. The existing 484-costume prefix, fighter
kits, replays and old presentations are preserved. The current offline pack
contains **6,130 illustrations / 3,414,702,166 bytes**.

The frozen runtime passes **467 Node tests**, with no failures or skipped tests.
Both normal builds pass byte verification: **6,196 files** for the standalone
game and **6,200** for CainOS, each including the same 6,130 illustrations and
64 game files. The native renderer passes **480 state/direction checks** and
1,440 actual drawing calls. All 24 individual review sheets were visually checked.

[Dated report and gallery](docs/COMBAT_BASE_SPRITES_2026-11-24.md),
[48-file native inventory](docs/art-generation/base-sprites-20261124/asset-inventory.json),
[verification](docs/art-generation/base-sprites-20261124/verification.json)
and [remaining work](docs/art-generation/base-sprites-20261124/remaining-work.md)
separate this base-only pass from the earlier action-art work. Official reference
identity and original design remain distinct; general canonical 1:1 fidelity
is not certified.

### Abstractions, projectiles and two original arenas — 24 November 2026

Five existing archive identities become playable: the cellar and aquatic abstractions,
abstracted Jax, abstracted Queenie and abstracted Ribbit. Five further forms are
explicitly **original Encore creations** for Pomni, Ragatha, Gangle, Kinger and Zooble.
Calm Queenie is an appearance of the same fighter. Existing partial-abstraction
outfits retain their owners and kits.

The lot supplies **121 character state PNGs**, **15 projectile PNGs** and **six native
parallax planes** for **Le chapiteau des souvenirs brisés** and **Le seuil de
l’abstraction**. Six published portraits are reused unchanged; the other 136 files
are native additions. Each character appearance has a portrait, stance and nine
action drawings. These are static state illustrations, with procedural presentation;
complete frame-by-frame animation remains separate work.

Three original **Ribbit × Sunset Paradise** outfits add **33 further PNGs**:
Hommage à Meggy, Résidente de Port Aurora and Fusion amphibienne. The complete
lot therefore adds **175 runtime image paths**, including six reused portraits.
That abstraction checkpoint contained **6,082 illustrations**.

The final source passes **461 Node tests, with zero failures or skipped tests**.
Both normal builds pass: the standalone output has **6,147 verified files** and
CainOS has **6,151**, including the same 6,082 illustrations and 63 game files.
Each was compared with its source by SHA-256, with no differences.
[Dated verification](docs/art-generation/abstractions-20261124/verification.json)
separates these checks from native Canvas reviews and the locally blocked browser attempt.

The updated tracker contains **3,739 Production rows, 408 scenarios, 2,499 QA
rows and 170 sources**. Its round trip compared **90,882 cells without
differences**; all 42 formulas were recalculated and 76 final views reviewed.
[Workbook evidence](docs/art-generation/abstractions-20261124/workbook/README.md)
preserves historical identifiers, notes and dated results.

The ten additions also receive ten routes / 60 story tableaux, 30 stage finales,
ten friendship numbers, ten dedicated arrangements and 50 presentation sequences.
The complete roster therefore has **64 routes, 384 tableaux, 192 finales, 64
friendships and 320 presentation sequences**. Historical programmes, costumes and
replays retain their existing catalogues and rules.

[The dated report](docs/encore-abstractions-20261124.md),
[native asset inventory](docs/art-generation/abstractions-20261124/asset-inventory.json)
and [remaining work](docs/art-generation/abstractions-20261124/remaining-work.md)
record the scope and evidence. Canonical identity, archive attribution and original
design are separate statuses. **Canonical or pixel-exact 1:1 fidelity is not certified.**

### Café Ragatha, Café Gangle and Café Zooble — previous continuation

**Three complete outfits and 33 individual native PNGs** extend the wardrobe.
Each has a selection portrait, a stance and nine distinct action drawings.
The large pale-blue apron bows and platform shoes of Ragatha, Gangle's elongated
mask and ribbon limbs, and Zooble's asymmetric limbs distinguish the families
from their older maid or noir appearances. Their existing fighter kits are retained.

**432 tests, both builds and 60 character Canvas drawing checks pass.**
Three further production scenes show the outfits on the softball field, Barnoir
and Undermap. The 33 images match all 66 distribution copies; **5,830 earlier
Encore files** and the complete **477-costume prefix** remain unchanged.
The offline pack contains **5,907 images**. The tracker contains **3,344 Production rows,
2,493 QA rows and 164 sources**, with 83,423 cells compared without differences.

The [dated report](docs/COMBAT_CONTINUATION_C_2026-11-20.md),
[production galleries and evidence](docs/art-generation/continuation-20261120-c/README.md),
[tracker reconciliation](docs/art-generation/continuation-20261120-c/workbook/README.md)
and [remaining-work register](docs/art-generation/continuation-20261120-c/remaining-work.md)
record the exact scope. Local Chromium failed before opening a page, so no browser
interaction success is claimed. Complete animation cycles, obscured references,
**1,074 NPC crossover outfits** and physical-device checks remain open.

### Two Café outfits, Ribbit × Meta Runner and the softball field — previous continuation

**Café Kinger** and **Café Pomni** add two complete Circus appearances. Ribbit gains
three original Meta Runner designs: **Hommage · Tari**, **Analyste de replays**
and the synthetic fusion **Avatar de synchronisation**. Each family has a
selection portrait, a stance and nine distinct action drawings, including its
own heavy: **55 new native character PNGs**. The full 472-costume prefix retains
its order and exact JSON records.

**Le stade de softball** (`softballfield`) becomes the **25th shared Encore arena**,
with three native parallax planes, original audio and restrained ambient motion.
Its scenery follows inspected official episode-five storyboard images; the duel
geometry remains a game adaptation. The field already existed as an exploration
zone in CainOS. This wave adds it to Encore and delivers **58 native PNGs /
55,122,465 bytes** in all.

**431 tests, both builds, 100 character Canvas checks and six stage checks pass.**
The 58 images match all 116 distribution copies, and the 5,772 earlier Encore
files remain unchanged. At that checkpoint the tracker contained **3,308 Production rows, 2,454 QA
rows and 161 sources**, with an **82,697-cell comparison without differences**,
42 formulas preserved and 50 reviewed views.

The [dated wave report](docs/COMBAT_CONTINUATION_B_2026-11-20.md),
[production and verification dossier](docs/art-generation/continuation-20261120-b/README.md)
and [workbook dossier](docs/art-generation/continuation-20261120-b/workbook/README.md)
record the executed checks and their scope. The
[remaining-work register](docs/art-generation/continuation-20261120-b/remaining-work.md)
keeps **1,074 NPC crossover outfits**, obscured canonical references, complete
animation cycles and physical-device testing open. Native stills and Canvas
renderer checks are documented separately from browser interaction.

### Café Ribbit, three NPC crossovers and Barnoir — previous 20 November continuation

**Café Ribbit** joins the Circus wardrobe. Ribbit also receives three distinct
Murder Drones designs: **Hommage · Uzi Doorman**, **Technicienne des conduites**
and the mechanical fusion **Automate amphibien**. Each family has a selection
portrait, a stance and nine individual action drawings, including its own heavy:
**44 new native character PNGs**. Only these three complete NPC crossover families
are exposed; the older 468 costume entries keep their identity and order.

**Le bar des néons** (`barnoir`) adds the episode-five bar as the **24th shared
arena**, with three separate parallax planes. Its neon signs, shelves, counter
and tiled floor are grounded in the inspected reference images; ring geometry,
lighting and original audio are game adaptations. The **47 native PNGs** in this
wave total **59,538,780 bytes**, preserved without retouching or re-encoding.

The dated [wave report](docs/COMBAT_NEXT_WAVE_2026-11-20.md) and
[production galleries](docs/art-generation/next-wave-20261120/README.md) link the
receipts and sources. **80 costume Canvas drawing checks and six Barnoir Canvas
checks passed**. These renderer checks are distinct from browser interaction;
the documented local Chromium attempt stopped before navigation and executed
zero checks. The dated global QA and workbook results belong to the new reports.

The [remaining-work register at that checkpoint](docs/art-generation/next-wave-20261120/remaining-work.md)
keeps Ribbit's other eight crossover collections, the 39 untouched NPC owners,
obscured costume references, full animation cycles and physical-device checks
open. The [workbook update dossier](docs/art-generation/workbook-next-wave-20261120/README.md)
records that checkpoint's reconciliation separately from the historical exports below.

### Four appearances and Undermap — previous 20 November continuation

**Watermelon Gangle, Aqua Blaster Pomni, PTO Caine and Freak Jax** add four complete
appearance families and **44 individual native PNGs**. Each has a selection
portrait, a stance and nine action drawings. The cumulative Circus additions
then contained **39 appearances / 429 PNGs**. Their distinct references and adaptations
are documented in the [continuation report](docs/COMBAT_NEXT_MISSING_2026-11-20.md)
and [four production-render galleries](docs/art-generation/cast-next-missing-20261120/README.md).

**Undermap — Sous la carte** adds the indigo grid room beneath Candy Canyon as
the 23rd shared arena, with three native planes, original audio and restrained
ambient movement. Its [stage report](docs/art-generation/stage-next-missing-20261120/README.md)
records the actual 1672 × 941 output size and the three-camera review. Existing
story routes keep their original 22-stage catalogue; imported programmes retain
their original seeded draw. Independently captured fixtures preserve **54 stories,
270 programme checkpoints and 14 historical replays / 3,682 frames**.

**411 Node tests, both builds and 80 costume Canvas drawing checks passed**.
The 47 new PNGs are copied unchanged into both distributions, and all **5,678**
earlier Encore asset files remain byte-identical. The offline pack contains
**5,769 images**. The earlier local Chromium startup failure is historical;
no successful local browser execution of this batch is claimed.

The [remaining-work register at that checkpoint](docs/art-generation/cast-next-missing-20261120/remaining-work.md)
removes the four completed candidates and the new arena. It retains obscured
costume references, full animation cycles, forty NPC crossover families and
physical-device checks as open work. The [workbook evidence from that checkpoint](docs/art-generation/workbook-next-missing-20261120/README.md)
continues from the reconciled XLSX without replacing historical IDs or notes.
The tracker then contained **3,188 Production rows, 2,335 QA rows and 153 sources**.
Its final export matches **80,346 cells with zero differences**; **42 formulas**,
eleven sheets and ten tables survive recalculation and reimport. All 36 final
review views are checked, including the 44 new drawing rows with their native
dimensions, hashes and receipt links.

### Anime Ribbit and Jax-Suit Ribbit — earlier 20 November continuation

**Two more appearances and 22 separate native PNGs** complete Anime Ribbit and
Jax-Suit Ribbit. Each has a selection portrait, a stance and nine action drawings.
At this checkpoint the Circus additions contained **35 appearances / 385 PNGs**. Both
costumes use Ribbit's existing kit. The official product photos were inspected
and archived before generation; Maid Ribbit remains awaiting a usable view of
the lower costume and feet.

The [Ribbit continuation report](docs/COMBAT_RIBBIT_CONTINUATION_2026-11-20.md)
links the two galleries, native-file receipts and final verification. **405 Node
tests, both builds and 40 production Canvas drawing checks passed**. The 22 images
are copied unchanged into both distributions, and all 5,656 earlier Encore files
remained byte-identical. The offline pack then contained **5,722 images**. Local
Chromium stopped before navigation, so no successful local browser run is claimed.

The recovered ten-appearance batch immediately below is already published in
[PR #7](https://github.com/darknigthmare/CainOS/pull/7) as
[`a5341b8c`](https://github.com/darknigthmare/CainOS/commit/a5341b8cf1ceecc22ccca13ba6b20a9f710bddb0).
The [remaining-work register at that checkpoint](docs/art-generation/cast-ribbit-20261120/remaining-work.md)
supersedes the two Ribbit candidates from its historical register. Static
merchandise-inspired poses remain distinct from complete animation cycles and
episode-by-episode canonical comparison.

The workbook export blocker was resolved in this checkpoint. The
[production tracker](docs/DIGITAL_CIRCUS_COMBAT_TRACKER.xlsx) then reconciled the
six props and all completed appearance waves: **3,134 Production rows, 2,281 QA
rows and 149 sources**. The saved XLSX passed a **79,280-cell comparison with zero
differences**, reimport and recalculation of **42 formulas**, and visual review
of 33 exports. Its eleven sheets, ten native tables, existing IDs and user notes
are preserved. See the [reconciliation evidence](docs/art-generation/workbook-reconciliation-20261120/README.md).

### Ten more illustrated appearances — 20 November continuation

The next recovered batch completes **ten appearances and 110 individual native
PNG drawings**: Jax-Suit Pomni, Noir Ribbit, Kaufmo-Suit Ribbit, Intermission Caine,
Showtime Pomni, Bowling Pin Ragatha, Ringmaster Caine, Strongman Orbsman,
Stagehand Bubble and Bug Tamer Kinger. Every family has one selection portrait,
one stance and nine separate action drawings. At that checkpoint the game contained **33 additional
Circus appearances / 363 native PNGs** across the dated waves.

The preserved native files and recovered generation records are checked before
activation. The portrait of Bowling Pin Ragatha keeps its reviewed left-facing
source direction; her combat poses face right. The existing wardrobe owners,
move sets, profiles and replay rules are retained. These are appearance variants,
not ten new fighter identities.

The [continuation report](docs/COMBAT_CAST_DISCOVERIES_2026-11-20.md) links the
new gallery, per-file provenance, actual checks and remaining candidates. A
previous browser assertion that incorrectly excluded Queenie's already published
abstraction outfit is updated to match the existing catalogue.

The official GLITCH product references identify the costumes; the action poses
are original adaptations for Encore. Canonical scene comparisons and complete
animation cycles remain tracked separately. At that checkpoint the installed
workbook retained its previous revision; the manifests preserved the ten additions
for the reconciliation documented in the latest continuation.

### Nine completed appearances — resumed generation on 20 November

All **63 poses queued in the frozen checkpoint are now generated**. Together with
the 36 preserved drawings, they complete Smiling Tragedy Gangle, the seven partially
abstracting characters (Pomni, Jax, Ragatha, Kinger, Gangle, Zooble and Queenie), and
Zooble's episode-five assembly without sunglasses. Each appearance has its own
selection portrait, stance and nine action drawings: **99 native PNGs newly active**.

The two dated waves now contain **23 complete additional appearances and 253 native
PNGs**. Character art outside the crossovers totals **1,487 files: 1,152 actions,
128 stances and 207 portraits**. The offline pack contains **5,590 images totalling
2,860,106,610 bytes**. Existing kits, simulation identities, profile formats and
replay rules are preserved.

Every accepted PNG is copied byte for byte. The renderer respects the reviewed
direction of each partially abstracting Gangle drawing; its two right-facing poses
and nine left-facing slots share the same costume without transforming source files.
The [resumption report](docs/COMBAT_CAST_RESUMPTION_2026-11-20.md) links the completed
queue, per-image provenance, production-renderer gallery and verification evidence.
The earlier checkpoint remains unchanged as historical evidence. Static fan-game
poses do not establish frame-by-frame animation or canonical episode fidelity.

At that checkpoint the installed workbook was the preserved earlier revision:
the XLSX export memory blocker remained open. The manifest recorded these nine
completed appearances for reconciliation together with the six stage props.

### Six recovered stage props — 20 November continuation

The wharf lamp, castle ticket dispenser, orbital checkpoint, garden turnstile,
jazz microphone and bamboo checkpoint now load in their six existing arenas.
Their **six native PNGs are copied byte for byte** from the recovered source
archive. The orbital pedestal is lowered by 18 pixels to place its base on the
platform. At that checkpoint the offline catalogue contained **5,491 images,
totalling 2,724,652,669 bytes**; the later character resumption is counted above.

The [prop continuation report](docs/COMBAT_PROPS_CONTINUATION_2026-11-20.md)
links the six before/after comparisons, 18 camera checks, 401 passing Node tests
and both successful builds. The new browser failure/recovery/cache scenarios
await a successful browser run for this revision: local Chromium fails before
navigation because socket creation is denied. Separately, the preceding cast
commit's remote CI has now passed, including its browser suite.

The [additional primary-reference audit](docs/art-generation/cast-reference-audit-20261120/audit-report.md)
records nine candidates and nine targeted extracts. It adds no ready appearance
or generation job: hidden joints and feet remain unresolved. The existing
**102 accepted character drawings and 63 then-pending poses** retain their exact
historical checkpoint. The resumption above completes all 63 queued poses.

The [workbook recovery checkpoint](docs/art-generation/workbook-recovery-20261120/README.md)
preserves a complete public model of the eleven sheets. Independent review
matches 78,876 cells and 42 formulas to the prepared cast update. XLSX export
exceeded the memory available at that checkpoint, so the four installed tracker
files remained byte-identical to the previous revision. The saved model covers
the cast pass; later reconciliation is documented in the latest continuation.

### Earlier checkpoint: six completed appearances and nine in preparation

Noir Pomni, Noir Jax, Noir Kinger, Bodyguard Ragatha, Bodyguard Zooble and Bad End
Caine each receive **eleven independent native-alpha PNGs**. These **66 active new
drawings** bring the two dated waves to **14 complete appearances and 154 PNGs**.
Combined character art outside the crossovers totals **1,388 files: 1,071 actions,
119 stances and 198 portraits**.

A further **36 native drawings for nine appearances** are preserved in the PR's
production archive: Zooble's episode-five assembly, Smiling Tragedy Gangle and the
seven partially abstracting characters (Pomni, Jax, Ragatha, Kinger, Gangle, Zooble
and Queenie). **63 action poses remained to generate** when the image service's daily
quota stopped that pass. The incomplete appearances were outside the active wardrobe
and offline pack until the resumption above. The checkpoint retains every completed file, reference and missing
pose prompt; no absent slot is filled by duplicating or transforming another drawing.

Each active appearance retains its fighter's kit and survives profile, campaign and
replay round trips. Episode observations and official merchandise designs are
attributed separately: an Abstraction Animiniz design does not establish an episode
event. The [20 November continuation report](docs/COMBAT_CAST_CONTINUATION_2026-11-20.md)
links both inventories, the visual reviews, verification and exact resumption point.
The 19 November evidence below remains a historical checkpoint.

### Eight additional outfits — 19 November continuation

President Pomni, Beach Pomni, Noir Ragatha, Swimmer Ragatha, Noir Zooble,
Snorkeler Zooble, Beach Jax and Sand Castle Kinger each have **eleven independent native-alpha PNGs**: selection,
stance and nine action poses. Their wardrobe entries include the inspected
official merchandise references. They use the existing fighter's moves and
statistics, and retain the historical atlas, profile and replay identities.
See the [continuation report and visual review](docs/COMBAT_CAST_CONTINUATION_2026-11-19.md).
At that checkpoint, combined character-art coverage reached **1,322 files**; the 378 crossover
costumes remain separately counted. These are static fan-game drawings;
frame-by-frame animation and scene-level canonical comparison remain open.

### Recovered roster and artwork checkpoint — 19 November 2026

The character pass covers the 54 fighters, 51 archive variants and 74 archive-only
cards. Its verified individual-art coverage is **945 action drawings, 105 stances and 184
gallery subjects**. The gallery has 179 cards; three group cards contain separate
individual portraits. See the [character completion report](docs/COMBAT_CHARACTER_COMPLETION_2026-11-19.md)
for the file inventory, actual verification results and remaining series-reference
work. All **1,234 character-art slots are present**. The final local run passed
399 Node tests and built both distributions; native Canvas checked 1,890 action
orientations and 184 portraits. Current browser execution was blocked by the
environment and is not claimed. Static drawings are tracked separately from
full animation cycles.

The 54-fighter roster, story roadmaps, tournament rivals and friendship numbers
now coexist with the illustrated GLITCH wardrobe, visits, campaign panels and
parallax arenas. A promoted NPC does not gain a selectable crossover until its
body has a defined design; the original fourteen keep all 378 published crossover
costumes. Dedicated arrangements reuse shared episode-inspired scenery as
original fan-game compositions.

Version-one programme checkpoints from the 14-fighter and 54-fighter releases
retain their original seeded opponents, stage schedule and tournament simulation.
Their existing results, retries and subsequent encounters survive the merge.
The profile and replay formats remain unchanged. Dedicated arrangements can also
start an arcade, boss, survival or tournament programme and survive a reload.

### Stage endings and arena audio — current catalogue, 24 November 2026

- **192 theatrical endings**: three per fighter, selected after a real final KO.
  They present the already saved result and can be skipped or disabled.
- **Codex gallery**: preview each fighter's endings with their compatible costumes
  from the **508-outfit wardrobe**; pause, resume and replay without altering a
  profile, match or saved replay.
- **27 procedural arena ambience layers** with an independent volume and toggle,
  plus distinct trap and KO cues. Music and ambience remain separate.
- **Six distinct contact sounds** for light, heavy, low, throw, special and super
  hits. Blocking, parry and KO have priority over ordinary contact sounds.
- **Keyboard menus**: arrow keys and Home/End move through card groups; Tab,
  Enter and Space retain native controls. Rebuilt selections and dialogs preserve
  focus. Gamepad menus can open the reference details without getting trapped in
  search inputs; text entry uses the keyboard.
- **Control and gallery repairs**: held-key repetition after pause cannot start
  a ghost attack; player-two Ctrl-dash no longer suppresses either player's
  attacks; Space works on the fight toolbar. Hidden gallery time is discarded,
  and changing reduced motion refreshes even a stationary final frame.
- **Replay compatibility through 0.7**: releases 0.5, 0.6 and 0.7 share simulation
  rules 0.5. Earlier replay rules remain supported.
- **Gloink Queen's original appearance** now shares the existing isolated RGBA
  artwork with her refined costume. The opaque rectangle is removed from combat,
  portraits and the gallery; fighter identity and collision dimensions stay intact.
- **Reproducible CI evidence and delivery**: Node/Chromium verification, gallery
  contact sheets, an updated tracker and a standalone ZIP from the verified runtime.

The original 0.7.0 ending release of **24 October 2026** provided 42 finales for
the fourteen original fighters, 51 archive costumes and 12 arena ambience layers.
It composed the character artwork available at that time and did not produce
dedicated body animation, official voices or a finished professional mix.
The separate **19 November 2026** character pass adds static action
drawings; canonical 1:1 review and full animation remain open. See [the ending catalogue](docs/COMBAT_FINISHERS_0.7.0.md)
and the versioned CI evidence for the exact scope. Historical 0.6 evidence remains
separate from checks rerun on 0.7.

### Visual corrections in 0.6.0

**Twenty costumes now use five new native-alpha sheets.** Six comparisons to
inspected official GLITCH product images address Maid Jax, Work Gangle, Spudsy
Ragatha, Comedy Gangle, Tragedy Gangle and Anime Gangle. Their records explain the
visible changes and retain a partial-comparison label. Fourteen other replacements
repair technical presentation: seven Shadow bodies, three Horror Pomnis, Hunter
Jax, Rhino Gangle, Gloink Queen Scale and Inert Bubble. Dark bodies remain intact,
neighbouring figures and attached backgrounds are excluded, and Bubble has a
translucent centre. Original atlas files and archive identities are preserved.

There are **33 explicit costume rectangles** across the 51 costumes. The former
Gangle palette filter and the three opaque Shadow preservation overrides are no
longer used by those replaced appearances. Their 0.4 reports remain historical
records. See the [current review](docs/combat-costume-review-0.6.0.json),
[art brief](docs/COMBAT_ART_BRIEF_0.6.0.md) and
[twenty-costume sheet](docs/images/costumes-0.6.0.png).

**Three arena backgrounds have been reconstructed**: the residents' hallway with
doors and face medallions, the Spudsy counter and kitchen, and the Candy Kingdom
court. The hallway comparison uses two clearly attributed third-party copies of
pilot imagery; it still awaits confirmation against a primary source. Spudsy and
Candy Kingdom use inspected official imagery. All three remain adapted to a
horizontal fighting arena. Their floor artwork also follows the new composition; the combat plane and
collisions are unchanged. The other nine static backgrounds remain identical. See the [stage review](docs/combat-stage-review-0.6.0.json) and
[before/after sheet](docs/images/encore-stage-comparison-0.6.0.png).

At the earlier 33-appearance checkpoint, the shared fidelity registers contained
**700 records**: 54 fighters, 540 techniques, 22 shared arenas, 51 archive costumes
and 33 additional Circus appearances. The later 25-arena, 42-addition checkpoint
contained **712 such records**. The current registers contain **828 records** across
64 fighters, 640 techniques, 27 shared arenas, 52 archive costumes and 45 additional
Circus appearances, before the separate original crossover designs. They separate technical checks, observed reference
traits, original adaptations and remaining discrepancies. **This release does not
claim complete canonical or pixel-exact 1:1 fidelity.**

### Rival, coupe et feuille de route — historique de l’extension à 14 artistes

**La coupe du cirque** garde son tableau à huit participants et ses trois duels
joués, mais chaque artiste a désormais un **rival attitré**, tiré de sa propre
route narrative. Le rival est placé dans l’autre moitié du tableau : ses
rencontres CPU sont résolues par le scénario, restent étiquetées comme simulations
et il attend en finale. Une défaite du joueur offre la coupe au rival. Une intro
authored (Caine, le rival, l’artiste) précède le premier duel et un couronnement
propre à l’artiste conclut la victoire. Le prix est toujours un rôle dans le
spectacle — jamais une sortie du cirque.

Les quatorze histoires exposent maintenant leur **feuille de route** : intro,
nombre d’adversaires à battre (quatre), chapitre du rival, épilogue verrouillé ou
débloqué. Le bouton **La feuille de route** affiche les quatre chapitres avec leur
adversaire, leur arène et le marqueur ◆ du rival. Aucun nouveau chapitre ni combat
n’est ajouté : ces données sont dérivées des routes existantes.

Les **87 illustrations** de cette extension sont décrites, pas produites : trois
images génériques de coupe, quatorze entrées, quatorze face-à-face de rival,
quatorze couronnements et quarante-deux tableaux d’histoire. Voir le
[brief d’illustrations](docs/COMBAT_TOURNOI_HISTOIRES_ILLUSTRATIONS.md). Les règles
de simulation, les replays, les profils et la version du jeu restent inchangés.

### Stories and saved programmes

The fourteen original routes retain their four encounters each. Together with
the 40 promoted PNJ and ten abstractions, the game now exposes **64 routes,
256 pre-fight scenes and 384 story tableaux**, including prologues and epilogues.
The reader composes existing stage art
and portraits with authored text. Previous, continue, skip and leave controls
work with keyboard navigation and gamepad-back; mobile and reduced-motion
presentation are supported. Endings can be reread after earning them without
granting the reward again. These are scene compositions, not new raster
illustrations or voiced cinematics. See [stories.mjs](combat/stories.mjs),
[story-presentation.mjs](combat/story-presentation.mjs) and the
[story review](docs/combat-story-review-0.6.0.json).

### Extension PNJ — 40 combattants d’archive

Forty archive NPCs with a full-body sprite now own ten techniques, three stage
finales, a four-chapter route, a rival and a tournament entrance/ending:
Queenie, Kaufmo d’avant, Ribbit, Scratch, Wormo, Bizco, Rattie, Spike,
Pink Furry Cyclops, Frowning Yellow Clown, The Oyster, Light Green Bulb Creature,
Abel, Max, Chad, Orbsman, Ming, Martha Mildenhall, Ghostly, Angel,
Disappearing Guy, Committee Member, Shrimp NPC, Chinese Room NPC, Blue AI,
Cookie Butterfly, Gummy Elephant, Giant Centipede, Spudsy Customer, the three
Candy Guards, Gummy Worm, Barrel Monkey, Jeffery, Mildenhall Souls and the four
coloured Mannequins. Their kits are role-based templates adapted for Encore;
their routes and tournament text are generated from one reviewed record per
character. They are original fan-game adaptations, not canonical powers. The
54-fighter checkpoint exposed **162 stage finales** (42 authored, 120 generated for the
promoted PNJ) and **712 fidelity records**, including the then-current 42 additional Circus appearances. At that checkpoint, 74 archive identities
(props, effects, abstractions, humans and unreviewed duplicates) stay
non-playable. See [roster-expansion.mjs](combat/roster-expansion.mjs).

### Presentation coverage established for the earlier 54-fighter roster

All 54 fighters now share the same presentation guarantees, checked by
[tests/combat-roster-completeness.test.mjs](tests/combat-roster-completeness.test.mjs):

- **Dedicated stages**: every artist owns one `home-<id>` arrangement built on
the reviewed scenery of its source episode, offered next to the shared
series and crossover arenas in free modes. The accent changes; the geometry and collision
bounds do not, and no measured canonical set plan is claimed.
- **Shared series arenas** remain common and non-dedicated for the whole roster.
- **Stage finales**: three per fighter (162), chosen from the decisive hit.
- **Friendships**: one `numéro d’amitié` per fighter (54), presented instead of
the finale when the new setting is enabled. The decor is put away and nobody is
left on the floor.
- **Rivals**: each rival is one of its route's four authored chapters, never an
extra opponent, and every one of the 54 resolves to another artist.
- **Story illustrations**: four chapters, three prologue tableaux and three
epilogue tableaux per route, with references and a writing note.

These additions are data and presentation only; the 0.5.0 simulation and replay
rules are unchanged.

The nine modes are CPU versus, local versus, six-match arcade, four-match boss
rush, ten-wave survival, training, six challenges, individual stories and an
eight-participant tournament. The tournament needs three player victories; the
other CPU encounters are explicitly labelled seeded simulations. All five
multi-match programmes save the start of the current encounter. Reloading keeps
earlier victories, rather than a simulation frame in the middle of a duel.

### Training and presentation retained from 0.5.0

The laboratory provides freeze, single-frame advance, ×1/×0.5/×0.25 speed, attack
phases, twelve grouped inputs per player and a facing-relative dummy recording of
up to **600 frames**. Replay it once or in a loop. The six dummy behaviours, free
resource/finale, automatic healing and hitboxes remain independent. Training
awards no progression and does not replace a saved replay.

The original fourteen-fighter 0.5 release introduced five finite procedural
presentations per fighter, for **70 sequences** in that historical review.
Results save immediately; ordinary result presentations last 2.2 seconds. The
new eligible KO endings last 3–4 seconds and can also be skipped. **Twelve stage-specific ambient layers** stay behind actors and above the
floor. The system preference or game setting independently enables reduced motion.
Jax keeps its transparent eight-cell 0.5 sheet; only Pomni and Zooble use the
existing shallow cutout rigs. Dedicated authored combat animation remains open.

### Controls, sound, profiles and replays

Both players can remap keyboard keys with alternatives, conflict checks and
AZERTY/QWERTY labels. Standard gamepads and multitouch controls are supported.
Audio includes **12 original procedural themes and 12 arena ambience layers**,
with separate volumes and distinct trap/KO cues. Music is off by default and
WebAudio waits for a user gesture.

Version-one profiles retain their format. Replays from **0.1.0 through 0.7.0** are
accepted and retain their original version when exported. **0.6.0 and 0.7.0 recordings
use the 0.5.0 simulation rules**: this release changes presentation and content,
with no new balance rules. Older versions keep their original behavior. Tests
retain all 56 frozen legacy CPU traces and verify fourteen 0.5/0.6/0.7 parity traces.
Playback adds no profile result. On different origins, use JSON export/import to
transfer the profile; CainOS and the standalone share storage on the same origin.

### Offline installation

On HTTPS or localhost, choose **Réglages → Télécharger le spectacle** and wait for
the complete illustration count shown by the game. The current file list, byte
count, artwork identity and code build identity are generated in
[offline-manifest.mjs](combat/offline-manifest.mjs). The former 44-sheet pack belongs
to the original October 0.7 release. Use the installed shortcut or
`/combat/index.html?standalone=1` for later offline visits.

Updates are explicitly offered in settings. Unchanged illustrations survive a
code-only update; changed art requires preparing the new pack. Failed or timed-out
installation offers a retry. Clearing illustrations preserves the profile and
controls. The worker covers the combat path, not the CainOS desktop or the
standalone root redirect. Static builds require HTTP; opening files directly with
`file://` is unsupported. Native application packages remain separate work.

## Guided development and input reliability — 29 October 2026

[AGENTS.md](AGENTS.md) and the [gamedev workflow](docs/GAMEDEV_WORKFLOW.md)
map nine selected cross-engine guides to Encore's existing Canvas/ESM runtime.
The upstream router, guides, references and original notices are pinned in
[the provenance manifest](docs/gamedev/manifest.json). They are development
references for this repository; the game keeps its shared runtime and replay rules.

This pass fixes interrupted input: cancelled touch contacts discard their pending
attack without cancelling another finger, two simultaneous controller Start presses
request one pause, and a controller held across an interruption must return to
neutral before driving combat again. Keyboard controls and the other controller
remain available. Normal short taps are preserved.

`npm run qa:gamedev` verifies the reference snapshot and audits the actual image
files against the sprite catalog, frame regions, native transparency and animation
registrations. The asset audit is technical evidence; canonical comparison,
silhouette review and dedicated combat drawings remain separate production work.

The [initial input validation record](docs/gamedev-validation-2026-10-29.json),
[asset report](docs/combat-asset-audit-gamedev-2026-10-29.json) and
[initial gamedev campaign](docs/combat-qa-evidence-gamedev-2026-10-29.json) describe
this pass. The original 0.7 evidence remains a historical record. The reviewed
workbook identifies the exact evidence used for delivery.

## Profile recovery and distinct confirmations — 29 October 2026

This guided follow-up applies `save-systems` and `audio-design` to the shared game.
The first successful profile save and later saves attempt to keep a complete
backup, after the primary write. A present but unreadable primary can recover
from that valid copy without rewriting storage during load. A persistent notice
on Home and Settings offers export or explicit repair; it explains that the copy
may be older. A deleted primary stays deleted, and corrupted cross-tab data cannot
erase an already valid in-memory profile or replace it with an older backup.
A separate notice identifies a retained live session; reward refresh also keeps
its newer progress. Rejected storage writes retain export
access and never claim a successful repair.

There are now **26 original sound motifs**. Escaping a throw has a dedicated cue,
and accepted settings/import/recovery actions and resuming play use a confirmation
cue distinct from selection. Both retain the existing mute, pause, voice limits
and cleanup behavior. Physical-device mixing and dedicated voices remain open.
Profile format v1 and replay rules are unchanged.

## Reinforced cues, archive editing and offline repairs — 29 October 2026

**Settings → Repères renforcés** adds an optional presentation for the shared game.
Circle J1 and diamond J2 labels follow the fighters, including mirror matches and
side changes. Named, patterned health, guard and finale gauges show values in a
separate opaque panel above the arena. Low life, fragile guard and finale readiness
also have text labels. The setting is off by default and stays in version-one
profiles; simulation and replay rules are unchanged.

This is a first focused accessibility slice. It does not certify a global palette,
every color-vision deficiency or screen-reader playability. PRE-12 remains partial
in the tracker, with physical-device and user validation still open.

Archive filtering now preserves the selection inside the search field and respects
navigation away from that screen. Its delayed refresh cannot reopen an abandoned
archive view. Offline preparation invalidates an old completion claim while it
rechecks the pack; a failed repair after cache eviction stays visibly incomplete.
Explicit updates have a bounded handover, one pending operation and listener cleanup
on failure, so an abandoned activation cannot trigger a later reload.

## Development and build

```bash
python3 -m pip install -r scripts/requirements-gamedev.txt
npm ci
npm run dev
npm run build
npm run build:combat
npm run qa
```

The default build includes CainOS, the combat app and the existing cloud-account
runtime. The separate combat build needs no OS runtime. `npm run qa` runs the
CainOS audits, behavioral tests, syntax checks, manifest generation and both builds.
It also runs the selected-guide and asset audits. These development checks use
Python 3.12 and Pillow as pinned in `scripts/requirements-gamedev.txt`; Python
and Pillow are not part of the browser game.

## Verification and tracker

The [current guided-development campaign](docs/combat-qa-evidence-readability-2026-10-29.json)
records the tested commit, actual Node/Chromium results and runtime hashes. The tracker is authored
and checked in the primary spreadsheet runtime. CI packages the standalone only
when that reviewed tracker matches the current game and test hashes; it never
rewrites the workbook.

### Current readability and offline campaign — 29 October 2026

The complete [GitHub Actions campaign](https://github.com/darknigthmare/CainOS/actions/runs/40928776174)
passed **370 Node tests in 27 suites** and **275 Chromium checks in 16 suites**
on source commit `243e87b21b1e9eb8711e2012faf837f5850dae9a`. All 37 runtime
files and all test sources stayed unchanged. This single complete campaign supplies
the **645 current cases**. A separate full local run passed the same 370/275 cases
on identical sources; it is retained as independent confirmation, not added to
the current totals.

The [targeted proof](docs/readability-validation-2026-10-29.json) records optional
player cues, archive focus/navigation, bounded offline activation and honest cache
completion. It includes before/after reproductions, the scoped visual review and
the three intermediate UI test attempts. Its groups overlap the complete campaign.

The tracker was extended on **17 November 2026** for the 40 promoted PNJ. It now
contains **105 features, 2,253 production tasks, 325 scenarios and 2,246 QA rows**,
with **11 sheets and 10 native tables**. The extension adds 40 fighter rows, 400
techniques, 240 scenario rows, 1,560 production rows and six QA findings; the
summary formulas point to the new ranges but were not recalculated because the
primary spreadsheet runtime is unavailable here. Excel recalculates them on open.
The previous 0.7 workbook remains the last certified recalculation: **39 formulas**
checked through export/reimport, with **10 sheets and 9 native tables** retained. The independent comparison covers
39,742 original cells: 625 expected data updates, with no unplanned value/formula
changes or original style changes. A second isolated generation adds no rows,
changes no tracked cells and preserves the tracking JSON byte for byte. Its XLSX
has identical values, formulas, resolved styles and table metadata; binary identity
of reserialized XLSX files is not claimed.

The [extension QA evidence](docs/combat-qa-evidence-expansion-0.7.0.json) records
the 372/372 Node run, `npm run qa`, the browser roster check and the checks that
were not executed. The 40 new fidelity records remain marked « Épisode à revoir »
until their proportions are compared with primary shots.

Each of those 40 records now carries its own atlas review: sheet, grid cell,
extracted size, visible traits, framing defects and identity notes, collected in the
[sprite review](docs/combat-expansion-sprite-review-0.7.0.json) and checked against
the [contact sheet](docs/images/expansion-sprites-review-0.7.0.png). The seven
official stills consulted show none of these background NPCs, so no record was
upgraded; the review instead records 35 concrete issues, including 16 cells that
keep a neighbour's fragment and 9 episode attributions that contradict the generated
route. No sprite was modified.

See the [delivery review](docs/COMBAT_READABILITY_2026-10-29.md),
[workbook verification](docs/combat-workbook-verification.json) and
[independent preservation review](docs/combat-workbook-readability-review-2026-10-29.json).
The previous complete campaigns below remain historical records.

### Historical audio and profile campaign — 29 October 2026

The complete [GitHub Actions campaign](https://github.com/darknigthmare/CainOS/actions/runs/40898388692)
passed **356 Node tests in 26 suites** and **259 Chromium checks in 15 suites**
on source commit `d1160465a6c980733df20a207b22a4c7a49e1240`.
The runtime and test hashes matched the checkout reviewed for that delivery.
This single complete campaign supplied its case rows; local and remote results
were not combined.

The [targeted validation](docs/gamedev-followup-validation-2026-10-29.json)
records 40 audio unit cases, 27 audio browser checks, 63 profile/progression unit
cases and 19 recovery browser checks. These groups are included in the 356/259
totals. They cover distinct finite sound motifs, unsuccessful writes, explicit
deletion, startup recovery, preserved live progress, export and both game entries.

An independent local attempt encountered three timeouts (CainOS iframe, gallery
navigation and the progression process) and was stopped after the complete Actions
run succeeded on identical source and test hashes. Its partial report and failures
are preserved in `retryHistory`, outside the final totals. Their exact cause
is not established. An earlier intermediate-code attempt was also stopped
after reproducing the stale-backup rollback, which is fixed in the tested commit.

The tracker accompanying that campaign contained **105 features, 689 production tasks, 85 scenarios
and 2,206 QA rows**. It retained all 1,587 earlier QA rows and added the 615 cases
from that campaign plus four overlapping targeted checks. Its recorded statuses were:
2,202 passed, three not executed and one awaiting verification; the QA row count
is not an independent-test total. Production had 394 implemented, 281 partial
and 14 planned tasks. The audio feature remains partial while physical mixing
and voice work are still open.

All **39 formulas** were recalculated and checked without errors. Export and
reimport preserve **10 sheets, 9 native tables**, existing styles, row identities
and notes. Longer entries receive documented row-height adjustments.
See the [follow-up workbook review](docs/COMBAT_GAMEDEV_FOLLOWUP_2026-10-29.md)
for that delivery’s reviewed tracking data, preserved history and remaining
manual work.

### Historical gamedev input campaign — 29 October 2026

The initial gamedev campaign passed **340 Node tests in 25 suites** and
**240 Chromium checks in 14 suites**, on source commit
`6a80d1e5b25e74aa1b6012ff6b37e83cf25dd492`. Its 11 input unit cases and six browser input
checks are included in those totals. Runtime and test source hashes stayed unchanged.
The evidence retains the initial missing-build failure and the successful 15-check
progression rerun in `retryHistory`; each final case is counted once.

The technical asset audit passed for **44 PNGs, 235 unique source regions,
56 animation cells and 77 native-alpha references**, with zero violations.
The selected-guide audit verified **35 original files and 40 local links**.

The tracker for that input campaign contained **10 sheets, 9 native tables,
105 features, 686 production tasks, 85 scenarios and 1,587 QA rows**.
Those rows preserve 1,003 historical/review entries, record the
580 cases from that full campaign and add 4 targeted checks. The targeted checks
partly overlap the full campaign; QA row counts are not independent test totals.
All **39 formulas** were recalculated and checked with zero formula errors.
Native tables, existing row identities, notes and layout were preserved through export
and reimport. See the [workbook verification](docs/combat-workbook-verification.json).

### Historical 0.7 campaign

The original [0.7 campaign](docs/combat-qa-evidence-0.7.0.json) passed
**313 Node tests in 22 suites** and **238 Chromium
checks in 14 suites**, on source commit
`1073ce21525c771f598b56d7452eaeceb2ed9178`. Game and test files stayed unchanged
during execution. Browser coverage includes 100 ending/gallery checks, 22 audio
checks, 28 keyboard/accessibility checks, four input regressions and fourteen
complete roster duels. These are parts of the 238-check total, not extra tests.

The tracker accompanying that campaign contained **10 sheets, 9 native tables,
102 features, 683 production tasks, 85 scenarios and 1,003 QA rows**. Its 551
automated cases were separate from 452 retained historical/review rows. The
combined QA statuses were
999 passed, zero failed, three not executed and one awaiting verification.
All **39 formulas** were recalculated and checked. A separate sorted workbook
fixture preserved ten notes across eight sheets, including two relative formulas,
zero, false, literal `=` text and a custom row height; fixture notes are not shipped.

### Historical 0.6 campaign

The following totals describe the earlier 0.6 campaign.

The 0.6.0 evidence records **260 passing Node tests in 17 suites** and
**154 passing Chromium checks in 18 suites**. All fourteen pre-existing
browser suites were rerun on the new runtime, alongside costume refinements,
scenery, story presentation and complete roster duels. The evidence separates
actual played UI flows from rendering fixtures and deterministic simulations.
See [combat-qa-evidence.json](docs/combat-qa-evidence.json).

After PR review, Work Gangle’s identity description was corrected to match its
smiling, toothed mask. The final text correction was checked with **26 existing
Node cases**, **5 focused wardrobe checks** and **11 repeated offline checks**,
plus both rebuilt distributions. These are recorded separately from the full
260/154 baseline campaign; the entire campaign was not rerun for this text-only
change. The five image sheets and all other costume identity records are unchanged.

The historical 0.6 tracker contained **10 sheets, 9 tables, 101 features, 632 production tasks,
85 scenarios and 452 QA rows**. Its QA section included the 260 Node cases,
154 browser checks and 38 review objectives; overlapping objectives are not
additional independent tests. Its historical statuses were **447 passed,
1 awaiting verification and 4 not executed**. Canonical comparison and physical
device checks remain visible.

Workbook publication prepares all four current outputs and all prior-content backups
before replacement. On a caught publication error, it restores each old file or
its prior absence. Failed restoration retains recovery files and a lock rather
than deleting the backups. Eleven filesystem tests cover fault injection and
rollback. Notes survive by sheet and ID after sorting, including formula notes,
literal `=`, zero and false. Publication is not a simultaneous multi-file atomic
read or a guaranteed sudden-crash recovery. See
[COMBAT_WORKBOOK_PUBLICATION.md](docs/COMBAT_WORKBOOK_PUBLICATION.md).

Remaining production includes dedicated combat drawings, full canonical art
comparison, final sound mixing and voice work, competitive balance, networking,
tag/assists, cooperation, episode campaigns, combat cloud sync and native packages.
Physical-phone, two-physical-gamepad, screen-reader and low-end hardware
checks remain separate from the automated keyboard and virtual-gamepad coverage.
