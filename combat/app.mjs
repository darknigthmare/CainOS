import { marqueeHome } from './marquee.mjs';
import { CROSSOVER_VISITS, visitCostumes, visitIllustration } from './crossover-visits.mjs';
import { CROSSOVER_SERIES, CROSSOVER_STYLES, crossoverStylesFor, matchesCostumeFilter } from './crossovers.mjs';
import { FIGHTERS, STAGES, ALL_STAGES, COSTUMES, COMBAT_FIGHTERS, COMBAT_COSTUMES, archiveCombatAppearance, ARCHIVE, MOVE_SLOTS, SLOT_LABELS, equipCostume as costume, getFighter, getReplayFighter, getStage, getDedicatedStage } from './data.mjs';
import { rosterForMode, costumesForMode } from './data.mjs';
import { paintRosterThumbnail } from './selection-thumbnails.mjs';
import { ART_FILES } from './offline-manifest.mjs';
import { continuationCArchiveIllustrationOverride, continuationCIdentityName } from './continuation-base-content-20261214-c.mjs';
import { getFidelitySources, getIllustratedFighterFidelity } from './fidelity.mjs';
import { CombatEngine, FIXED_DT } from './engine.mjs';
import { CombatRenderer, drawPortrait } from './render.mjs';
import { archiveSelectionParts, warmCombatPoses } from './illustrations.mjs';
import { InputController } from './input.mjs';
import { BINDING_ACTIONS, DEFAULT_BINDINGS, rebindAction, formatBinding, keyLabel } from './bindings.mjs';
import { createProgram, programEncounter, programTournamentRival, recordProgramResult, retryProgram } from './progression.mjs';
import { STORY_NOTICE, getStoryRoute, getStoryEnding, getStoryBrief, getStoryRival } from './stories.mjs';
import { createStoryPresentation, stepStoryPresentation, skipStoryPresentation, storyPresentationMarkup, paintStoryPresentation } from './story-presentation.mjs';
import { TOURNAMENT_NOTICE, getTournamentLore } from './tournament-lore.mjs';
import { CombatAudio, selectCombatCue } from './audio.mjs';
import { menuItems, rememberFocus, restoreFocus, moveMenuFocus, navigateKeyboardGroup } from './menu-navigation.mjs';
import { SelectionPresentation, selectionPortraitStatus } from './selection-presentation.mjs';
import { FINISHER_CATALOG, FINISHER_NOTICE } from './finisher-catalog.mjs';
import { selectMatchFinisher, selectMatchFriendship } from './finishers.mjs';
import { loadFinisherBackdrop } from './render-finishers.mjs';
import { FinisherGallery } from './finisher-gallery.mjs';
import { TrainingLab } from './training.mjs';
import { fighterReadout, fighterMarkers } from './readability.mjs';
import { OfflineGame } from './offline.mjs';
import { GAME_VERSION, REPLAY_VERSIONS, replayRulesVersion, SAVE_KEY, REPLAY_KEY, MODES, CHALLENGES, readProfileState, saveProfile, validateProfile, cleanSettings, appendReplayFrame, validateReplay, replayInputs, createMatchStats, collectMatchStats, challengeProgress } from './session.mjs';

const $ = selector => document.querySelector(selector);
const main = $('#main'), modal = $('#modal');
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const number = value => Math.round(Number(value) || 0).toLocaleString('fr-FR');
const publishedArt = new Set(ART_FILES);
function appearanceName(appearance) {
  return continuationCIdentityName(appearance?.costume || appearance?.id, publishedArt) || appearance?.name || '';
}
function appearanceSearchText(appearance) {
  // Keep old names and IDs searchable while exposing the reviewed identity.
  return [appearanceName(appearance), appearance?.name, appearance?.id].filter(Boolean).join(' ');
}
const embedded = new URLSearchParams(location.search).get('embedded') === '1' && window.parent !== window;
const reducedMotionPreference = matchMedia('(prefers-reduced-motion: reduce)');
let storage;
try { storage = localStorage; } catch { storage = { getItem: () => null, setItem: () => { throw new Error('Stockage indisponible'); } }; }
const initialProfile = readProfileState(storage);
let profile = initialProfile.profile;
let profileRecovered = initialProfile.source === 'backup' ? 'backup' : null;
let profileDirty = false;
let screen = 'home', active = null, selection = { mode:'versus', fighters:['pomni','jax'], side:0, stage:STAGES[0].id, variants:['',''], challenge:CHALLENGES[0].id };
const selectionChoices = () => selection.fighters.map((fighterId, side) => ({ fighterId, variantId: selection.variants[side] }));
const selectionPresentation = new SelectionPresentation(selectionChoices());
let codexId = 'pomni', archiveQuery = '', archivePage = 0, archiveFilter = 'all', previousTime = 0, accumulator = 0, toastTimer, searchTimer;
let currentObserver, bindingCapture = null, osVisible = true, storyReader = null, finisherGallery = null, dialogReturnFocus = null;
const PROGRAM_MODES = ['arcade', 'boss', 'survival', 'story', 'tournament'];
const audio = new CombatAudio({ getSettings: () => profile.settings });
const offline = new OfflineGame(() => updateOfflinePanel());
document.body.classList.toggle('embedded', embedded);
document.querySelector('.game-dock [data-action="return-os"]').hidden = !embedded;
$('#os-link').hidden = embedded || new URLSearchParams(location.search).get('standalone') === '1';
const controls = new InputController({ enabled: () => !!active && screen === 'fight' && !modal.open && !active.finished, getBindings: () => profile.settings.bindings, onPause: () => pauseGame(), onHelp: () => showControls(), onNavigate: action => navigateMenu(action) });
const binding = (action, player = 0) => formatBinding(profile.settings.bindings, player, action, profile.settings.layout);
function moveLabel(slot, player = 0) {
  const special = binding('special',player), down = binding('down',player);
  return ({ low: down + ' + ' + binding('light',player), specialDown: down + ' + ' + special, specialForward: 'Avant + ' + special, specialBack: 'Arrière + ' + special })[slot] || binding(slot,player);
}

function toast(message) {
  const element = $('#toast'); element.textContent = message; element.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { element.hidden = true; }, 5000);
}
function profileRecoveryMarkup() {
  if (!profileRecovered) return '';
  const fromBackup = profileRecovered === 'backup';
  const label = fromBackup ? 'TON PROFIL A ÉTÉ RÉCUPÉRÉ' : 'TA SESSION EST CONSERVÉE';
  const heading = fromBackup ? 'Une copie de secours est disponible.' : 'Ton profil reste disponible.';
  const message = fromBackup ? 'La sauvegarde principale est illisible. Cette copie valide peut être plus ancienne : vérifie ton palmarès et ton parcours avant de la conserver.' : 'La sauvegarde locale est illisible ou inaccessible. Le profil de cette session reste en mémoire. Exporte-le ou conserve-le pour protéger ta progression.';
  return `<aside class="profile-recovery" data-profile-recovery data-recovery-source="${profileRecovered}" aria-labelledby="profile-recovery-title"><div><span class="ticket-label">${label}</span><h2 id="profile-recovery-title">${heading}</h2><p role="status">${message}</p></div><div class="modal-actions"><button class="primary" data-action="save-recovered-profile">Conserver ce profil</button><button class="secondary" data-action="export-profile">Exporter une copie</button></div></aside>`;
}
function persist() {
  profileDirty = !saveProfile(storage, profile);
  if (profileDirty) toast('Stockage local indisponible. Exporte ta sauvegarde pour la conserver.');
  else {
    profileRecovered = null;
    document.querySelectorAll('[data-profile-recovery]').forEach(element => element.remove());
  }
  return !profileDirty;
}
function refreshStoredProfile() {
  // Keep unsaved results in memory when storage is denied, full or inaccessible.
  if (profileDirty) return;
  const latest = readProfileState(storage);
  // Only the primary is newer authoritative storage. A fallback can be older
  // than this live session when its last duplication was refused by quota.
  if (latest.source !== 'primary') {
    if (['backup', 'invalid', 'unavailable'].includes(latest.source)) profileRecovered ||= 'memory';
    return;
  }
  latest.profile.settings = profile.settings;
  profile = latest.profile;
  profileRecovered = null;
}
function applySettings() {
  document.body.classList.toggle('reduced-motion', profile.settings.reducedMotion);
  document.body.classList.toggle('enhanced-readability', profile.settings.enhancedReadability);
  if (active) active.showHitboxes = profile.settings.hitboxes;
  syncAudio();
}
function syncAudio() {
  audio.setTheme(active && screen === 'fight' ? (active.stage.theme || active.stage.id) : 'menu');
  audio.setPaused(document.hidden || !osVisible || !!(active && screen === 'fight' && active.engine.paused && !active.finished));
}
function sound(kind) { audio.play(kind); }
function confirmAction() { void audio.unlock().then(() => sound('confirm')); }
function prepareMenuGroups(scope) {
  scope.querySelectorAll('.modes-grid,.roster,.stages,.pick-side,.codex-list,.finale-choices,.challenge-list').forEach(group => { group.dataset.menuGroup = ''; });
  scope.querySelectorAll('[data-side]').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.side) === selection.side)));
  scope.querySelectorAll('[data-codex]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.codex === codexId)));
}
const fullscreenSupported = Boolean(document.fullscreenEnabled || document.webkitFullscreenEnabled);
function updateFullscreenControls() {
  const expanded = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
  for (const button of document.querySelectorAll('[data-action="fullscreen"]')) {
    button.hidden = !fullscreenSupported;
    button.setAttribute('aria-pressed', String(expanded));
    button.textContent = expanded ? 'Quitter le plein écran' : 'Plein écran';
  }
}
async function toggleGameFullscreen() {
  const root = document.documentElement;
  try {
    if (document.fullscreenElement || document.webkitFullscreenElement) {
      await (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    } else {
      await (root.requestFullscreen || root.webkitRequestFullscreen).call(root);
    }
  } catch { toast('Le navigateur conserve l’affichage actuel.'); }
  updateFullscreenControls();
}
document.addEventListener('fullscreenchange', updateFullscreenControls);
document.addEventListener('webkitfullscreenchange', updateFullscreenControls);
updateFullscreenControls();

function setScreen(next) {
  if (next !== 'archives') { clearTimeout(searchTimer); searchTimer = null; }
  if (screen === 'select' && next !== 'select') { resetSelectionPresentation(); stageProjector = null; }
  const changed = screen !== next;
  const previousFocus = changed ? null : rememberFocus(main);
  screen = next; currentObserver?.disconnect();
  document.body.dataset.screen = next;
  main.classList.toggle('combat-main', next === 'fight');
  document.querySelectorAll('.masthead [data-nav]').forEach(button => {
    const selected = button.dataset.nav === next || button.dataset.nav === 'home' && ['select','fight','challenges','visits'].includes(next);
    button.classList.toggle('active', selected);
    if (selected) button.setAttribute('aria-current', 'page'); else button.removeAttribute('aria-current');
  });
  if (changed) main.scrollTop = 0;
  if (next !== 'fight') queueMicrotask(() => {
    if (screen !== next) return;
    prepareMenuGroups(main);
    if (modal.open) return;
    if (changed || previousFocus && !restoreFocus(previousFocus, main)) main.focus({ preventScroll: true });
  });
  syncAudio();
}
function showDialog(content, { story = false, finale = false, pauseView = '' } = {}) {
  const wasOpen = modal.open;
  if (pauseView) modal.dataset.pauseView = pauseView; else delete modal.dataset.pauseView;
  const previousFocus = wasOpen ? rememberFocus(modal) : null;
  if (!wasOpen) dialogReturnFocus = rememberFocus(document);
  finisherGallery?.dispose(); finisherGallery = null;
  modal.classList.toggle('finisher-preview-dialog', finale);
  modal.classList.remove('wardrobe-dialog'); modal.classList.toggle('story-reader', story);
  if (!story) storyReader = null;
  $('#modal-content').innerHTML = content;
  updateFullscreenControls();
  prepareMenuGroups(modal);
  if (!wasOpen) modal.showModal();
  else if (!restoreFocus(previousFocus, modal)) menuItems(modal)[0]?.focus();
  syncAudio();
}
function closeDialog() {
  const wasOpen = modal.open;
  finisherGallery?.dispose(); finisherGallery = null; modal.classList.remove('finisher-preview-dialog');
  bindingCapture = null; storyReader = null; modal.classList.remove('wardrobe-dialog', 'story-reader');
  modal.close(); delete modal.dataset.pauseView;
  if (wasOpen) restoreFocus(dialogReturnFocus, document);
  dialogReturnFocus = null;
}
function title(eyebrow, heading, description='') { return `<div class="page-title"><span class="ticket-label">${escapeHTML(eyebrow)}</span><h1>${escapeHTML(heading)}</h1>${description ? `<p>${escapeHTML(description)}</p>` : ''}</div>`; }
async function paintPortrait(canvas) {
  const id = canvas.dataset.portrait;
  const fighter = archiveCombatAppearance(id) || ARCHIVE.find(item => item.id === id);
  if (!fighter) return;
  const selected = screen === 'select' && canvas.closest('[data-selection-artist]');
  const side = selected ? Number(selected.dataset.selectionArtist) : null;
  const choice = selected ? { fighterId: fighter.fighterId || fighter.id, variantId: fighter.fighterId ? fighter.id : '' } : null;
  const request = selected ? selectionPresentation.beginPortrait(side, choice) : null;
  if (request !== null) updateSelectionPortraitStatus(side);
  let available = false;
  try {
    available = await drawPortrait(canvas, fighter, { selection: ['select', 'stage', 'home', 'archives'].includes(screen) || (screen === 'codex' && fighter.id === 'max') });
    if (!available) throw new Error('Portrait indisponible');
  } catch { canvas.setAttribute('aria-label', `${appearanceName(fighter)} — illustration indisponible`); }
  if (selected && canvas.isConnected && screen === 'select' && selectionPresentation.finishPortrait(side, request, available)) updateSelectionPortraitStatus(side);
}
function portraits() {
  const nodes = main.querySelectorAll('canvas[data-portrait]');
  const load = async canvas => {
    if (canvas.closest('.fighter-card') && await paintRosterThumbnail(canvas, canvas.dataset.portrait)) return;
    if (canvas.isConnected) await paintPortrait(canvas);
  };
  if ('IntersectionObserver' in window) {
    currentObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { load(entry.target); currentObserver.unobserve(entry.target); } }), { rootMargin:'160px' });
    nodes.forEach(node => currentObserver.observe(node));
  } else nodes.forEach(load);
}
function portraitMarkup(id, className='', width=200, height=230) {
  const appearance = rosterForMode('training').find(f=>f.id===id) || ARCHIVE.find(f=>f.id===id) || costumesForMode('training').find(f=>f.id===id);
  return `<canvas class="${className}" width="${width}" height="${height}" data-portrait="${escapeHTML(id)}" role="img" aria-label="${escapeHTML(appearanceName(appearance) || id)}"></canvas>`;
}

function archivePortraitMarkup(item) {
  const parts = archiveSelectionParts(item.id);
  if (!parts.length) return portraitMarkup(item.id);
  return `<div class="archive-portrait-parts">${parts.map(part => `<figure><img src="${escapeHTML(part.src)}" alt="${escapeHTML(part.label)}" width="100" height="180" loading="lazy" decoding="async"><figcaption>${escapeHTML(part.label)}</figcaption></figure>`).join('')}</div>`;
}

function renderHome() {
  const focusMode = screen !== 'home' || document.activeElement === document.body;
  active = null; controls.clear(); setScreen('home');
  main.innerHTML = marqueeHome({
    modes: MODES, fighters: COMBAT_FIGHTERS.length, stages: STAGES.length,
    recovery: profileRecoveryMarkup(), checkpoint: checkpointBanner()
  });
  if (focusMode) queueMicrotask(() => {
    if (screen === 'home' && !modal.open) main.querySelector('.program-option')?.focus({ preventScroll: true });
  });
}
function highlightMode(event) {
  const option = event.target.closest?.('.program-option');
  if (!option || option.classList.contains('current-mode')) return;
  const mode = MODES.find(item => item.id === option.dataset.mode);
  if (!mode) return;
  main.querySelector('.current-mode')?.classList.remove('current-mode');
  option.classList.add('current-mode');
  main.querySelector('.lobby-bill h2').textContent = mode.name;
  main.querySelector('.lobby-bill p').textContent = mode.description;
}
main.addEventListener('focusin', highlightMode);
main.addEventListener('pointerover', highlightMode);
function renderVisits(world = CROSSOVER_VISITS[0].world) {
  const visit = CROSSOVER_VISITS.find(entry => entry.world === world);
  if (!visit) return;
  closeDialog(); active = null; controls.clear(); setScreen('visits');
  const label = id => CROSSOVER_SERIES.find(series => series.id === id).name;
  const buttons = CROSSOVER_VISITS.map(entry => `<button type="button" class="secondary" data-visit="${entry.world}" aria-pressed="${entry === visit}">${escapeHTML(label(entry.world))}</button>`).join('');
  const names = visit.fighters.map(id => getFighter(id).name).join(' / ');
  main.innerHTML = `${title('RENCONTRES INVITÉES', 'Escales GLITCH', 'Choisis une escale et joue son duel pour découvrir l’épilogue.')}<div class="visits-layout"><div class="visits-menu" data-menu-group role="group" aria-label="Choisir un univers">${buttons}</div><section class="visit-card" aria-labelledby="visit-title"><img class="visit-art" src="${visitIllustration(world, 'intro')}" alt="Prologue illustré de ${escapeHTML(visit.title)}"><div class="visit-copy"><span class="eyebrow">${escapeHTML(getStage(visit.stage).name)}</span><h2 id="visit-title">${escapeHTML(visit.title)}</h2><p>${escapeHTML(visit.intro)}</p><p class="small-note">${escapeHTML(names)} · Rencontre originale d’Encore</p><button class="primary" data-play-visit="${world}">Jouer le duel</button></div></section></div>`;
}

function playVisit(world) {
  const visit = CROSSOVER_VISITS.find(entry => entry.world === world);
  if (!visit) return;
  selection = { ...selection, mode: 'versus', side: 0, fighters: [...visit.fighters], variants: visitCostumes(visit), stage: visit.stage };
  return startMatch({ mode: 'versus', visit });
}

function chooseMode(mode) {
  if (!MODES.some(m=>m.id===mode)) return;
  selection.mode = mode; selection.side = 0;
  const roster = rosterForMode(mode);
  for (const [side, id] of selection.fighters.entries()) {
    if (!roster.some(item => item.id === id)) selection.fighters[side] = roster[side].id;
    if (!costumesForMode(mode).some(item => item.fighterId === selection.fighters[side] && item.id === selection.variants[side])) selection.variants[side] = '';
  }
  resetSelectionPresentation();
  if (mode === 'challenge') renderChallenges(); else renderSelect();
}
function renderChallenges() {
  setScreen('challenges');
  main.innerHTML = `${title('LES DÉFIS DE CAINE','Une petite démonstration ?','Chaque défi est un exercice indépendant de 60 secondes. Toutes les techniques restent disponibles dès le départ.')}<div class="challenge-list">${CHALLENGES.map((c,i)=>`<button class="challenge-card" data-challenge="${c.id}"><span class="eyebrow">EXERCICE 0${i+1}</span><h3>${c.name}</h3><p>${c.text}</p><span class="badge ${profile.challenges.includes(c.id)?'success':''}">${profile.challenges.includes(c.id)?'✦ RÉUSSI':'ENTRER EN PISTE ↗'}</span></button>`).join('')}</div>`;
}
const singleSelection = () => [...PROGRAM_MODES, 'challenge'].includes(selection.mode);
const searchText = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

function selectionHeading(mode, stageStep) {
  const steps = ['Artistes', 'Arène', 'Combat'];
  return `<header class="show-heading"><div><span class="show-mode">${escapeHTML(mode.name)}</span><h1>${stageStep ? 'L’arène' : 'Les artistes'}<span aria-hidden="true">.</span></h1></div>
    <ol class="show-steps" aria-label="Préparation du combat">${steps.map((label, i) => `<li ${i === Number(stageStep) ? 'aria-current="step"' : ''}><span>${i + 1}</span>${label}</li>`).join('')}</ol></header>`;
}
function rosterChips(fighterId) {
  return (selection.fighters[0] === fighterId ? '<span class="fighter-chip">J1</span>' : '')
    + (!singleSelection() && selection.fighters[1] === fighterId ? `<span class="fighter-chip p2">${selection.mode === 'local' ? 'J2' : selection.mode === 'training' ? 'MAN.' : 'CPU'}</span>` : '');
}
function rosterCard(fighter) {
  return `<button class="fighter-card" data-fighter="${fighter.id}" data-search="${escapeHTML(searchText(appearanceSearchText(fighter)))}" style="--fighter-color:${fighter.color}" aria-label="Choisir ${escapeHTML(appearanceName(fighter))}">
    ${portraitMarkup(fighter.id, '', 96, 100)}<strong>${escapeHTML(appearanceName(fighter))}</strong><span class="fighter-chips">${rosterChips(fighter.id)}</span></button>`;
}
function selectionWardrobe(side) {
  const fighter = getFighter(selection.fighters[side]);
  return costumePicker(fighter, 'variant-' + side, 'Tenue · ' + selectionSideName(side), selection.variants[side]);
}
function programBill(mode) {
  const challenge = CHALLENGES.find(item => item.id === selection.challenge);
  const story = selection.mode === 'story' && getStoryRoute(selection.fighters[0]);
  const heading = selection.mode === 'challenge' ? challenge.name : story ? story.title : mode.name;
  const description = selection.mode === 'challenge' ? challenge.text : story ? story.intro : mode.description;
  return `<div class="selection-program"><span class="eyebrow">${escapeHTML(mode.label)}</span><h3>${escapeHTML(heading)}</h3><p>${escapeHTML(description)}</p></div>`;
}
function renderSelect(focusSelector) {
  stageProjector = null;
  const entering = screen !== 'select';
  selectionPresentation.reconcile(selectionChoices());
  setScreen('select');
  const mode = MODES.find(item => item.id === selection.mode);
  const roster = rosterForMode(mode.id);
  const single = singleSelection();
  main.innerHTML = `<section class="selection-show" data-selection-step="fighters">${selectionHeading(mode, false)}
    <div class="selection-summary">${selectionArtist(0)}<div class="selection-vs" aria-hidden="true">${single ? '✦' : 'VS'}</div>${single ? programBill(mode) : selectionArtist(1)}</div>
    <div class="pick-header"><div class="pick-side" role="group" aria-label="Choix du joueur"><button data-side="0">Joueur 1</button>${single ? '' : `<button data-side="1">${selectionSideName(1)}</button>`}</div>
      <label class="roster-search"><span aria-hidden="true">⌕</span><input type="search" id="roster-search" placeholder="Chercher un artiste" aria-label="Chercher un artiste"></label>
      <span class="roster-count" role="status"></span></div>
    <div class="roster" role="group" aria-label="Artistes jouables">${roster.map(rosterCard).join('')}</div>
    <div class="show-wardrobes">${selectionWardrobe(0)}${single ? '' : selectionWardrobe(1)}</div>
    ${selection.mode === 'story' ? storyLibraryMarkup(selection.fighters[0]) : ''}
    <div class="show-actions"><button class="text-button" data-action="${selection.mode === 'challenge' ? 'challenges' : 'home'}">← ${selection.mode === 'challenge' ? 'Les défis' : 'Les modes'}</button><button class="primary show-continue" data-action="choose-stage">${selection.mode === 'story' ? 'Voir la première arène' : 'Choisir l’arène'} <span aria-hidden="true">→</span></button></div></section>`;
  updateRosterChoices();
  filterRoster('');
  portraits();
  if (entering || focusSelector) focusSelection(focusSelector || `[data-fighter="${selection.fighters[selection.side]}"]`);
}
function filterRoster(query) {
  const search = searchText(query.trim());
  let count = 0;
  for (const card of main.querySelectorAll('[data-fighter]')) {
    card.hidden = !card.dataset.search.includes(search);
    if (!card.hidden) count++;
  }
  main.querySelector('.roster-count').textContent = count ? `${count} artiste${count === 1 ? '' : 's'}` : 'Aucun artiste trouvé';
}
function updateRosterChoices() {
  for (const button of main.querySelectorAll('[data-side]')) {
    const current = Number(button.dataset.side) === selection.side;
    button.classList.toggle('active', current);
    button.setAttribute('aria-pressed', String(current));
  }
  for (const card of main.querySelectorAll('[data-fighter]')) {
    const id = card.dataset.fighter;
    card.classList.toggle('selected', selection.fighters[0] === id);
    card.classList.toggle('rival', !singleSelection() && selection.fighters[1] === id);
    card.setAttribute('aria-pressed', String(selection.fighters[selection.side] === id));
    card.querySelector('.fighter-chips').innerHTML = rosterChips(id);
  }
}
function refreshChosenFighter(side) {
  refreshSelectionArtist(side);
  const wardrobe = main.querySelector(`[data-costume-picker="variant-${side}"]`);
  wardrobe.outerHTML = selectionWardrobe(side);
  updateRosterChoices();
  if (selection.mode === 'story') {
    main.querySelector('.story-library').outerHTML = storyLibraryMarkup(selection.fighters[0]);
    main.querySelector('.selection-program').outerHTML = programBill(MODES.find(mode => mode.id === 'story'));
  }
}
function focusSelection(selector) {
  queueMicrotask(() => {
    if (screen !== 'select' || modal.open) return;
    const target = main.querySelector(selector);
    if (!target) return;
    target.focus({ preventScroll: true });
    const grid = target.closest('.roster, .stages');
    if (grid) {
      const item = target.getBoundingClientRect(), box = grid.getBoundingClientRect();
      if (item.top < box.top || item.bottom > box.bottom) grid.scrollTop += item.top - box.top;
    }
  });
}
function stageLabel(stage) {
  if (stage.dedicatedTo) return 'Scène de ' + getFighter(stage.dedicatedTo).name;
  return stage.series ? CROSSOVER_SERIES.find(series => series.id === stage.series)?.name || stage.series : 'Digital Circus';
}
function stageCard(stage, index, { chapter = false, active = false } = {}) {
  const label = chapter ? 'Chapitre ' + (index + 1) : stageLabel(stage);
  return `<button class="stage-card ${active ? 'selected' : ''}" ${chapter && index !== 0 ? '' : `data-stage="${stage.id}"`} aria-pressed="${active}" ${chapter ? 'disabled' : ''} style="--stage-color:${stage.palette.accent}">
    <span aria-hidden="true" class="stage-thumbnail" data-theme="${stage.theme || stage.id}"></span><span class="stage-ticket"><small>${escapeHTML(label)}</small><b>${escapeHTML(stage.name)}</b></span></button>`;
}
let stageProjector = null;
function stageCaption(stage, story) {
  return `<span class="eyebrow">${story ? 'Premier chapitre' : escapeHTML(stageLabel(stage))}</span><h2 id="stage-preview-title">${escapeHTML(stage.name)}</h2><p>${escapeHTML(stage.description)}</p>`;
}
function projectStage(stage) {
  const canvas = $('#stage-preview');
  const projector = canvas.closest('.stage-projector');
  projector.dataset.reel = projector.dataset.reel === 'left' ? 'right' : 'left';
  canvas.dataset.stagePreview = stage.id;
  canvas.setAttribute('aria-label', 'Aperçu : ' + stage.name);
  main.querySelector('.stage-caption').innerHTML = stageCaption(stage, selection.mode === 'story');
  main.querySelector('.show-stage-source').innerHTML = fidelityDetails(stage.fidelity, 'Repères du décor', 'stage-fidelity');
  for (const card of main.querySelectorAll('[data-stage]')) {
    card.classList.toggle('selected', card.dataset.stage === stage.id);
    card.setAttribute('aria-pressed', String(card.dataset.stage === stage.id));
  }
  // Reuse the renderer so a slower earlier painting cannot replace the current choice.
  void stageProjector.previewStage(stage);
}
function renderStageSelect() {
  setScreen('select');
  const mode = MODES.find(item => item.id === selection.mode);
  const story = selection.mode === 'story' && getStoryRoute(selection.fighters[0]);
  const dedicated = [...new Set(singleSelection() ? selection.fighters.slice(0, 1) : selection.fighters)]
    .filter(id => FIGHTERS.some(fighter => fighter.id === id)).map(getDedicatedStage).filter(Boolean);
  const choices = story ? story.chapters.map(chapter => getStage(chapter.stageId)) : [...STAGES, ...dedicated];
  if (!story && !choices.some(item => item.id === selection.stage)) selection.stage = getStage(selection.stage).theme || STAGES[0].id;
  const stage = story ? choices[0] : getStage(selection.stage);
  const fighters = singleSelection() ? selection.fighters.slice(0, 1) : selection.fighters;
  main.innerHTML = `<section class="selection-show" data-selection-step="stages">${selectionHeading(mode, true)}
    <div class="scouting-layout"><section class="stage-preview" aria-labelledby="stage-preview-title"><div class="stage-projector"><div class="stage-frame"><canvas id="stage-preview" role="img"></canvas></div></div><div class="stage-caption"></div><div class="show-stage-source"></div></section>
      <section class="stage-reel" aria-labelledby="stage-reel-heading"><h2 id="stage-reel-heading">${story ? 'Les lieux du récit' : 'Les décors'} <span>${choices.length}</span></h2><div class="stages" role="group" aria-label="Décors du jeu">${choices.map((item, i) => stageCard(item, i, {chapter: !!story, active: i === 0 && !!story})).join('')}</div></section></div>
    <div class="show-match-ticket"><button class="text-button" data-action="choose-fighters">← Les artistes</button><div>${fighters.map((id, side) => `<span><small>${selectionSideName(side)}</small><strong>${escapeHTML(appearanceName(getFighter(id)))}</strong></span>`).join('<i aria-hidden="true">×</i>')}</div>
      <label class="field"><span>Difficulté CPU</span><select id="select-difficulty">${[['easy','Détente'],['normal','Équilibrée'],['hard','Exigeante']].map(([id, name]) => `<option value="${id}" ${profile.settings.difficulty === id ? 'selected' : ''}>${name}</option>`).join('')}</select></label>
      <button class="primary show-continue" data-action="start">Lever le rideau <span aria-hidden="true">→</span></button></div>
    </section>`;
  stageProjector = new CombatRenderer($('#stage-preview'));
  projectStage(stage);
  focusSelection(story ? '[data-action="start"]' : `[data-stage="${stage.id}"]`);
}
const costumeFilters = new Map();

function costumeOptions(fighter, selected, original, filter, mode) {
  const choices = [{ id: original, name: 'Apparence originale' }, ...costumesForMode(mode).filter(item => item.fighterId === fighter.id)];
  const visible = choices.filter(item => matchesCostumeFilter(item, filter.series, filter.style));
  const current = choices.find(item => item.id === selected);
  const option = item => `<option value="${item.id}" ${item.id === selected ? 'selected' : ''}>${escapeHTML(item.name)}</option>`;
  const retained = current && !visible.includes(current) ? `<optgroup label="Tenue sélectionnée">${option(current)}</optgroup>` : '';
  return retained + visible.map(option).join('');
}

function interpretationOptions(filter) {
  const names = [['', 'Toutes les interprétations'], ...crossoverStylesFor(filter.series, filter.fighter).map(key => [key, CROSSOVER_STYLES[key]])];
  return names.map(([value, name]) => `<option value="${value}" ${filter.style === value ? 'selected' : ''}>${escapeHTML(name)}</option>`).join('');
}

function costumePicker(fighter, id, label, selected, original = '') {
  const saved = costumeFilters.get(id);
  const filter = saved?.fighter === fighter.id ? saved : { fighter: fighter.id, series: '', style: '' };
  costumeFilters.set(id, filter);
  const option = (value, name, current) => `<option value="${value}" ${current === value ? 'selected' : ''}>${escapeHTML(name)}</option>`;
  return `<div class="costume-picker" data-costume-picker="${id}" data-owner="${fighter.id}" data-original="${original}">
    <label class="field"><span>${escapeHTML(label)}</span><select id="${id}">${costumeOptions(fighter, selected, original, filter, id.startsWith('variant-') ? selection.mode : 'training')}</select></label>
    <details class="costume-filters" ${filter.series || filter.style ? 'open' : ''}><summary>Filtrer les tenues</summary>
    <label class="field"><span>Univers</span><select data-costume-filter="series">${option('','Tous les univers',filter.series)}${option('circus','The Amazing Digital Circus',filter.series)}${CROSSOVER_SERIES.map(item => option(item.id,item.name,filter.series)).join('')}</select></label>
    <label class="field"><span>Interprétation</span><select data-costume-filter="style" ${filter.series === 'circus' ? 'disabled' : ''}>${interpretationOptions(filter)}</select></label></details></div>`;
}

function resetSelectionPresentation() {
  selectionPresentation.reset(selectionChoices());
  $('#selection-status').textContent = '';
}
function selectionSideName(side) { return side === 0 ? 'Joueur 1' : selection.mode === 'local' ? 'Joueur 2' : 'Adversaire'; }
function announceSelection(side, restored = false) {
  const fighter = getFighter(selection.fighters[side]);
  const variant = costumesForMode(selection.mode).find(item => item.id === selection.variants[side] && item.fighterId === fighter.id);
  $('#selection-status').textContent = `${selectionSideName(side)} : ${appearanceName(fighter)}, ${variant?.name || 'apparence originale'}. ${restored ? 'Choix précédent rétabli.' : 'Choix retenu.'}`;
}
function updateSelectionPortraitStatus(side) {
  const card = main.querySelector(`[data-selection-artist="${side}"]`);
  if (!card) return;
  const state = selectionPresentation.snapshot(side);
  card.dataset.portraitState = state.portrait;
  card.querySelector('canvas').setAttribute('aria-busy', String(state.portrait === 'loading'));
  card.querySelector('[data-selection-portrait-status]').textContent = selectionPortraitStatus(state.portrait);
}
function selectArtist(side, fighterId, variantId = '') {
  if (!rosterForMode(selection.mode).some(item => item.id === fighterId)) return false;
  if (variantId && !costumesForMode(selection.mode).some(item => item.id === variantId && item.fighterId === fighterId)) return false;
  const changed = selectionPresentation.choose(side, { fighterId, variantId });
  selection.fighters[side] = fighterId; selection.variants[side] = variantId;
  return changed;
}
function undoSelection(side) {
  const previous = selectionPresentation.undo(side);
  if (!previous) return;
  selection.fighters[side] = previous.fighterId; selection.variants[side] = previous.variantId;
  selection.side = side;
  refreshChosenFighter(side);
  $('#roster-search').value = '';
  filterRoster('');
  announceSelection(side, true);
  focusSelection(`[data-fighter="${previous.fighterId}"]`);
}
function selectionArtist(side) {
  const fighter = getFighter(selection.fighters[side]);
  const appearance = costumesForMode(selection.mode).find(v=>v.id===selection.variants[side] && v.fighterId===fighter.id) || fighter;
  const state = selectionPresentation.snapshot(side);
  return `<div class="selected-artist" style="--fighter-color:${fighter.color}" data-selection-artist="${side}" data-appearance-id="${appearance.id}" data-selection-brief="${state.selectionBriefId}" data-portrait-state="${state.portrait}">${portraitMarkup(appearance.id,'selected-portrait',340,360)}<div><span class="eyebrow">${selectionSideName(side).toUpperCase()}</span><h3>${escapeHTML(appearanceName(fighter))}</h3><p class="selected-costume">${escapeHTML(appearance===fighter?'Apparence originale':appearance.name)}</p><p>${escapeHTML(fighter.role)} · 10 techniques</p><p class="selection-choice-status" data-selection-portrait-status>${selectionPortraitStatus(state.portrait)}</p><div class="selection-artist-actions"><button class="text-button" data-appearance="${appearance.id}" aria-label="Comparer l’apparence de ${escapeHTML(appearanceName(fighter))}">Voir la tenue ↗</button><button class="text-button" id="undo-selection-${side}" data-undo-selection="${side}" aria-label="Annuler le dernier choix — ${selectionSideName(side)}" ${state.previous?'':'disabled'}>Annuler le dernier choix</button></div></div></div>`;
}
function refreshSelectionArtist(side) {
  const current = main.querySelector(`[data-selection-artist="${side}"]`);
  if (!current) return;
  const previousCanvas = current.querySelector('canvas');
  if (previousCanvas) currentObserver?.unobserve(previousCanvas);
  current.outerHTML = selectionArtist(side);
  const target = main.querySelector(`[data-selection-artist="${side}"] canvas`);
  if (target) void paintPortrait(target);
}
async function showAppearance(id, restoreSelect=false) {
  const variant = COMBAT_COSTUMES.find(v=>v.id===id);
  const fighter = variant ? getFighter(variant.fighterId) : COMBAT_FIGHTERS.find(f=>f.id===id);
  if (!fighter) return;
  const appearance = variant || fighter;
  const correction = continuationCArchiveIllustrationOverride(appearance.id, 'selection', publishedArt);
  const reviewedAppearance = COMBAT_COSTUMES.find(item => item.id === correction?.appearanceId) || appearance;
  showDialog(`<span class="ticket-label">LA GARDE-ROBE</span><h2 id="modal-title">Les apparences de ${escapeHTML(appearanceName(fighter))}</h2>${costumePicker(fighter, 'wardrobe-variant', 'Apparence à comparer', appearance.id, fighter.id)}<div class="wardrobe-labels"><span>Apparence originale</span><span>${escapeHTML(variant?.name || 'Apparence originale')}</span></div><canvas id="wardrobe-preview" data-appearance-id="${appearance.id}" role="img" aria-label="Comparaison à la même échelle : ${escapeHTML(appearanceName(fighter))} et ${escapeHTML(variant?.name || 'son apparence originale')}"></canvas><p id="wardrobe-load" class="small-note" role="status">Préparation des illustrations…</p><p class="small-note">Les deux apparences sont montrées à l’échelle utilisée dans l’arène. Changer de tenue conserve les mêmes techniques.</p>${fidelityDetails(reviewedAppearance.fidelity,'Repères de cette apparence','costume-fidelity')}${costumeReviewDetails(reviewedAppearance.fidelity?.assetReview)}<div class="modal-actions"><button class="primary" data-try-appearance="${appearance.id}">Essayer en entraînement</button><button class="secondary" data-action="close-modal">Fermer</button></div>`);
  modal.classList.add('wardrobe-dialog');
  if (restoreSelect) $('#wardrobe-variant')?.focus({preventScroll:true});
  const target = $('#wardrobe-preview'), message = $('#wardrobe-load');
  const fighters = [fighter,costume(fighter,variant?.id || '')], stage = getStage('training');
  const renderer = new CombatRenderer(target);
  const preview = new CombatEngine({fighters,stage,mode:'training',cpu:[false,false],difficulty:'normal',seed:0,roundTime:90,roundsToWin:1});
  const loaded = await renderer.preload(fighters,[stage]);
  if (!target.isConnected) return;
  renderer.render(preview.state,{stage,reducedMotion:true});
  message.textContent = loaded.errors.length ? 'Une illustration est indisponible. Vérifie la connexion ou le pack d’illustrations, puis recharge le jeu.' : '';
}
function fidelityDetails(record, label, className='') {
  if (!record) return '';
  const references = getFidelitySources(record.sourceIds);
  return `<details class="fidelity-details ${className}"><summary>${escapeHTML(label)}</summary><div class="fidelity-copy"><p class="small-note fidelity-review-status">${escapeHTML(record.reviewStatus || '')}</p>${record.observedTraits?.length ? `<ul>${record.observedTraits.map(trait=>`<li>${escapeHTML(trait)}</li>`).join('')}</ul>` : ''}<p><strong>Dans Encore.</strong> ${escapeHTML(record.combatAdaptation)}</p><p class="fidelity-scope">${escapeHTML(record.reviewScope)}</p>${references.length ? `<ul class="fidelity-sources" aria-label="Sources de référence">${references.map(source=>`<li><a href="${escapeHTML(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(source.title)} <span aria-hidden="true">↗</span></a></li>`).join('')}</ul>` : ''}</div></details>`;
}
function costumeReviewDetails(review) {
  if (!review) return '';
  const fields = [['Identité',review.identityEvidence],['Cadrage',review.framing],['Fond et détourage',review.transparency],['Proportions',review.proportions]];
  return `<details class="fidelity-details costume-review"><summary>État de cette illustration</summary><div class="fidelity-copy"><p>${escapeHTML(review.status)}</p><ul>${review.visibleTraits.map(trait=>`<li>${escapeHTML(trait)}</li>`).join('')}</ul>${fields.map(([label,value])=>`<p><strong>${label}.</strong> ${escapeHTML(value)}</p>`).join('')}${review.issues.length ? `<p><strong>Éléments à améliorer.</strong></p><ul>${review.issues.map(issue=>`<li>${escapeHTML(issue)}</li>`).join('')}</ul>` : ''}</div></details>`;
}
function moveTable(fighter, player = 0, label = 'Joueur 1') {
  const manual = label.startsWith('Joueur');
  return `<div class="scroll-table"><table class="move-table"><thead><tr><th>${manual ? 'COMMANDE J' + (player + 1) : escapeHTML(label.toUpperCase())}</th><th>TECHNIQUE / EFFET</th><th>DÉBUT · ACTIVE · FIN</th><th>DÉGÂTS</th></tr></thead><tbody>${MOVE_SLOTS.map(slot=>{const m=fighter.moves[slot];return `<tr><td>${manual ? `<kbd>${escapeHTML(moveLabel(slot,player))}</kbd>` : ''}<small>${SLOT_LABELS[slot]}</small></td><td><strong>${escapeHTML(m.name)}</strong><small>${escapeHTML(m.description)}${m.cost?` · Stabilité : ${m.cost}`:''}${m.meter?` · Finale : ${m.meter}%`:''}</small>${fidelityDetails(m.fidelity,'Inspiration et adaptation','move-fidelity')}</td><td>${m.startup} · ${m.active} · ${m.recovery}<small>images à 60 Hz</small></td><td>${number(m.damage)}</td></tr>`;}).join('')}</tbody></table></div>`;
}
function renderCodex() {
  setScreen('codex'); const fighter=getFighter(codexId);
  main.innerHTML=`${title('LE PROGRAMME','Carnet des artistes')}<div class="codex-layout"><aside class="codex-list" aria-label="Liste des combattants">${FIGHTERS.map(f=>`<button data-codex="${f.id}" class="${f.id===codexId?'active':''}">${portraitMarkup(f.id,'',100,120)}<span><strong>${escapeHTML(appearanceName(f))}</strong><small>${escapeHTML(f.role)}</small></span></button>`).join('')}</aside><section><div class="codex-head">${portraitMarkup(fighter.id)}<div><span class="eyebrow">${escapeHTML(fighter.role)}</span><h2>${escapeHTML(appearanceName(fighter))}</h2><p>${escapeHTML(fighter.title)}<br>Vie : 10 000 · Puissance ×${fighter.power} · Vitesse ×${fighter.speed}</p><button class="secondary" data-practice="${fighter.id}">Répéter avec ${escapeHTML(appearanceName(fighter))}</button><button class="secondary" data-finale-fighter="${fighter.id}">Les trois finales de spectacle</button></div></div>${fidelityDetails(getIllustratedFighterFidelity(fighter.id),`Repères de ${appearanceName(fighter)}`,'fighter-fidelity')}${moveTable(fighter)}<p class="small-note">Enchaînements sur touche confirmée : léger → fort ; bas → spécial ; fort → spécial avant. Les projectiles, boucliers, parades et déplacements varient selon l’artiste. Le labo permet de voir les zones de contact.</p><p class="small-note">Les techniques sont des créations pour le jeu. Leurs fiches indiquent les repères visuels et les références qui ont servi à leur adaptation.</p></section></div>`;
  portraits();
}
async function showFinisherGallery(fighterId, finisherId = '', variantId = '') {
  const base = getFighter(fighterId);
  const choices = FINISHER_CATALOG.filter(item => item.fighterId === base.id);
  const definition = choices.find(item => item.id === finisherId) || choices[0];
  if (!definition) throw new Error('Aucune finale pour cet artiste.');
  const costumes = COMBAT_COSTUMES.filter(item => item.fighterId === base.id);
  const selectedCostume = costumes.some(item => item.id === variantId) ? variantId : '';
  const fighter = costume(base, selectedCostume);
  const opponent = FIGHTERS.find(item => item.id !== base.id);
  const stage = getStage(selection.stage);
  showDialog('<span class="ticket-label">LES FINALES DE SPECTACLE</span><h2 id="modal-title">' + escapeHTML(base.name) + '</h2>' +
    '<p class="small-note">' + escapeHTML(FINISHER_NOTICE) + '</p>' +
    '<div class="finale-choices" aria-label="Choisir une finale">' + choices.map(item => '<button class="secondary" data-finale-id="' + item.id + '" data-finale-artist="' + base.id + '" aria-pressed="' + (item.id === definition.id) + '">' + escapeHTML(item.title) + '</button>').join('') + '</div>' +
    costumePicker(base, 'finale-costume', 'Tenue', selectedCostume) +
    '<canvas id="finale-preview" width="1280" height="720" role="img" aria-label="' + escapeHTML(definition.title + ' — aperçu sans combat ni récompense.') + '"></canvas>' +
    '<div class="finale-reader-copy" aria-live="polite"><h3 id="finale-beat-title">Préparation de la scène…</h3><p id="finale-beat-copy"></p></div>' +
    '<div class="modal-actions"><button class="primary" data-action="finale-toggle">Pause</button><button class="secondary" data-action="finale-replay">Rejouer la scène</button><button class="secondary" data-action="close-modal">Fermer</button></div>', { finale: true });
  const view = new FinisherGallery({ canvas: $('#finale-preview'), fighters: [fighter, opponent], stage, definition,
    onChange: value => {
      if (finisherGallery !== view || !modal.open) return;
      $('#finale-beat-title').textContent = value.beat?.title || definition.title;
      $('#finale-beat-copy').textContent = value.beat?.description || '';
      const button = $('[data-action="finale-toggle"]');
      button.textContent = value.done ? 'Revoir la scène' : value.playing ? 'Pause' : 'Continuer';
      button.setAttribute('aria-pressed', String(!value.playing));
    } });
  finisherGallery = view;
  const result = await view.prepare();
  if (finisherGallery !== view || !modal.open) return;
  if (result?.errors?.length) toast('Certaines illustrations de cet aperçu sont indisponibles.');
  view.tick(performance.now(), { reducedMotion: profile.settings.reducedMotion || reducedMotionPreference.matches });
}
function renderArchives() {
  setScreen('archives');
  const query = archiveQuery.toLocaleLowerCase('fr');
  const matching = ARCHIVE.map(item => {
    const appearance = archiveCombatAppearance(item.id);
    const type = appearance ? (appearance.moves ? 'playable' : 'variant') : 'archive';
    return { item, appearance, type };
  }).filter(({item, type}) => appearanceSearchText(item).toLocaleLowerCase('fr').includes(query)
    && (archiveFilter === 'all' || type === archiveFilter));
  const pages=Math.max(1,Math.ceil(matching.length/24)); archivePage=Math.min(archivePage,pages-1);
  main.innerHTML=`${title('LA MÉMOIRE DU CIRQUE','Archives')}<div class="toolbar"><input type="search" id="archive-search" value="${escapeHTML(archiveQuery)}" placeholder="Chercher un personnage ou une variante…" aria-label="Rechercher dans les archives"><select id="archive-filter" aria-label="Filtrer les archives">${[['all','Toutes les apparences'],['playable','Combattants jouables'],['variant','Costumes de combattants'],['archive','Archives à adapter']].map(([id,name])=>`<option value="${id}" ${archiveFilter===id?'selected':''}>${name}</option>`).join('')}</select><span class="small-note">${matching.length} résultats</span></div><div class="archive-grid">${matching.slice(archivePage*24,archivePage*24+24).map(({item, appearance, type})=>`<article class="archive-card" data-archive-id="${item.id}">${archivePortraitMarkup(item)}<h3>${escapeHTML(appearanceName(item))}</h3><p>${escapeHTML(item.provenance)}</p><span class="badge ${type==='playable'?'success':''}">${appearance?.guest?'INVITÉ':type==='playable'?'COMBATTANT':type==='variant'?'APPARENCE':'ARCHIVE'}</span>${appearance?`<button class="text-button archive-appearance" data-appearance="${appearance.id}" aria-label="Voir ${escapeHTML(appearanceName(item))} dans la garde-robe">Voir la tenue ↗</button>`:''}</article>`).join('')||'<p class="empty-state">Aucune apparition ne correspond à cette recherche.</p>'}</div><div class="toolbar"><button class="secondary" data-page="-1" ${archivePage===0?'disabled':''}>← Précédent</button><span class="small-note">Page ${archivePage+1} / ${pages}</span><button class="secondary" data-page="1" ${archivePage===pages-1?'disabled':''}>Suivant →</button></div>`;
  portraits();
}
function renderSettings() {
  const previousScroll = screen === 'settings' ? main.querySelector('.settings-pages')?.scrollTop || 0 : 0;
  setScreen('settings'); const s=profile.settings;
  const select=(key,values)=>`<select data-setting="${key}">${values.map(([v,label])=>`<option value="${v}" ${String(s[key])===String(v)?'selected':''}>${label}</option>`).join('')}</select>`;
  const check=key=>`<input type="checkbox" data-setting="${key}" ${s[key]?'checked':''}>`;
  main.innerHTML=`${profileRecoveryMarkup()}${title('EN COULISSES','Réglages')}
  <div class="settings-console"><nav class="settings-index" aria-label="Catégories des réglages" data-menu-group>
    ${['Combat', 'Confort', 'Palmarès', 'Profil', 'Hors ligne', 'Touches'].map((name, index) => `<button type="button" data-settings-section="${index}">${name}</button>`).join('')}
  </nav><div class="settings-pages"><div class="settings-grid">
    <section class="settings-block"><h2>Combat et commandes</h2>
      <label class="settings-row">Disposition clavier ${select('layout',[['azerty','AZERTY'],['qwerty','QWERTY']])}</label>
      <label class="settings-row">Difficulté CPU ${select('difficulty',[['easy','Détente'],['normal','Équilibrée'],['hard','Exigeante']])}</label>
      <label class="settings-row">Durée d’une manche ${select('seconds',[[60,'60 secondes'],[90,'90 secondes'],[120,'120 secondes']])}</label>
      <label class="settings-row">Manches gagnantes ${select('rounds',[[1,'1 manche'],[2,'2 manches'],[3,'3 manches']])}</label>
      <label class="settings-row">Commandes tactiles ${select('touch',[['auto','Automatiques'],['on','Toujours visibles'],['off','Masquées']])}</label>
      <button class="text-button" data-action="controls">Afficher toutes les commandes ↗</button>
      <p class="small-note">Les parcours fixent leurs règles au départ et se jouent en une manche gagnante. Deux manettes standard sont prises en charge. Dans les menus : croix ou stick, A pour choisir, B pour revenir.</p>
    </section>
    <section class="settings-block"><h2>Confort du spectacle</h2>
      <label class="settings-row">Effets sonores ${check('sound')}</label>
      <label class="settings-row">Volume des effets <input type="range" min="0" max="1" step="0.05" value="${s.volume}" data-setting="volume" aria-label="Volume des effets"></label>
      <label class="settings-row">Musique des arènes ${check('music')}</label>
      <label class="settings-row">Volume de la musique <input type="range" min="0" max="1" step="0.05" value="${s.musicVolume}" data-setting="musicVolume" aria-label="Volume de la musique"></label>
      <label class="settings-row">Ambiance des arènes ${check('ambience')}</label>
      <label class="settings-row">Volume de l’ambiance <input type="range" min="0" max="1" step="0.05" value="${s.ambienceVolume}" data-setting="ambienceVolume" aria-label="Volume de l’ambiance"></label>
      <label class="settings-row">Finales après un KO ${check('finishers')}</label>
      <label class="settings-row">Numéros d’amitié après un KO ${check('friendships')}</label>
      <label class="settings-row">Réduire les mouvements ${check('reducedMotion')}</label>
      <label class="settings-row">Repères renforcés <input type="checkbox" data-setting="enhancedReadability" aria-describedby="readability-help" ${s.enhancedReadability?'checked':''}></label>
      <p class="small-note" id="readability-help">Distingue les joueurs par un cercle J1 et un losange J2, même avec la même tenue. Affiche des jauges contrastées, leurs valeurs et les alertes de vie et de finale en texte. Le tableau reste au-dessus de l’arène.</p>
      <label class="settings-row">Afficher les zones de contact ${check('hitboxes')}</label>
      <p class="small-note">Douze thèmes et douze ambiances originales accompagnent les arènes, avec des volumes séparés. Chaque artiste possède en plus une scène dédiée, visible dans le choix du décor. Les finales peuvent être passées immédiatement ; les numéros d’amitié remplacent la finale quand l’option est active ; la réduction des mouvements montre une composition fixe.</p>
      <button class="secondary" data-mode="training">Ouvrir les répétitions</button>
    </section>
    <section class="settings-block"><h2>Ton palmarès · joueur 1</h2>
      ${[['matches','Duels terminés'],['wins','Victoires'],['losses','Défaites'],['bestSurvival','Meilleure série de survie'],['damage','Dégâts cumulés']].map(([key,label])=>`<div class="stats-row">${label}<b>${number(profile.stats[key])}</b></div>`).join('')}
      <div class="stats-row">Défis accomplis <b>${profile.challenges.length}/${CHALLENGES.length}</b></div>
      <div class="stats-row">Histoires terminées <b>${profile.stories.length}/${FIGHTERS.length}</b></div>
      <div class="medals">${PROGRAM_MODES.map(mode=>`<span class="badge ${profile.medals.includes(mode)?'success':''}">${profile.medals.includes(mode)?'✦ ':''}${escapeHTML(MODES.find(m=>m.id===mode).name)}</span>`).join('')}</div>
      ${profile.stories.length?`<p class="small-note">Histoires : ${profile.stories.map(id=>escapeHTML(getFighter(id).name)).join(', ')}.</p>`:''}
    </section>
    <section class="settings-block"><h2>Profil et replays</h2>
      <p class="small-note">Exporte ton profil pour transférer tes touches, ton palmarès et ton parcours en cours. Le duel interrompu recommence à son entrée ; les rencontres déjà gagnées restent acquises. Une copie de secours locale est conservée quand le stockage le permet ; elle peut être plus ancienne. L’export reste utile pour garder une copie indépendante.</p>
      <div class="modal-actions"><button class="secondary" data-action="export-profile">Exporter le profil</button><button class="secondary" data-action="import-profile">Importer un profil</button></div>
      <div class="modal-actions"><button class="secondary" data-action="export-replay">Exporter le dernier duel</button><button class="secondary" data-action="import-replay">Lire un replay</button></div>
      <p class="small-note">Les replays conservent les commandes, la graine et les costumes. Versions compatibles : ${REPLAY_VERSIONS.join(', ')}. Chaque enregistrement conserve ses règles de déplacement.</p>
    </section>
    <section class="settings-block offline-block"><h2>Emporter le spectacle</h2>
      <p class="small-note">Télécharge toutes les illustrations pour jouer sans connexion. Ouvre ensuite le raccourci installé ou cette page du jeu directement. Ton navigateur peut libérer ce téléchargement si son stockage manque.</p>
      <p id="offline-status" role="status"></p><progress id="offline-progress" max="1" value="0" aria-label="Illustrations disponibles hors ligne"></progress>
      <div class="modal-actions"><button class="secondary" data-action="offline-retry" hidden>Réessayer le mode hors ligne</button><button class="primary" data-action="offline-prepare">Télécharger le spectacle</button><button class="secondary" data-action="offline-install" hidden>Installer le jeu</button><button class="secondary" data-action="offline-update" hidden>Appliquer la mise à jour</button><button class="text-button" data-action="offline-clear">Libérer les illustrations</button></div>
      <p id="offline-error" class="small-note" role="status"></p>
    </section>
  </div>
  <section class="settings-block binding-block"><div class="section-heading"><h2>Des touches à ta mesure</h2><button class="secondary" data-action="reset-bindings">Rétablir les touches</button></div>
    <p class="small-note">Choisis une case puis appuie sur une touche. Chaque commande peut avoir une alternative ; une touche appartient à un seul joueur. Échap annule, Retour arrière retire une alternative. Les coups bas et spéciaux directionnels combinent ces touches.</p>
    <div class="binding-players">${[0,1].map(player=>`<section><h3>Joueur ${player+1}</h3><div class="binding-list">${BINDING_ACTIONS.map(({id,label})=>`<div class="binding-row"><span>${label}</span>${[0,1].map(slot=>`<button class="secondary" data-bind-player="${player}" data-bind-action="${id}" data-bind-slot="${slot}" aria-label="Joueur ${player+1}, ${label}, ${slot?'alternative':'principale'}">${s.bindings[player][id][slot]?escapeHTML(keyLabel(s.bindings[player][id][slot],s.layout)):'Ajouter…'}</button>`).join('')}</div>`).join('')}</div></section>`).join('')}</div>
  </section></div></div>`;
  const pane = main.querySelector('.settings-pages');
  const sections = [...pane.querySelectorAll('.settings-block')];
  const indexButtons = [...main.querySelectorAll('[data-settings-section]')];
  function markCurrentSection() {
    const top = pane.getBoundingClientRect().top + 2;
    let current = 0;
    for (const [index, section] of sections.entries()) {
      if (section.getBoundingClientRect().top <= top) current = index;
    }
    if (pane.scrollTop > 0 && pane.scrollTop + pane.clientHeight >= pane.scrollHeight - 1) current = sections.length - 1;
    indexButtons.forEach((button, index) => {
      if (index === current) button.setAttribute('aria-current', 'location');
      else button.removeAttribute('aria-current');
    });
  }
  pane.scrollTop = previousScroll;
  pane.addEventListener('scroll', markCurrentSection, { passive: true });
  markCurrentSection();
  updateOfflinePanel();
}
function updateOfflinePanel() {
  if (screen !== 'settings' || !$('#offline-status')) return;
  const state = offline.getState();
  $('#offline-status').textContent = !state.supported ? 'Le hors ligne nécessite HTTPS ou localhost et un navigateur compatible.' : !state.ready ? (state.initError ? 'Le mode hors ligne est indisponible. Tu peux réessayer.' : 'Préparation du mode hors ligne…') : state.applyingUpdate ? 'Application de la mise à jour…' : state.complete ? 'Spectacle prêt hors ligne · ' + state.cached + ' illustrations.' : (state.busy ? 'Téléchargement : ' : 'Illustrations disponibles : ') + state.cached + '/' + state.total + ' · ' + Math.ceil(state.bytes/1048576) + ' Mo pour le pack complet.';
  $('#offline-progress').max = state.total || 1; $('#offline-progress').value = state.cached;
  $('[data-action="offline-retry"]').hidden = !state.supported || state.ready || !state.initError;
  $('[data-action="offline-retry"]').disabled = state.busy;
  $('[data-action="offline-prepare"]').disabled = !state.ready || state.busy;
  $('[data-action="offline-clear"]').disabled = !state.ready || state.busy;
  $('[data-action="offline-install"]').hidden = !state.installable || embedded;
  $('[data-action="offline-update"]').hidden = !state.update;
  $('[data-action="offline-update"]').disabled = state.busy;
  $('#offline-error').textContent = state.error;
}
function checkpointBanner() {
  const run = profile.program;
  if (!run) return '';
  const encounter = programEncounter(run);
  return `<section class="checkpoint-card" aria-label="Parcours sauvegardé"><div><span class="ticket-label">TON PROCHAIN ACTE</span><h2>${escapeHTML(MODES.find(m=>m.id===run.mode).name)}</h2><p>${escapeHTML(getFighter(run.playerId).name)} · rencontre ${encounter.number}/${encounter.total} · contre ${escapeHTML(getFighter(encounter.opponentId).name)}</p><p class="small-note">Le duel en cours recommence à son entrée. Les victoires précédentes sont conservées.</p></div><button class="primary" data-action="resume-program">REPRENDRE LE PARCOURS ↗</button></section>`;
}

function renderFight() {
  setScreen('fight');
  const [first, second] = active.fighters;
  const mode = active.replay ? 'Replay local' : MODES.find(item => item.id === active.mode)?.name;
  const touch = !active.replay && (profile.settings.touch === 'on'
    || profile.settings.touch === 'auto' && matchMedia('(pointer:coarse)').matches);
  const challenge = active.mode === 'challenge' ? active.challenge : null;
  const round = active.run ? ` · ${active.run.index + 1}/${active.run.opponents.length}` : '';
  main.innerHTML = `<section class="arena-wrap ring-screen${touch ? ' has-touch' : ''}" aria-label="Arène de combat">
    <canvas class="ring-backdrop" width="192" height="108" aria-hidden="true"></canvas>
    <div class="hud">${hudPlayer(first,0)}<div class="hud-timer"><span id="round-time">90</span><small id="round-label">MANCHE 1</small></div>${hudPlayer(second,1)}</div>
    <div class="ring-view"><div class="arena-stage">
      <canvas id="arena" width="1280" height="720" tabindex="0" aria-label="Combat. Le menu Pause donne accès aux techniques et aux commandes."></canvas>
      <div class="fighter-markers" aria-hidden="true">${[0,1].map(index=>`<span class="fighter-marker player-${index}" id="fighter-marker-${index}"><i class="identity-shape" aria-hidden="true"></i>J${index+1}</span>`).join('')}</div>
      <div id="announcement" class="fight-announcement" aria-live="polite"></div>
      <div class="fight-bottom"><span id="feedback-0" class="fight-feedback"></span><span id="feedback-1" class="fight-feedback second"></span></div>
    </div></div>
    ${challenge ? `<div class="challenge-progress"><span>${escapeHTML(challenge.text)}</span><progress id="challenge-bar" max="${challenge.goal}" value="0"></progress><b id="challenge-value">0/${challenge.goal}</b><span id="challenge-time">60 s</span></div>` : ''}
    <div class="fight-toolbar"><span class="fight-caption">${escapeHTML(mode)} · ${escapeHTML(active.stage.name)}${round}</span><button type="button" class="ring-pause" data-action="pause"><span aria-hidden="true"></span> Pause</button></div>
    ${touch ? touchMarkup() : ''}
  </section>`;
  active.renderer = new CombatRenderer($('#arena'));
  controls.bindTouch(main);
  $('#arena').focus({preventScroll:true});
  updateHUD();
}
function trainingMarkup() {
  return `<section class="training-lab" aria-labelledby="training-title"><div class="training-heading"><div><span class="ticket-label">LE LABORATOIRE</span><h3 id="training-title">Analyse image par image</h3></div><span id="training-frame" class="small-note"></span></div><div class="training-panel"><label>Mannequin <select id="training-dummy"><option value="idle">Immobile</option><option value="block">Garde haute</option><option value="crouch">Garde basse</option><option value="jump">Sauts</option><option value="after">Garde après impact</option><option value="cpu">CPU</option><option value="playback" disabled>Séquence manuelle</option></select></label><label>Vitesse <select id="training-speed"><option value="1">×1</option><option value="0.5">×0,5</option><option value="0.25">×0,25</option></select></label><label><input type="checkbox" id="training-meter" checked> Finale libre</label><label><input type="checkbox" id="training-resource" checked> Ressource libre</label><label><input type="checkbox" id="training-heal" checked> Soin automatique</label><label><input type="checkbox" id="training-boxes" ${active.showHitboxes?'checked':''}> Zones de contact</label></div><div class="training-actions"><button class="secondary" data-action="training-freeze" aria-pressed="false">Figer</button><button class="secondary" data-action="training-step" disabled>+1 image</button><button class="secondary" data-action="reset-training">Replacer</button><button class="secondary" data-action="training-history">Effacer l’historique</button></div><p class="small-note">En temps figé, avance d’une image dans l’arène avec <kbd>F7</kbd> ou le bouton Vue de la manette. Sur écran tactile, touche une commande pour l’exécuter sur une image, ou le décor pour avancer sans ajouter de commande.</p><div class="training-readouts">${[0,1].map(i=>`<div><strong>${i?'Mannequin':'Joueur 1'}</strong><p id="training-readout-${i}"></p></div>`).join('')}</div><p id="training-data" class="training-data"></p><div class="training-recorder"><div><h3>La séquence du mannequin</h3><p>Enregistre jusqu’à 10 secondes : les commandes J1 pilotent le mannequin, J1 reste neutre. Enregistrer ou lire replace les artistes. La lecture suit le côté vers lequel regarde le mannequin.</p></div><div class="training-actions"><button class="secondary" data-action="training-record">Enregistrer</button><button class="secondary" data-action="training-play" disabled>Lire</button><button class="secondary" data-action="training-stop" disabled>Arrêter</button><button class="secondary" data-action="training-clear" disabled>Effacer la séquence</button><label><input type="checkbox" id="training-loop"> En boucle</label></div><p id="training-tape-status" role="status"></p></div><div class="training-histories">${[0,1].map(i=>`<section><h3>Commandes ${i?'du mannequin':'J1'} <small>12 dernières entrées</small></h3><ol id="training-history-${i}"></ol></section>`).join('')}</div></section>`;
}
function sampleLiveInputs() {
  const lab=active.training,actors=active.engine.state.fighters;
  const inputs=controls.poll(lab?.mode==='recording'?[actors[1],actors[0]]:actors,active.mode==='local');
  if(!lab||modal.open||active.engine.paused&&!lab.frozen)return inputs;
  active.engine.setTraining({...lab.settings,dummy:lab.drivesDummy?'playback':lab.settings.dummy});
  return lab.sample(inputs,actors);
}
function resetTraining() {
  if(!active?.training)return;
  const lab=active.training;
  lab.reset();active.engine.reset();active.engine.setTraining(lab.settings);active.engine.pause(modal.open || lab.frozen);
  active.stats=createMatchStats();accumulator=0;controls.clear();updateHUD();syncAudio();
}
function updateTrainingHUD() {
  if(!active?.training||!$('#training-frame'))return;
  const view=active.training.snapshot(active.engine.state.fighters),lab=active.training;
  $('#training-frame').textContent=`Image ${number(active.engine.state.frame)} · ${view.frozen?'figé':`vitesse ×${String(view.settings.speed).replace('.',',')}`}`;
  const freeze=$('[data-action="training-freeze"]');freeze.textContent=view.frozen?'Reprendre le temps':'Figer';freeze.setAttribute('aria-pressed',String(view.frozen));
  $('[data-action="training-step"]').disabled=!view.frozen;
  $('#training-dummy').value=lab.drivesDummy?'playback':view.settings.dummy;
  $('#training-speed').value=String(view.settings.speed);
  $('#training-meter').checked=view.settings.freeMeter;
  $('#training-resource').checked=view.settings.freeResource;
  $('#training-heal').checked=view.settings.autoheal;
  $('#training-boxes').checked=active.showHitboxes;
  $('#training-loop').checked=view.loop;
  $('[data-action="training-record"]').textContent=view.mode==='recording'?'Terminer l’enregistrement':'Enregistrer';
  $('[data-action="training-play"]').disabled=!view.tapeFrames;
  $('[data-action="training-stop"]').disabled=view.mode==='idle';
  $('[data-action="training-clear"]').disabled=!view.tapeFrames;
  const mode=view.mode==='recording'?'Enregistrement · commandes J1 → mannequin':view.mode==='playback'?`Lecture ${view.loop?'en boucle':'unique'}`:'Séquence prête';
  $('#training-tape-status').textContent=`${view.tapeFrames?mode:'Aucune séquence'} · ${view.tapeFrames}/600 images (${(view.tapeFrames/60).toFixed(1).replace('.',',')} s)${view.mode==='playback'?` · image ${view.cursor}`:''}`;
  view.readouts.forEach((readout,index)=>{$(`#training-readout-${index}`).textContent=`${readout.name} · ${readout.phase}${readout.total?` ${readout.elapsed}/${readout.total}`:''} · ${readout.remaining} image(s) restante(s)${readout.reaction?` · réaction ${readout.reaction}`:''}`;});
  $('#training-data').textContent=`Dégâts ${number(active.stats[0].damage)} · Impacts ${active.stats[0].hits} · Gardes du mannequin ${active.stats[1].blocked}`;
  view.history.forEach((rows,index)=>{const node=$(`#training-history-${index}`),html=rows.length?rows.map(row=>`<li><span>${escapeHTML(row.label)}</span><b>${row.frames} i</b></li>`).join(''):'<li><span>Aucune commande observée</span></li>';if(node.innerHTML!==html)node.innerHTML=html;});
}
function hudPlayer(f,index) {
  const label = index ? active.mode === 'local' ? 'J2' : ['training','challenge'].includes(active.mode) ? 'J2 · MANNEQUIN' : 'J2 · CPU' : 'J1';
  const maximum = f.stats?.health || 10000;
  const gauge = (kind, label, maximum) => `<div class="gauge-label readability-only"><span>${label}</span><b id="${kind}-value-${index}"></b></div><div class="${kind === 'health' ? 'health' : kind === 'guard' ? 'guard' : 'meter'}-track" id="${kind}-track-${index}" role="meter" aria-label="${label.toLowerCase()} joueur ${index+1}" aria-valuemin="0" aria-valuemax="${maximum}" aria-valuenow="${kind==='health'?maximum:kind==='guard'?100:0}"><div id="${kind === 'finale' ? 'meter' : kind}-${index}" class="${kind === 'finale' ? 'meter' : kind}-fill"></div></div>`;
  return `<div class="hud-player player-${index} ${index?'second':''}"><div class="hud-name"><span>${escapeHTML(appearanceName(f))}</span><span class="hud-player-id"><i class="identity-shape readability-only" aria-hidden="true"></i><span>${label}</span></span></div>${gauge('health','VIE',maximum)}${gauge('guard','GARDE',100)}${gauge('finale','FINALE',100)}<div class="hud-bars-meta"><span id="hp-${index}">${number(maximum)}</span><span id="resource-${index}">STABILITÉ 100</span><span id="super-${index}">FINALE 0%</span></div><p class="readability-status readability-only" id="readability-status-${index}"></p><div class="round-pips" id="wins-${index}">○ ○</div></div>`;
}
function touchMarkup() {
  const padButton = (action, label, spoken = label, style = '') => `<button type="button" data-control="${action}" class="${style}" aria-label="${spoken}">${label}</button>`;
  return `<div class="touch-controls ring-deck" role="group" aria-label="Commandes tactiles du joueur 1">
    <div class="touch-move">
      ${padButton('jump','↑','Sauter')}${padButton('left','←','Gauche')}${padButton('down','↓','Se baisser')}${padButton('right','→','Droite')}
      ${padButton('guard','Garde','Garde','guard')}${padButton('dash','Dash','Ruée')}
    </div>
    <div class="touch-buttons">
      ${padButton('light','Léger')}${padButton('heavy','Fort')}${padButton('special','Spéc.','Spécial','accent')}${padButton('super','Finale','Finale','accent')}
      ${padButton('low','Bas','Coup bas')}${padButton('throw','Saisie')}${padButton('utility','Repos','Récupération')}${padButton('tech','Déchope','Échapper à une saisie')}
      ${padButton('specialDown','Sp. ↓','Spécial bas')}${padButton('specialForward','Sp. av.','Spécial avant')}${padButton('specialBack','Sp. ar.','Spécial arrière')}
    </div>
  </div>`;
}
function requestStart() {
  if (PROGRAM_MODES.includes(selection.mode) && profile.program) {
    showDialog(`<span class="ticket-label">UN PARCOURS EST EN COURS</span><h2 id="modal-title">Commencer un nouveau programme ?</h2><p class="result-copy">Le point de reprise de ${escapeHTML(getFighter(profile.program.playerId).name)} sera remplacé. Les victoires déjà inscrites au palmarès restent conservées.</p><div class="modal-actions"><button class="primary" data-action="start-new">Commencer ce programme</button><button class="secondary" data-action="resume-program">Reprendre le parcours sauvegardé</button><button class="secondary" data-action="close-modal">Annuler</button></div>`);
    return;
  }
  return startMatch();
}
async function startMatch(options={}) {
  resetSelectionPresentation();
  closeDialog(); controls.clear();
  const mode = options.mode || selection.mode;
  const run = options.replay ? null : options.run || (PROGRAM_MODES.includes(mode) ? createProgram(mode,selection.fighters[0],FIGHTERS,STAGES,{
    seed:crypto.getRandomValues(new Uint32Array(1))[0],stage:selection.stage,variantId:selection.variants[0],difficulty:profile.settings.difficulty,roundTime:profile.settings.seconds
  }) : null);
  const encounter = run ? programEncounter(run) : null;
  if (run && !encounter) throw new Error('Ce programme est terminé. Lance un nouveau parcours.');
  const config = options.replay?.config;
  const fighterIds = config?.fighters || [run?.playerId || selection.fighters[0], encounter?.opponentId || selection.fighters[1]];
  const variants = config?.variants || (run ? [run.variantId,''] : [...selection.variants]);
  const fighters = fighterIds.map((id,i)=>costume(options.replay ? getReplayFighter(id,options.replay.version) : getFighter(id),variants[i]));
  const stage = getStage(config?.stage || encounter?.stageId || selection.stage);
  if (run) {
    selection = {...selection,mode,fighters:[...fighterIds],variants:[...variants],stage:run.initialStage};
    profile.program = run; persist();
  }
  const challenge = mode==='challenge' ? CHALLENGES.find(c=>c.id===selection.challenge) : null;
  const matchConfig = {fighters,stage,rulesVersion:replayRulesVersion(options.replay?.version||GAME_VERSION),mode:mode==='training'||mode==='challenge'?'training':mode==='local'?'local':'versus',cpu:config?.cpu||[false,!['local','training','challenge'].includes(mode)],difficulty:config?.difficulty||run?.difficulty||profile.settings.difficulty,seed:config?.seed??encounter?.seed??crypto.getRandomValues(new Uint32Array(1))[0],roundTime:config?.roundTime||run?.roundTime||profile.settings.seconds,roundsToWin:config?.roundsToWin||(run?1:profile.settings.rounds)};
  const engine = new CombatEngine(matchConfig);
  const initialHealth = config?.initialHealth || encounter?.initialHealth || [10000,10000];
  engine.state.fighters.forEach((f,i)=>{f.life=initialHealth[i];});
  if (challenge) engine.setTraining({dummy:challenge.dummy,freeMeter:true,freeResource:true,autoheal:true});
  active = {engine,fighters,stage,mode,visit:options.visit,run,pendingNext:null,challenge,replay:!!options.replay,replaySource:options.replay,replayIterator:options.replay?replayInputs(options.replay):null,replayFrame:0,replayTotal:options.replay?.frames,record:{format:'circus-encore-replay',version:GAME_VERSION,config:{fighters:fighterIds,variants,stage:stage.id,cpu:matchConfig.cpu,difficulty:matchConfig.difficulty,seed:matchConfig.seed,roundTime:matchConfig.roundTime,roundsToWin:matchConfig.roundsToWin,initialHealth},runs:[]},recordFrames:0,stats:createMatchStats(),elapsed:0,showHitboxes:profile.settings.hitboxes,finished:false,ready:false,storyPending:mode==='story'&&!options.replay,tournamentPending:mode==='tournament'&&!!run&&run.index===0&&run.results.length===0&&!options.replay,announcement:'',roundDelay:0,training:mode==='training'?new TrainingLab():null,presentationPhase:engine.state.phase,presentationElapsed:0,ambientElapsed:0,resultPresented:false,finisher:null};
  if (active.storyPending||active.tournamentPending) engine.pause();
  renderFight(); const match = active;
  $('#announcement').innerHTML = '<strong>LE RIDEAU SE LÈVE</strong><span>Préparation des artistes…</span>';
  const load = await active.renderer.preload(fighters,[stage]);
  if (active !== match) return;
  const backdrop = main.querySelector('.ring-backdrop');
  backdrop.getContext('2d')?.drawImage(match.renderer.background(stage), 0, 0, backdrop.width, backdrop.height);
  void warmCombatPoses(fighters, () => active === match);
  active.ready = true; active.announcement = null; accumulator = 0; previousTime = performance.now();
  if (load?.errors?.length) toast('Certaines illustrations sont indisponibles. Le combat reste accessible avec un repère visuel.');
  if (active.storyPending) showStoryScene();
  else if (active.tournamentPending) showTournamentIntro();
  sound('start'); syncAudio();
}
function showStoryScene() {
  const run = active?.run;
  if (!run || run.mode !== 'story' || active.finished) return;
  active.engine.pause(); controls.clear();
  storyReader = { presentation:active.storyPresentation || createStoryPresentation(run.playerId,'chapter',run.index), origin:'match' };
  renderStoryReader();
}
function storyLibraryMarkup(fighterId) {
  const route = getStoryRoute(fighterId), completed = profile.stories.includes(fighterId);
  const rival = getStoryRival(fighterId);
  return `<section class="story-library" aria-labelledby="story-library-title"><div><span class="eyebrow">UNE HISTOIRE EN QUATRE RENCONTRES</span><h2 id="story-library-title">${escapeHTML(route.title)}</h2><p>${escapeHTML(route.intro)}</p><p class="small-note">${escapeHTML(STORY_NOTICE)}. ${route.chapters.length} adversaires à battre · Rival : <strong>${escapeHTML(rival?.name || '—')}</strong>${rival?` (chapitre ${rival.index+1})`:''}. Prologue et épilogue en trois tableaux chacun.</p></div><div class="story-library-actions"><button class="secondary" data-action="story-brief">La feuille de route</button><button class="secondary" data-action="story-preview">Lire le prologue</button><button class="secondary" data-action="story-ending-library" ${completed?'':'disabled'} aria-describedby="story-ending-access">Relire l’épilogue</button><small id="story-ending-access">${completed?'Épilogue débloqué · lecture libre sans résultat supplémentaire':'Termine les quatre rencontres pour débloquer l’épilogue.'}</small></div></section>`;
}
function openStoryReader(fighterId, kind, origin) {
  const presentation = createStoryPresentation(fighterId,kind);
  if (!presentation) return;
  storyReader = { presentation, origin }; renderStoryReader();
}
function renderStoryReader() {
  if (!storyReader) return;
  const { presentation, origin } = storyReader;
  if (origin === 'match' && active) active.storyPresentation = presentation;
  const leaveLabel = origin === 'match' ? 'Reprendre plus tard' : origin === 'result' ? 'Retour au résultat' : 'Retour à l’affiche';
  showDialog(storyPresentationMarkup(presentation,{leaveLabel}),{story:true});
  modal.scrollTop = 0;
  modal.querySelector('.story-actions .primary')?.focus({preventScroll:true});
  void paintStoryPresentation(modal,presentation.panels[presentation.index],presentation.fighterId);
}
function moveStoryReader(delta) {
  if (!storyReader) return;
  storyReader.presentation = stepStoryPresentation(storyReader.presentation,delta); renderStoryReader();
}
function leaveStoryReader() {
  if (!storyReader) return;
  const { origin, presentation } = storyReader;
  closeDialog();
  if (origin === 'match') renderHome();
  else if (origin === 'result') renderMatchResult();
  else main.querySelector(`[data-action="${presentation.kind==='epilogue'?'story-ending-library':'story-preview'}"]`)?.focus({preventScroll:true});
}
function skipStoryReader() {
  if (!storyReader) return;
  const next = skipStoryPresentation(storyReader.presentation);
  if (next) { storyReader.presentation=next; renderStoryReader(); }
  else leaveStoryReader();
}
function bracketMarkup(run) {
  const rivalId = programTournamentRival(run);
  const name = id => id ? `${escapeHTML(getFighter(id).name)}${id===rivalId?' <b class="rival-mark">◆</b>':''}` : 'À déterminer';
  return `<div class="tournament-bracket">${run.tournament.rounds.map(round=>`<section><h3>${escapeHTML(round.label)}</h3>${round.matches.map(match=>`<article class="bracket-match ${match.a===run.playerId||match.b===run.playerId?'player-match':''} ${rivalId&&(match.a===rivalId||match.b===rivalId)?'rival-match':''}"><span class="${match.winner===match.a?'winner':''}">${name(match.a)}${match.a===run.playerId?' · TOI':''}</span><span class="${match.winner===match.b?'winner':''}">${name(match.b)}${match.b===run.playerId?' · TOI':''}</span><small>${match.method==='simulated'?'Résultat CPU simulé':match.method==='played'?'Duel joué':'Rencontre à venir'}</small></article>`).join('')}</section>`).join('')}</div>${run.tournament.champion?`<p class="bracket-champion">✦ ${name(run.tournament.champion)} remporte la coupe.</p>`:''}`;
}
function showTournamentIntro() {
  const run = active?.run;
  if (!run || run.mode !== 'tournament' || run.index !== 0 || run.results.length) return;
  const lore = getTournamentLore(run.playerId);
  if (!lore) return;
  const rivalId = programTournamentRival(run);
  const intro = rivalId ? lore.intro : {
    title: 'La coupe du cirque',
    summary: 'Le tirage de ce tournoi est conservé. Remporte tes trois rencontres pour gagner la coupe ; les vainqueurs du tableau déterminent tes prochains adversaires.',
    dialogue: [],
  };
  const rivalNote = rivalId ? `${getFighter(rivalId).name} attend dans l’autre moitié du tableau` : 'Les prochains adversaires suivent les résultats du tableau';
  active.engine.pause(); controls.clear();
  showDialog(`<span class="ticket-label">LA COUPE DU CIRQUE</span><h2 id="modal-title">${escapeHTML(intro.title)}</h2><p class="story-intro">${escapeHTML(intro.summary)}</p>${intro.dialogue.length?`<div class="story-dialogue">${intro.dialogue.map(line=>`<blockquote><strong>${escapeHTML(line.speaker)}</strong><p>${escapeHTML(line.text)}</p></blockquote>`).join('')}</div>`:''}<p class="small-note">${lore.wins} duels joués · ${escapeHTML(rivalNote)} · ${escapeHTML(TOURNAMENT_NOTICE)}</p><div class="modal-actions"><button class="primary" data-action="resume">ENTRER EN SCÈNE</button><button class="secondary" data-action="bracket">Voir le tableau</button></div>`);
}
function tournamentEndingMarkup(playerId) {
  const lore = getTournamentLore(playerId);
  if (!lore) return '';
  return `<section class="story-ending tournament-ending"><h3>La coupe du cirque · ${escapeHTML(lore.endingTitle)}</h3><p>${escapeHTML(lore.ending)}</p><p class="small-note"><strong>Prix du spectacle.</strong> ${escapeHTML(lore.prize)}</p></section>`;
}
function showStoryBrief() {
  const fighter = getFighter(selection.fighters[0]);
  const brief = getStoryBrief(fighter.id);
  if (!brief) return;
  const unlocked = profile.stories.includes(fighter.id), rival = brief.rival;
  showDialog(`<span class="ticket-label">FEUILLE DE ROUTE · ${escapeHTML(STORY_NOTICE)}</span><h2 id="modal-title">${escapeHTML(brief.title)}</h2><p class="story-intro">${escapeHTML(brief.intro)}</p><div class="story-brief-stats"><div><b>${brief.opponentCount}</b>ADVERSAIRES À BATTRE</div><div><b>${escapeHTML(rival?.name || '—')}</b>RIVAL · ${rival?`CHAPITRE ${rival.index+1}`:'—'}</div><div><b>${unlocked?'✦':'◇'}</b>ÉPILOGUE ${unlocked?'DÉBLOQUÉ':'À DÉBLOQUER'}</div></div><div class="story-roadmap">${brief.chapters.map((chapter,index)=>`<article class="${index===rival?.index?'rival-chapter':''}"><span>CHAPITRE ${index+1}</span><h3>${escapeHTML(chapter.title)}</h3><p>${escapeHTML(getFighter(chapter.opponentId).name)} · ${escapeHTML(getStage(chapter.stageId).name)}</p>${index===rival?.index?'<b class="rival-tag">◆ RIVAL</b>':''}</article>`).join('')}</div><section class="story-ending ${unlocked?'':'locked-ending'}"><h3>Épilogue</h3><p>${unlocked?escapeHTML(brief.ending):'Termine les quatre rencontres pour débloquer et relire l’épilogue.'}</p></section><div class="modal-actions">${unlocked?'<button class="primary" data-action="story-ending-library">Relire l’épilogue</button>':''}<button class="secondary" data-action="close-modal">Fermer</button></div>`);
}
function showBracket() {
  if (!active?.run?.tournament) return;
  if (!active.finished) { active.engine.pause(); controls.clear(); }
  const run = active.pendingNext || active.run;
  const fromPause = modal.dataset.pauseView === 'main';
  const rivalNote = programTournamentRival(run) ? ' Ton rival ◆ est placé dans l’autre moitié du tableau : la coupe passe par lui.' : '';
  showDialog(`<span class="ticket-label">LA COUPE DU CIRQUE</span><h2 id="modal-title">Le tableau du tournoi</h2><p class="small-note">Tes rencontres se jouent dans l’arène. Les autres résultats sont simulés à partir du tirage du tournoi.${rivalNote}</p>${bracketMarkup(run)}${fromPause ? pauseFooter() : `<div class="modal-actions"><button class="primary" data-action="${active.finished?'result-screen':'resume'}">${active.finished?'Revenir au résultat':'Reprendre le duel'}</button></div>`}`,{pauseView:fromPause ? 'bracket' : ''});
}

function updateHUD() {
  if(!active || screen!=='fight')return;
  const s=active.engine.state;
  s.fighters.forEach((p,i)=>{
    const cue = fighterReadout(p);
    $(`#health-${i}`).style.width=`${cue.life/cue.maximum*100}%`;
    $(`#guard-${i}`).style.width=`${cue.guard}%`; $(`#meter-${i}`).style.width=`${cue.meter}%`;
    for (const [kind, value, text] of [['health',cue.life,`${number(cue.life)} / ${number(cue.maximum)}`],['guard',cue.guard,`${Math.round(cue.guard)} %`],['finale',cue.meter,`${Math.floor(cue.meter)} / ${cue.requiredMeter}`]]) {
      const track = $(`#${kind}-track-${i}`), readout = $(`#${kind}-value-${i}`);
      if (track.getAttribute('aria-valuenow') !== String(Math.round(value))) track.setAttribute('aria-valuenow', String(Math.round(value)));
      if (readout.textContent !== text) { readout.textContent = text; track.setAttribute('aria-valuetext', text); }
    }
    $(`#health-track-${i}`).classList.toggle('critical', cue.critical);
    $(`#finale-track-${i}`).classList.toggle('ready', cue.ready);
    const status = $(`#readability-status-${i}`); if (status.textContent !== cue.status) status.textContent = cue.status;
    $(`#hp-${i}`).textContent=number(p.life); $(`#resource-${i}`).textContent=`STAB. ${Math.round(p.r)}`; $(`#super-${i}`).textContent=`FINALE ${Math.round(p.meter)}%`;
    $(`#wins-${i}`).textContent=Array.from({length:s.roundsToWin},(_,n)=>n<s.wins[i]?'●':'○').join(' ');
    const combo = s.fighters[1-i].comboHits || 0;
    $(`#feedback-${i}`).textContent = p.feedbackT>0 ? p.feedback : combo>=2 ? `${combo} IMPACTS` : '';
  });
  if (profile.settings.enhancedReadability) fighterMarkers(s.fighters).forEach((marker, index) => { const node=$(`#fighter-marker-${index}`); node.style.left=`${marker.x/1280*100}%`; node.style.top=`${marker.y/720*100}%`; });
  $('#round-time').textContent=Number.isFinite(s.timer)?String(Math.max(0,Math.ceil(s.timer))).padStart(2,'0'):'∞';
  $('#round-label').textContent=active.replay?'REPLAY':`MANCHE ${s.round}`;
  let announcement='';
  if(s.phase==='intro')announcement=`<strong>ACTE ${s.round}</strong><span>${s.introRemaining>.6?'EN PLACE…':'EN SCÈNE !'}</span>`;
  if(s.phase==='roundOver'){
    const draw=!Number.isInteger(s.roundWinner)||s.roundWinner<0;
    announcement=`<strong>${draw?'ÉGALITÉ':escapeHTML(appearanceName(active.fighters[s.roundWinner])).toUpperCase()}</strong><span>${draw?'ON REJOUE CET ACTE':'REMPORTE LA MANCHE'}</span>`;
  }
  if(s.phase==='matchOver'){const draw=!Number.isInteger(s.winner)||s.winner<0;announcement=`<strong>${draw?'ÉGALITÉ':escapeHTML(appearanceName(active.fighters[s.winner])).toUpperCase()}</strong><span>${draw?'LE PUBLIC SALUE LES DEUX ARTISTES':'REMPORTE LE DUEL'}</span>`;}
  if(active.finisher&&!active.resultPresented)announcement='';
  if(announcement!==active.announcement && active.ready){$('#announcement').innerHTML=announcement;active.announcement=announcement;}
  if(active.training)updateTrainingHUD();
  if(active.challenge){const value=challengeValue();$('#challenge-bar').value=value;$('#challenge-value').textContent=`${Math.min(value,active.challenge.goal)}/${active.challenge.goal}`;$('#challenge-time').textContent=`${Math.ceil(Math.max(0,60-active.elapsed/60))} s`;}
}
function challengeValue() {return challengeProgress(active.challenge,active.stats[0]);}
function collectEvents(events) {
  collectMatchStats(active.stats,events,active.engine.state);
  if(active.engine.state.phase==='matchOver')active.finisher=profile.settings.finishers?(profile.settings.friendships?selectMatchFriendship(active.engine.state,events,{mode:active.mode,replay:active.replay,presentation:'friendship'}):selectMatchFinisher(active.engine.state,events,{mode:active.mode,replay:active.replay})):null;
  const cue = selectCombatCue(events, active.engine.state);
  if (cue) sound(cue);
}
function loop(now) {
  requestAnimationFrame(loop);
  finisherGallery?.tick(now,{visible:modal.open&&!document.hidden&&osVisible,reducedMotion:profile.settings.reducedMotion||reducedMotionPreference.matches});
  if (!active || screen !== 'fight' || modal.open || active.finished) controls.pollMenu(now, { disabled: !!bindingCapture || document.hidden || !osVisible, pauseMenu: !!modal.dataset.pauseView });
  if (active?.training?.frozen && screen === 'fight' && !modal.open && !active.finished && !document.hidden && osVisible) controls.pollFrozenTraining(stepTraining);
  const dt=Math.min(.1,Math.max(0,(now-previousTime)/1000)); previousTime=now;
  if(!active||screen!=='fight'||!active.ready)return;
  if(!active.finished&&!active.engine.paused&&!modal.open){
    if(active.engine.state.phase==='roundOver'){
      active.roundDelay+=dt;
      if(active.roundDelay>1.8){active.engine.nextRound();active.roundDelay=0;accumulator=0;controls.clear();}
    }else{
      accumulator+=dt*(active.training?.settings.speed||1);
      while(accumulator>=FIXED_DT&&!active.finished&&!active.engine.paused&&!modal.open){
        accumulator-=FIXED_DT;
        let inputs;
        if(active.replay){
          // Read only device pause/help commands; replay inputs remain authoritative.
          controls.poll(active.engine.state.fighters,false);
          if(active.engine.paused||modal.open)break;
          const next=active.replayIterator.next();if(next.done){finishReplay();break;}inputs=next.value;active.replayFrame++;
        }
        else inputs=sampleLiveInputs();
        if(active.engine.paused||modal.open)break;
        if(!active.replay&&active.mode!=='training'&&active.mode!=='challenge'&&active.recordFrames<72000){appendReplayFrame(active.record.runs,inputs);active.recordFrames++;}
        active.engine.step(FIXED_DT,inputs); collectEvents(active.engine.drainEvents());
        if(active.training)active.training.observe(active.engine.lastInputs||inputs);
        if(active.challenge&&active.engine.state.phase==='fight'){
          active.elapsed++;
          if(challengeValue()>=active.challenge.goal){finishChallenge(true);break;}
          if(active.elapsed>=3600){finishChallenge(false);break;}
        }
        if(active.engine.state.phase==='matchOver'){if(active.replay)finishReplay();else finishMatch();break;}
        if(active.engine.state.phase==='roundOver'){accumulator=0;break;}
      }
    }
  }
  if(!active)return;
  const phase=active.engine.state.phase;
  if(phase!==active.presentationPhase){active.presentationPhase=phase;active.presentationElapsed=0;}
  else if(!modal.open&&!document.hidden&&osVisible&&(!active.engine.paused||active.finished&&phase==='matchOver'))active.presentationElapsed+=dt;
  if(!modal.open&&!document.hidden&&osVisible&&(!active.engine.paused||active.finished))active.ambientElapsed+=dt;
  if(active.finished&&!active.replay&&phase==='matchOver'&&!active.resultPresented&&active.presentationElapsed>=(active.finisher&&!profile.settings.reducedMotion&&!reducedMotionPreference.matches?active.finisher.durationFrames/60:2.2))renderMatchResult();
  active.renderer.render(active.engine.state,{stage:active.stage,finisher:active.finisher&&!active.resultPresented?active.finisher:null,finisherBackdrop:active.finisherBackdrop,hitboxes:active.showHitboxes,reducedMotion:profile.settings.reducedMotion||reducedMotionPreference.matches,presentationFrame:Math.floor(active.presentationElapsed*60),ambientFrame:Math.floor(active.ambientElapsed*60)});updateHUD();
}
function storeReplay() {
  if(!active.recordFrames||active.recordFrames>=72000)return false;
  try{storage.setItem(REPLAY_KEY,JSON.stringify(active.record));return true;}catch{toast('Le replay ne peut pas être conservé dans ce navigateur.');return false;}
}
function finishMatch() {
  if (active.finished) return;
  active.finished = true; active.engine.pause(); controls.clear(); active.replaySaved = storeReplay();
  active.won = active.engine.state.winner === 0;
  const won = active.won, stats = active.stats[0];
  refreshStoredProfile();
  profile.stats.matches++; profile.stats[won?'wins':'losses']++; profile.stats.damage += stats.damage;
  if (active.run) {
    active.pendingNext = recordProgramResult(active.run,{won,health:active.engine.state.a.life});
    const next = active.pendingNext;
    // Persist the next encounter before showing its button. Reloading cannot award this duel twice.
    profile.program = next.status === 'active' ? next : null;
    if (active.mode === 'survival' && won) profile.stats.bestSurvival = Math.max(profile.stats.bestSurvival,next.index);
    if (next.status === 'complete') {
      profile.medals = [...new Set([...profile.medals,active.mode])];
      if (active.mode === 'story') profile.stories = [...new Set([...profile.stories,active.run.playerId])];
    } else if (next.status === 'eliminated' && !['survival','tournament'].includes(active.mode)) {
      // A loss in these modes permits retrying the same encounter after a reload.
      profile.program = retryProgram(next);
    }
  }
  profile.history.unshift({fighter:active.fighters[0].id,opponent:active.fighters[1].id,mode:active.mode,won,at:new Date().toISOString()});
  profile.history = profile.history.slice(0,12); persist(); syncAudio(); sound(won?'win':'lose');
  active.presentationPhase='matchOver'; active.presentationElapsed=0;
  $('.arena-wrap').classList.toggle('finishing',!!active.finisher);
  if (active.finisher) {
    const match = active;
    $('#arena').setAttribute('aria-label', match.finisher.title+(match.finisher.presentation==='friendship'?' — numéro d’amitié.':' — finale de spectacle.')+' Le résultat du duel est déjà enregistré.');
    // The result and skip button remain available while the illustrated set loads.
    void loadFinisherBackdrop(match.finisher).then(backdrop => { if (active === match && !match.resultPresented) match.finisherBackdrop = backdrop; });
  }
  const skip=document.createElement('button'); skip.className='primary outcome-skip'; skip.dataset.action='result-screen'; skip.textContent='Voir le résultat'; $('.arena-stage').append(skip); skip.focus({preventScroll:true});
}
function renderMatchResult() {
  if(!active?.finished)return;
  active.resultPresented=true; $('.outcome-skip')?.remove(); $('.arena-wrap')?.classList.remove('finishing');
  const won = active.won, run = active.run, next = active.pendingNext;
  const continuing = next?.status === 'active', completed = next?.status === 'complete';
  if (completed && active.mode === 'story' && !active.storyEndingPresented) {
    active.storyEndingPresented = true;
    openStoryReader(run.playerId,'epilogue','result'); return;
  }
  const visit = active.visit;
  const visitEnding = visit && won ? `<section class="visit-result" aria-label="Épilogue de l’escale"><img class="visit-art" src="${visitIllustration(visit.world, 'ending')}" alt="Épilogue illustré de ${escapeHTML(visit.title)}"><h3>${escapeHTML(visit.title)} · Épilogue</h3><p>${escapeHTML(visit.ending)}</p></section>` : '';
  const titleText = active.mode==='local' ? (active.engine.state.winner>=0?`${appearanceName(active.fighters[active.engine.state.winner])} remporte le duel`:'Le duel se termine sur une égalité') : won ? 'Le public en redemande.' : 'Un autre numéro t’attend.';
  const ending = completed && active.mode==='story' ? `<section class="story-ending"><h3>Épilogue · ${escapeHTML(getStoryRoute(run.playerId).title)}</h3><p>${escapeHTML(getStoryEnding(run.playerId))}</p><span class="small-note">${escapeHTML(STORY_NOTICE)}</span><button class="secondary" data-action="story-ending-result">Relire les trois tableaux</button></section>` : completed && active.mode==='tournament' ? tournamentEndingMarkup(run.playerId) : '';
  showDialog(`<span class="ticket-label">${won?'RAPPEL !':'FIN DE L’ACTE'}</span><h2 id="modal-title">${escapeHTML(titleText)}</h2>
    <p class="result-copy">${run?`${run.index+1}/${run.opponents.length} rencontres. `:''}${continuing?'La prochaine scène est prête et sauvegardée.':completed?'Le programme est terminé. Une médaille a été ajoutée au profil.':run&&['tournament','survival'].includes(active.mode)?'Ce parcours est terminé. Rejouer démarre une nouvelle tentative.':active.replaySaved?'Le duel a été enregistré dans les replays locaux.':'Le duel est terminé. Son replay n’a pas pu être conservé.'}${continuing&&active.mode==='survival'?` Santé au prochain duel : ${number(next.health)}.`:''}</p>
    ${resultStats(active.stats[0])}${ending}${visitEnding}
    <div class="modal-actions">${continuing?'<button class="primary" data-action="next-fight">SCÈNE SUIVANTE ↗</button>':'<button class="primary" data-action="rematch">REJOUER</button>'}${run?.tournament?'<button class="secondary" data-action="bracket">Voir le tableau</button>':''}${visit ? '<button class="secondary" data-action="visits">Autres escales</button>' : ''}<button class="secondary" data-action="select-again">Changer d’affiche</button><button class="secondary" data-action="home">Accueil</button></div>`);
}

function resultStats(stat){return `<div class="result-stats"><div><b>${number(stat.damage)}</b>DÉGÂTS</div><div><b>${stat.hits}</b>IMPACTS</div><div><b>${stat.combo}</b>MEILLEUR COMBO</div></div>`;}
function finishChallenge(success){
  active.finished=true;active.engine.pause();controls.clear();
  if(success){refreshStoredProfile();profile.challenges=[...new Set([...profile.challenges,active.challenge.id])];persist();sound('win');}
  showDialog(`<span class="ticket-label">${success?'DÉFI RÉUSSI':'FIN DE LA RÉPÉTITION'}</span><h2 id="modal-title">${escapeHTML(active.challenge.name)}</h2><p class="result-copy">${success?'Objectif atteint. Caine a pris note de ta performance.':'Le temps est écoulé. Consulte les techniques et essaie une nouvelle approche.'}</p>${resultStats(active.stats[0])}<div class="modal-actions"><button class="primary" data-action="rematch">Réessayer</button><button class="secondary" data-action="challenges">Autres défis</button><button class="secondary" data-action="home">Accueil</button></div>`);
}
function finishReplay(){active.finished=true;active.engine.pause();showDialog(`<span class="ticket-label">ARCHIVES DU SPECTACLE</span><h2 id="modal-title">Fin du replay</h2><p class="result-copy">${number(active.replayFrame)} images rejouées avec la graine et les commandes du duel. Cette lecture n’ajoute aucun résultat au profil.</p><div class="modal-actions"><button class="primary" data-action="repeat-replay">Revoir</button><button class="secondary" data-action="home">Accueil</button></div>`);}
function pauseMenuButton(action, label) {
  return `<button class="pause-option" data-action="${action}"><span>${label}</span><span aria-hidden="true">›</span></button>`;
}
function pauseFooter() {
  return '<div class="pause-footer"><button class="secondary" data-action="pause-back">← Pause</button><button class="primary" data-action="resume">Reprendre</button></div>';
}
function pauseGame(reason = '', focusAction = 'resume') {
  if (!active || active.finished || screen !== 'fight') return;
  active.engine.pause(); controls.clear(); accumulator = 0;
  if (reason && modal.open) { syncAudio(); return; }
  const mode = active.replay ? 'Replay' : MODES.find(item => item.id === active.mode)?.name;
  showDialog(`<span class="ticket-label">${escapeHTML(mode)} · Manche ${active.engine.state.round}</span><h2 id="modal-title">Entracte</h2>
    <p class="pause-bill">${active.fighters.map(f => escapeHTML(appearanceName(f))).join(' <i>×</i> ')}<small>${escapeHTML(active.stage.name)}</small></p>
    ${reason ? `<p class="small-note">${escapeHTML(reason)}</p>` : ''}
    <div class="pause-menu" data-menu-group><button class="primary" data-action="resume">${active.replay ? 'Reprendre la lecture' : 'Reprendre le combat'} <span aria-hidden="true">→</span></button>
    ${pauseMenuButton('movelist','Liste des coups')}${pauseMenuButton('controls','Commandes')}${active.training ? pauseMenuButton('training-tools','Laboratoire d’entraînement') : ''}${active.run?.mode === 'tournament' ? pauseMenuButton('bracket','Tableau du tournoi') : ''}
    ${pauseMenuButton('fullscreen',document.fullscreenElement ? 'Quitter le plein écran' : 'Plein écran')}
    ${pauseMenuButton('select-again','Changer d’affiche')}${pauseMenuButton('home','Accueil')}${embedded ? pauseMenuButton('return-os','Bureau CainOS') : ''}</div>`, {pauseView:'main'});
  modal.querySelector(`[data-action="${focusAction}"]`)?.focus({preventScroll:true});
}
function resumeGame(){
  if (!active || active.finished) return;
  if (active.storyPending) { showStoryScene(); return; }
  closeDialog(); active.engine.pause(active.training?.frozen || false);
  accumulator = 0; previousTime = performance.now(); controls.clear();
  $('#arena')?.focus({preventScroll:true}); syncAudio(); confirmAction();
}
function backFromPause() {
  const view = modal.dataset.pauseView;
  if (view && view !== 'main') { pauseGame('',view); return true; }
  if (view === 'main') { resumeGame(); return true; }
  return false;
}
function moveSideLabel(side) {
  if (active.engine.config.cpu[side]) return 'CPU';
  if (side === 1 && ['training','challenge'].includes(active.mode)) return 'Mannequin';
  return 'Joueur ' + (side + 1);
}
function showMoveList(side = 0) {
  if (!active || active.finished) return;
  active.engine.pause(); controls.clear();
  const fighter = active.fighters[side], label = moveSideLabel(side);
  const appearance = COMBAT_COSTUMES.find(item => item.id === fighter.costume);
  showDialog(`<span class="ticket-label">Pause · ${escapeHTML(active.stage.name)}</span><h2 id="modal-title">Liste des coups</h2>
    <div class="pause-artists" data-menu-group aria-label="Techniques du combattant">${active.fighters.map((artist,i) => `<button data-move-side="${i}" aria-pressed="${side === i}"><small>${moveSideLabel(i)}</small><b>${escapeHTML(appearanceName(artist))}</b></button>`).join('')}</div>
    <p class="pause-kit"><strong>${escapeHTML(appearanceName(fighter))}</strong> · ${escapeHTML(appearance?.name || 'Apparence originale')}</p>
    ${moveTable(fighter,side,label)}
    <p class="small-note">Avant et arrière suivent l’orientation du combattant. Accroupis-toi pour garder les coups bas. Une saisie traverse la garde.</p>${pauseFooter()}`, {pauseView:'movelist'});
  modal.querySelector(`[data-move-side="${side}"]`).focus({preventScroll:true});
}
function showTrainingTools() {
  if (!active?.training || active.finished) return;
  active.engine.pause(); controls.clear();
  showDialog(`<span class="ticket-label">Pause · Entraînement</span><h2 id="modal-title">Laboratoire</h2>${trainingMarkup()}${pauseFooter()}`,{pauseView:'training-tools'});
  updateTrainingHUD();
}
function stepTraining() {
  if (!active?.training?.frozen || !active.ready || active.finished) return;
  const lab = active.training, actors = active.engine.state.fighters;
  // While the menu is open, a deliberate frame uses neutral physical controls.
  // On the arena the same step consumes the real buffered keyboard/pad/touch input.
  active.engine.setTraining({...lab.settings,dummy:lab.drivesDummy?'playback':lab.settings.dummy});
  const inputs = modal.open ? lab.sample([{},{}],actors) : sampleLiveInputs();
  active.engine.stepFrame(inputs); collectEvents(active.engine.drainEvents());
  lab.observe(active.engine.lastInputs || inputs); updateHUD();
}
function showControls(){
  const inFight = active && !active.finished && screen === 'fight';
  if(active&&!active.finished)active.engine.pause();controls.clear();
  showDialog(`<span class="ticket-label">LE CARNET DES RÉPÉTITIONS</span><h2 id="modal-title">Les commandes</h2><div class="keys-grid">${[0,1].map(player=>`<section><h3>Joueur ${player+1}${player?' · duel local':''}</h3><dl class="controls-list">${BINDING_ACTIONS.map(({id,label})=>`<div><dt>${escapeHTML(label)}</dt><dd><kbd>${escapeHTML(binding(id,player))}</kbd></dd></div>`).join('')}</dl></section>`).join('')}<section><h3>Manette standard</h3><p>Stick / croix : déplacement<br>A / × : saut · X / □ : léger<br>Y / △ : fort · B / ○ : spécial<br>LB / L1 : garde · RB / R1 : saisie<br>RT / R2 : dash · L3 : finale · R3 : ressource<br>Start / Options : pause</p><p>Menus : stick / croix pour naviguer, A / × pour choisir, B / ○ pour revenir.</p></section><section><h3>Les combinaisons</h3><p>Accroupi + léger : coup bas.<br>Bas, avant ou arrière + spécial : technique directionnelle. Avant est toujours dirigé vers le rival.<br>Garde + accroupi : garde basse.<br>Une saisie traverse la garde ; la touche de saisie permet aussi une déchope au bon moment.</p><p><kbd>Échap</kbd> met en pause. Les réglages permettent de modifier les touches de chaque joueur.</p></section></div>${inFight ? pauseFooter() : '<div class="modal-actions"><button class="primary" data-action="close-modal">Fermer</button></div>'}`, {pauseView:inFight ? 'controls' : ''});
}

function download(name,value){const url=URL.createObjectURL(new Blob([JSON.stringify(value,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),10000);}
function readSavedReplay(){const raw=storage.getItem(REPLAY_KEY);if(!raw)throw new Error('Termine un duel pour disposer d’un replay.');return validateReplay(JSON.parse(raw),COMBAT_FIGHTERS.map(f=>f.id),ALL_STAGES.map(s=>s.id));}
async function replayLast(){try{const replay=readSavedReplay();await startMatch({mode:'versus',replay});}catch(error){toast(error.message);}}
function navigate(next){
  if(active&&!active.finished&&screen==='fight'){
    active.engine.pause();controls.clear();showDialog(`<span class="ticket-label">ENTRACTE</span><h2 id="modal-title">Quitter cette rencontre ?</h2><p class="result-copy">Le duel en cours ne sera pas ajouté au palmarès.</p><div class="modal-actions"><button class="primary" data-action="resume">Reprendre</button><button class="secondary" data-leave="${next}">Quitter le duel</button></div>`);return;
  }
  completeNavigation(next);
}
function completeNavigation(next){closeDialog();active=null;controls.clear();if(next==='codex')renderCodex();else if(next==='archives')renderArchives();else if(next==='settings')renderSettings();else renderHome();}
function captureBinding(button) {
  bindingCapture={player:Number(button.dataset.bindPlayer),action:button.dataset.bindAction,slot:Number(button.dataset.bindSlot)};
  controls.clear();
  const action=BINDING_ACTIONS.find(a=>a.id===bindingCapture.action);
  showDialog(`<span class="ticket-label">JOUEUR ${bindingCapture.player+1} · CLAVIER</span><h2 id="modal-title">${escapeHTML(action.label)}</h2><p class="result-copy">Appuie sur la touche souhaitée. Échap annule.${bindingCapture.slot?' Retour arrière retire cette alternative.':''}</p><p id="binding-error" class="binding-error" role="status"></p><div class="modal-actions"><button class="secondary" data-action="close-modal">Annuler</button></div>`);
}
function navigateMenu(action) {
  if(bindingCapture||document.hidden||!osVisible)return;
  if (action === 'resume' && modal.dataset.pauseView) { resumeGame(); return; }
  if(storyReader&&action==='back'){leaveStoryReader();return;}
  if(action==='back'){
    if(modal.open){if(backFromPause())return;if(active&&screen==='fight'){if(!active.finished)resumeGame();}else closeDialog();}
    else if (screen === 'select' && main.querySelector('[data-selection-step="stages"]')) renderSelect('[data-action="choose-stage"]');
    else if (screen === 'select' && selection.mode === 'challenge') renderChallenges();
    else if(screen!=='home')navigate('home');
    return;
  }
  const scope=modal.open?modal:document;
  // A gamepad cannot enter text: skip editors so focus never gets stranded there.
  const items = menuItems(scope, { gamepad: true });
  if(!items.length)return;
  const focused=document.activeElement, index=items.indexOf(focused);
  if(action==='select'){
    if(index<0){items[0].focus();return;}
    if(focused.tagName==='SELECT')return;
    focused.click();return;
  }
  if(index>=0&&['left','right'].includes(action)&&['SELECT','INPUT'].includes(focused.tagName)){
    if(focused.tagName==='SELECT')focused.selectedIndex=Math.max(0,Math.min(focused.options.length-1,focused.selectedIndex+(action==='right'?1:-1)));
    else if(focused.type==='range')focused.value=String(Math.max(Number(focused.min),Math.min(Number(focused.max),Number(focused.value)+(action==='right'?1:-1)*Number(focused.step||.05))));
    else return;
    focused.dispatchEvent(new Event('change',{bubbles:true}));return;
  }
  moveMenuFocus(items, action);
}
async function handleClick(event){
  const button=event.target.closest('button');if(!button||button.disabled)return;
  const unlock = audio.unlock();
  const confirmsAfterSuccess = ['reset-bindings','save-recovered-profile','resume','story-start'].includes(button.dataset.action) || button.id === 'confirm-import';
  if (!confirmsAfterSuccess) void unlock.then(() => sound(button.dataset.action==='home'||button.dataset.action==='close-modal'?'back':'select'));
  try{
    if(button.dataset.moveSide !== undefined) { showMoveList(Number(button.dataset.moveSide)); return; }
    if (button.hasAttribute('data-settings-section')) {
      const section = main.querySelectorAll('.settings-block')[Number(button.dataset.settingsSection)];
      const pane = main.querySelector('.settings-pages');
      if (section && pane) {
        pane.scrollTop += section.getBoundingClientRect().top - pane.getBoundingClientRect().top;
        const heading = section.querySelector('h2');
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
      return;
    }
    if(button.dataset.bindAction){captureBinding(button);return;}
    if(button.dataset.nav){navigate(button.dataset.nav);return;}
    if(button.dataset.leave){completeNavigation(button.dataset.leave);return;}
    if(button.dataset.visit){renderVisits(button.dataset.visit);return;}
    if(button.dataset.playVisit){await playVisit(button.dataset.playVisit);return;}
    if(button.dataset.mode){chooseMode(button.dataset.mode);return;}
    if(button.dataset.challenge){selection.challenge=button.dataset.challenge;selection.mode='challenge';selection.side=0;renderSelect();return;}
    if(button.dataset.side){selection.side=Number(button.dataset.side);updateRosterChoices();return;}
    if(button.dataset.fighter){if(selectArtist(selection.side,button.dataset.fighter)){refreshChosenFighter(selection.side);announceSelection(selection.side);}return;}
    if(button.dataset.undoSelection!==undefined){undoSelection(Number(button.dataset.undoSelection));return;}
    if(button.dataset.stage){selection.stage=button.dataset.stage;projectStage(getStage(selection.stage));return;}
    if(button.dataset.finaleFighter){await showFinisherGallery(button.dataset.finaleFighter);return;}
    if(button.dataset.finaleId){await showFinisherGallery(button.dataset.finaleArtist,button.dataset.finaleId,$('#finale-costume')?.value||'');return;}
    if(button.dataset.codex){codexId=button.dataset.codex;renderCodex();return;}
    if(button.dataset.practice){selection.fighters[0]=button.dataset.practice;selection.variants[0]='';chooseMode('training');return;}
    if(button.dataset.page){archivePage+=Number(button.dataset.page);renderArchives();return;}
    if(button.dataset.appearance){await showAppearance(button.dataset.appearance);return;}
    if(button.dataset.tryAppearance){
      const variant=COMBAT_COSTUMES.find(v=>v.id===button.dataset.tryAppearance);
      const fighter=variant?getFighter(variant.fighterId):COMBAT_FIGHTERS.find(f=>f.id===button.dataset.tryAppearance);
      if(!fighter)return;
      selection.fighters[0]=fighter.id;selection.variants[0]=variant?.id||'';selection.mode='training';selection.side=0;
      closeDialog();await startMatch({mode:'training'});return;
    }
    switch(button.dataset.action){
      case 'finale-toggle':finisherGallery?.toggle();break;
      case 'finale-replay':finisherGallery?.replay();break;
      case 'visits':renderVisits(active?.visit?.world);break;
      case 'choose-stage':renderStageSelect();break;
      case 'choose-fighters':renderSelect('[data-action="choose-stage"]');break;
      case 'start':await requestStart();break;
      case 'start-new':await startMatch();break;
      case 'resume-program':if(profile.program)await startMatch({mode:profile.program.mode,run:profile.program});break;
      case 'story-start':if(active?.storyPending&&storyReader?.presentation.panels[storyReader.presentation.index].kind==='chapter'){active.storyPending=false;resumeGame();}break;
      case 'story-next':moveStoryReader(1);break;
      case 'story-prev':moveStoryReader(-1);break;
      case 'story-skip':skipStoryReader();break;
      case 'story-done':case 'story-leave':leaveStoryReader();break;
      case 'story-preview':openStoryReader(selection.fighters[0],'prologue','library');break;
      case 'story-brief':showStoryBrief();break;
      case 'story-ending-library':if(profile.stories.includes(selection.fighters[0]))openStoryReader(selection.fighters[0],'epilogue','library');break;
      case 'story-ending-result':if(active?.mode==='story'&&active.pendingNext?.status==='complete')openStoryReader(active.run.playerId,'epilogue','result');break;
      case 'bracket':showBracket();break;
      case 'result-screen':renderMatchResult();break;
      case 'reset-bindings':{profile.settings=cleanSettings({...profile.settings,bindings:DEFAULT_BINDINGS});const saved=persist();renderSettings();if(saved){confirmAction();toast('Touches par défaut rétablies.');}break;}
      case 'save-recovered-profile':if(profileRecovered){const source=profileRecovered;if(persist()){main.focus({preventScroll:true});confirmAction();toast(source==='backup'?'Le profil récupéré est enregistré.':'Le profil de cette session est enregistré.');}}break;
      case 'offline-retry':await offline.init();if(offline.getState().ready)toast('Le mode hors ligne est prêt.');break;
      case 'offline-prepare':await offline.prepare();toast('Le spectacle est prêt pour une visite hors ligne.');break;
      case 'offline-clear':await offline.clearAssets();toast('Illustrations libérées. Le profil est conservé.');break;
      case 'offline-install':await offline.install();break;
      case 'offline-update':await offline.applyUpdate();break;
      case 'pause':pauseGame();break;
      case 'pause-back':backFromPause();break;
      case 'training-tools':showTrainingTools();break;
      case 'resume':resumeGame();break;
      case 'movelist':showMoveList();break;
      case 'controls':showControls();break;
      case 'close-modal':closeDialog();break;
      case 'home':closeDialog();renderHome();break;
      case 'select-again':closeDialog();active=null;renderSelect();break;
      case 'challenges':closeDialog();active=null;renderChallenges();break;
      case 'rematch':{const run=active.pendingNext?.status==='eliminated'?retryProgram(active.pendingNext):null;await startMatch({mode:active.mode,run,visit:active.visit});break;}
      case 'next-fight':if(active.pendingNext?.status==='active')await startMatch({mode:active.mode,run:active.pendingNext});break;
      case 'reset-training':resetTraining();break;
      case 'training-freeze':if(active?.training){active.training.setFrozen(!active.training.frozen);active.engine.pause(modal.open || active.training.frozen);accumulator=0;controls.clear();updateTrainingHUD();syncAudio();}break;
      case 'training-step':stepTraining();break;
      case 'training-history':if(active?.training){active.training.clearHistory();updateTrainingHUD();}break;
      case 'training-record':if(active?.training){if(active.training.mode==='recording')active.training.stop();else{resetTraining();active.training.startRecording();}controls.clear();updateTrainingHUD();}break;
      case 'training-play':if(active?.training?.tape.length){resetTraining();active.training.startPlayback($('#training-loop').checked);controls.clear();updateTrainingHUD();}break;
      case 'training-stop':if(active?.training){active.training.stop();controls.clear();updateTrainingHUD();}break;
      case 'training-clear':if(active?.training){active.training.clearTape();controls.clear();updateTrainingHUD();}break;
      case 'fullscreen': await toggleGameFullscreen(); break;
      case 'return-os':
        if (embedded) {
          if (document.fullscreenElement || document.webkitFullscreenElement) await toggleGameFullscreen();
          window.parent.postMessage({ type: 'encore:return-os' }, location.origin);
        }
        break;
      case 'export-profile':download('Digital_Circus_Encore_Profil.json',profile);break;
      case 'import-profile':$('#import-profile').click();break;
      case 'last-replay':await replayLast();break;
      case 'repeat-replay':await startMatch({mode:'versus',replay:active.replaySource});break;
      case 'export-replay':download('Digital_Circus_Encore_Replay.json',readSavedReplay());break;
      case 'import-replay':$('#import-replay').click();break;
    }
  }catch(error){console.error(error);toast(`Impossible de terminer l’action : ${error.message}`);if(active&&!active.finished)pauseGame('Le jeu a été mis en pause après une erreur.');}
  finally {
    // Rebuilt rosters and lists keep keyboard/gamepad focus on the chosen item.
    if (!button.isConnected && !modal.open && screen !== 'fight') {
      const attribute = ['data-fighter','data-side','data-stage','data-codex','data-page','data-action'].find(name=>button.hasAttribute(name));
      if (attribute) main.querySelector(`[${attribute}="${CSS.escape(button.getAttribute(attribute))}"]`)?.focus({preventScroll:true});
    }
  }
}
document.addEventListener('click',handleClick);
main.addEventListener('pointerdown', event => {
  if (event.pointerType === 'touch' && screen === 'fight' && !modal.open && active?.training?.frozen &&
      (event.target.closest('[data-control]') || event.target.id === 'arena')) stepTraining();
});
document.addEventListener('keydown', event => {
  if (bindingCapture || document.hidden || !osVisible) return;
  if (screen === 'fight' && !modal.open) {
    if (event.code === 'F7' && !event.repeat && active?.training?.frozen) { event.preventDefault(); stepTraining(); }
    return;
  }
  if (screen === 'select' && !modal.open && event.key === 'Escape' && !event.repeat) {
    if (event.target.id === 'roster-search' && event.target.value) return;
    event.preventDefault(); navigateMenu('back'); return;
  }
  navigateKeyboardGroup(event);
});
document.addEventListener('keydown',event=>{
  void audio.unlock();
  if(!bindingCapture)return;
  event.preventDefault();event.stopImmediatePropagation();
  if(event.repeat)return;
  if(event.code==='Escape'){closeDialog();return;}
  if(event.altKey||event.metaKey||(event.ctrlKey&&!event.code.startsWith('Control'))){$('#binding-error').textContent='Choisis une touche seule, sans raccourci du navigateur.';return;}
  const {player,action,slot}=bindingCapture;
  const value=event.code==='Backspace'&&slot===1?null:event.code;
  const result=rebindAction(profile.settings.bindings,player,action,value,slot);
  if(!result.ok){$('#binding-error').textContent=result.error;return;}
  profile.settings=cleanSettings({...profile.settings,bindings:result.bindings});const saved=persist();controls.clear();closeDialog();renderSettings();
  main.querySelector(`[data-bind-player="${player}"][data-bind-action="${action}"][data-bind-slot="${slot}"]`)?.focus();
  if(saved){confirmAction();toast('Commande enregistrée.');}
},true);
document.addEventListener('change',event=>{
  const target=event.target;
  if(target.dataset.setting){const key=target.dataset.setting;const value=target.type==='checkbox'?target.checked:['seconds','rounds','volume','musicVolume','ambienceVolume'].includes(key)?Number(target.value):target.value;profile.settings=cleanSettings({...profile.settings,[key]:value});persist();applySettings();if(key==='layout'){renderSettings();$('[data-setting="layout"]').focus();}return;}
  if (target.dataset.costumeFilter) {
    const picker = target.closest('[data-costume-picker]');
    const id = picker.dataset.costumePicker, select = picker.querySelector('#' + id);
    const filter = costumeFilters.get(id);
    filter[target.dataset.costumeFilter] = target.value;
    const style = picker.querySelector('[data-costume-filter="style"]');
    style.disabled = filter.series === 'circus';
    if (target.dataset.costumeFilter === 'series') {
      if (!crossoverStylesFor(filter.series, filter.fighter).includes(filter.style)) filter.style = '';
      style.innerHTML = interpretationOptions(filter);
    }
    select.innerHTML = costumeOptions(getFighter(picker.dataset.owner), select.value, picker.dataset.original, filter, id.startsWith('variant-') ? selection.mode : 'training');
    return;
  }
  if(target.id.startsWith('variant-')){const side=Number(target.id.at(-1));const changed=selectArtist(side,selection.fighters[side],target.value);refreshSelectionArtist(side);if(changed)announceSelection(side);}
  if(target.id==='finale-costume'&&finisherGallery){const entry=finisherGallery.entry;void showFinisherGallery(entry.fighterId,entry.id,target.value).catch(error=>toast(error.message));return;}
  if(target.id==='wardrobe-variant'){void showAppearance(target.value,true).catch(()=>toast('Cette apparence ne peut pas être affichée.'));return;}
  if(target.id==='select-difficulty'){profile.settings.difficulty=target.value;persist();}
  if(target.id==='archive-filter'){archiveFilter=target.value;archivePage=0;renderArchives();}
  if(target.id.startsWith('training-')&&active?.training){
    const lab=active.training;
    if(target.id==='training-dummy')lab.stop();
    lab.setSettings({dummy:$('#training-dummy').value,speed:Number($('#training-speed').value),freeMeter:$('#training-meter').checked,freeResource:$('#training-resource').checked,autoheal:$('#training-heal').checked});
    lab.loop=$('#training-loop').checked;
    active.engine.setTraining({...lab.settings,dummy:lab.drivesDummy?'playback':lab.settings.dummy});
    active.showHitboxes=$('#training-boxes').checked;accumulator=0;controls.clear();updateTrainingHUD();
  }
});
document.addEventListener('input', event => {
  if (event.target.id === 'roster-search') { filterRoster(event.target.value); return; }
  if (event.target.id !== 'archive-search') return;
  const input = event.target;
  archiveQuery = input.value; clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    searchTimer = null;
    // A pending search belongs to its screen and current editor. Navigation,
    // filters or another render must not bring back an abandoned archive view.
    if (screen !== 'archives' || !input.isConnected) return;
    const focused = document.activeElement === input;
    const selection = [input.selectionStart, input.selectionEnd, input.selectionDirection];
    archivePage = 0; renderArchives();
    if (focused) {
      const replacement = $('#archive-search');
      replacement.focus({ preventScroll: true }); replacement.setSelectionRange(...selection);
    }
  }, 200);
});
modal.addEventListener('cancel',event=>{
  event.preventDefault();
  if(storyReader){leaveStoryReader();return;}
  if(backFromPause())return;
  if(active&&screen==='fight'){
    // Results contain the only continuation controls for a campaign or replay.
    if(!active.finished)resumeGame();
  }else closeDialog();
});
modal.addEventListener('keydown',event=>{
  if(!storyReader||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||!['ArrowLeft','ArrowRight'].includes(event.key))return;
  if(event.target.closest('input,select,textarea,summary,a'))return;
  event.preventDefault();moveStoryReader(event.key==='ArrowLeft'?-1:1);
});
window.addEventListener('blur',()=>{if(active&&screen==='fight'&&!active.finished&&!modal.open)pauseGame('La fenêtre a perdu le focus. Reprends lorsque tu es prêt.');});
document.addEventListener('visibilitychange',()=>{if(document.hidden){finisherGallery?.suspendClock();if(active&&!active.finished)pauseGame('Le jeu a été masqué. La rencontre est suspendue.');}syncAudio();});
window.addEventListener('message',event=>{if(!embedded||event.source!==window.parent||event.origin!==location.origin)return;if(event.data?.type==='cainos:combat:visibility'){osVisible=event.data.active!==false;if(!osVisible){finisherGallery?.suspendClock();controls.clear();if(active&&!active.finished)pauseGame('La fenêtre de combat a été masquée dans CainOS.');}syncAudio();}});
window.addEventListener('storage', event => {
  if (event.key !== SAVE_KEY || profileDirty) return;
  const latest = readProfileState(storage);
  if (['primary', 'empty'].includes(latest.source)) {
    profile = latest.profile; profileRecovered = null;
  } else {
    // Keep the valid live profile, including when the available backup lags it.
    // A missing primary remains an explicit deletion handled above.
    profileRecovered ||= 'memory';
  }
  applySettings();
  if (screen === 'settings') renderSettings(); else if (screen === 'home') renderHome();
});
$('#import-profile').addEventListener('change',async event=>{
  const file=event.target.files[0];event.target.value='';if(!file)return;
  try{if(file.size>2_000_000)throw new Error('Ce fichier de profil est trop volumineux.');const imported=validateProfile(JSON.parse(await file.text()));showDialog('<span class="ticket-label">PROFIL IMPORTÉ</span><h2 id="modal-title">Remplacer ce profil local ?</h2><p class="result-copy">Les réglages et le palmarès de ce navigateur seront remplacés par ceux du fichier choisi.</p><div class="modal-actions"><button class="primary" id="confirm-import">Importer ce profil</button><button class="secondary" data-action="close-modal">Annuler</button></div>');$('#confirm-import').addEventListener('click',()=>{profile=imported;const saved=persist();applySettings();closeDialog();renderSettings();if(saved){confirmAction();toast('Profil importé.');}},{once:true});}catch(error){toast(error.message);}
});
$('#import-replay').addEventListener('change',async event=>{
  const file=event.target.files[0];event.target.value='';if(!file)return;
  try{if(file.size>2_000_000)throw new Error('Ce replay est trop volumineux.');const replay=validateReplay(JSON.parse(await file.text()),COMBAT_FIGHTERS.map(f=>f.id),ALL_STAGES.map(s=>s.id));await startMatch({mode:'versus',replay});}catch(error){toast(error.message);}
});
// A read-only view enables QA without injecting commands into game logic.
window.Encore=Object.freeze({version:GAME_VERSION,get screen(){return screen;},get ready(){return active?.ready||false;},get paused(){return active?.engine.paused||false;},get snapshot(){return active?.engine.getSnapshot()||null;},get training(){return active?.training?.snapshot(active.engine.state.fighters)||null;},get finales(){return finisherGallery?.snapshot||null;},get presentation(){return active?{finisherId:active.finisher?.id||null,finisherDuration:active.finisher?.durationFrames||0,phase:active.presentationPhase,frames:Math.floor(active.presentationElapsed*60),resultPresented:active.resultPresented}:null;},get stats(){return active?JSON.parse(JSON.stringify(active.stats.map(s=>({...s,unique:[...s.unique]})))):null;},get profile(){return JSON.parse(JSON.stringify(profile));},get program(){return active?.run?JSON.parse(JSON.stringify(active.pendingNext||active.run)):null;},get offline(){return offline.getState();},get audio(){return audio.diagnostics;}});
applySettings();renderHome();requestAnimationFrame(loop);void offline.init();
