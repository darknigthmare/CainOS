/**
 * Quiet original stage atmospheres. No episode recording, dialogue or score.
 * These textures describe the game's spaces; they are not canonical sound cues.
 * Each cycle is finite and uses at most four voices. There is no engine RNG.
 */
import { SIDESHOW_STAGES } from './sideshow-stages-20261214.mjs';
import { CONTINUATION_20261214_STAGES } from './continuation-stages-20261214-b.mjs';
import { CONTINUATION_20261214_C_STAGES } from './continuation-stages-20261214-c.mjs';
const freeze = value => {
  if (value && typeof value === 'object') {
    Object.values(value).forEach(freeze);
    Object.freeze(value);
  }
  return value;
};
const tone = (from, to, duration, delay, waveform = 'sine', level = .018) => ({
  kind: 'tone', from, to, duration, delay, waveform, level,
});
const air = (from, to, duration, delay, filter = 'lowpass', level = .025, q = .7) => ({
  kind: 'noise', from, to, duration, delay, filter, level, q,
});
const ambience = (id, title, description, periodSeconds, layers) => ({
  id, title, description, periodSeconds, layers,
  provenance: 'Ambiance procédurale originale Encore ; aucun enregistrement de la série.',
});
const sideshowAmbiences = {
  sideshowtrain: ambience('sideshowtrain', 'Boiseries en mouvement', 'Un roulement sourd et deux petits chocs de rail dans le wagon ; création sonore Encore.', 6.6, [
    air(195, 175, 2.4, 0, 'lowpass', .016), tone(135, 75, .10, 2.7, 'triangle', .009),
    tone(158, 89, .10, 3.02, 'triangle', .007), air(320, 260, 1.6, 4.2, 'lowpass', .011),
  ]),
  sideshowroof: ambience('sideshowroof', 'Vent sur les wagons', 'Deux passages de vent et une vibration métallique espacée au-dessus du convoi ; création sonore Encore.', 8.6, [
    air(780, 1650, 2.2, 0, 'bandpass', .017, .5), tone(185, 97, .24, 2.8, 'triangle', .009),
    air(1700, 920, 2.1, 4.5, 'bandpass', .014, .5),
  ]),
};
const continuationAmbiences = {
  pomniroom: ambience('pomniroom', 'Chambre silencieuse', 'Un souffle feutré et un léger craquement du bois ; création sonore Encore.', 10.7, [
    air(310, 260, 2.0, 0, 'lowpass', .009), tone(157, 111, .24, 4.7, 'triangle', .006),
  ]),
  therapyroom: ambience('therapyroom', 'Entre deux questions', 'Un souffle doux sous les pauses de la mélodie ; création sonore Encore.', 11.6, [
    air(420, 350, 2.7, 0, 'lowpass', .008), tone(196, 194, 1.1, 5.2, 'sine', .005),
  ]),
  caoffice: ambience('caoffice', 'Ventilateurs des terminaux', 'Ronflement électrique faible et ventilation des postes ; création sonore Encore.', 9.9, [
    tone(120, 121, 2.0, 0, 'sine', .008), air(510, 420, 2.6, 2.4, 'lowpass', .011), tone(182, 180, .8, 6.7, 'sine', .005),
  ]),
};
const continuationCAmbiences = {
  pillowfort: ambience('pillowfort', 'Un refuge de tissu', 'Souffle amorti par les coussins et faible ronflement synthétique du terminal ; création sonore Encore.', 11.9, [
    air(240, 190, 2.8, 0, 'lowpass', .007), tone(120, 122, 1.8, 5.3, 'sine', .005),
  ]),
  presidentoffice: ambience('presidentoffice', 'Parquet et rideaux', 'Air feutré et léger craquement du bois ; création sonore Encore, sans voix ni enregistrement de l’épisode.', 10.9, [
    air(350, 290, 2.4, 0, 'lowpass', .008), tone(168, 93, .26, 4.9, 'triangle', .006),
  ]),
  traincanyon: ambience('traincanyon', 'Brise sous la charpente', 'Deux passages de vent sec et une résonance métallique lointaine ; création sonore Encore.', 9.6, [
    air(780, 1350, 2.0, 0, 'bandpass', .014, .5), tone(143, 101, .32, 3.2, 'triangle', .006),
    air(1210, 690, 1.8, 5.9, 'bandpass', .011, .5),
  ]),
};
export const AUDIO_AMBIENCES = freeze({
  bigtop: ambience('bigtop', 'Toile et charpente', 'Un souffle sous la toile et un léger grincement de charpente.', 7.4, [
    air(340, 570, 1.9, 0, 'lowpass', .020), tone(116, 83, .38, 2.2, 'triangle', .014), air(720, 390, 1.3, 4.5, 'bandpass', .016, .6),
  ]),
  candy: ambience('candy', 'Air du canyon', 'Un souffle sec et deux petits éclats de confiserie.', 8.2, [
    air(1250, 540, 1.7, 0, 'bandpass', .018, .4), tone(1920, 1560, .11, 2.7, 'sine', .012), tone(1260, 1040, .15, 5.1, 'sine', .009),
  ]),
  manor: ambience('manor', 'Bois et courant d’air', 'Des craquements espacés au milieu d’un courant d’air grave.', 9.1, [
    tone(87, 53, .55, 0, 'triangle', .014), air(280, 160, 2.4, 1.8, 'lowpass', .025), tone(146, 77, .32, 5.6, 'triangle', .010),
  ]),
  spudsy: ambience('spudsy', 'Ventilation du comptoir', 'Ventilation, vibration basse et tintement métallique discret.', 6.8, [
    air(360, 340, 2.1, 0, 'lowpass', .022), tone(110, 110, 1.6, .1, 'sine', .011), tone(1740, 1680, .18, 3.8, 'sine', .009),
  ]),
  cellar: ambience('cellar', 'Souffle du cellier', 'Un souffle étouffé et des résonances numériques espacées.', 10.3, [
    air(180, 95, 2.2, 0, 'lowpass', .024), tone(72, 64, 1.1, 2.8, 'sine', .013), tone(630, 470, .22, 6.2, 'triangle', .008),
  ]),
  void: ambience('void', 'Résonance du Vide', 'Deux résonances très faibles traversent un souffle filtré.', 11.2, [
    air(1600, 2100, 2.4, 0, 'highpass', .006), tone(198, 196, 2.2, 1.4, 'sine', .009), tone(301, 297, 1.8, 5.8, 'sine', .007),
  ]),
  lake: ambience('lake', 'Rive numérique', 'Une vague filtrée et deux gouttes synthétiques ; création pour le décor CainOS.', 8.7, [
    air(420, 1050, 1.8, 0, 'bandpass', .023, .5), tone(1360, 590, .09, 2.8, 'sine', .013), tone(980, 460, .12, 4.3, 'sine', .010), air(970, 390, 1.5, 5.6, 'bandpass', .018, .5),
  ]),
  training: ambience('training', 'Repère de calibration', 'Deux impulsions douces et espacées pour la salle de répétition.', 6.4, [
    tone(520, 520, .075, 0, 'sine', .010), tone(780, 780, .06, .21, 'sine', .007),
  ]),
  gloink: ambience('gloink', 'Petites formes en mouvement', 'Trois chocs légers et irréguliers évoquent les formes du décor.', 7.9, [
    tone(330, 140, .10, 0, 'triangle', .019), tone(610, 270, .085, 1.4, 'triangle', .014), tone(450, 180, .12, 4.2, 'triangle', .016),
  ]),
  kingdom: ambience('kingdom', 'Échos de sucre', 'Air calme sous les arches et tintements espacés.', 9.7, [
    air(680, 430, 1.6, 0, 'bandpass', .014, .5), tone(1450, 1440, .27, 2.9, 'sine', .010), tone(2160, 2110, .20, 5.3, 'sine', .007),
  ]),
  grounds: ambience('grounds', 'Brise des terrains', 'Une brise de pelouse numérique et un léger bruit de toile.', 8.9, [
    air(520, 860, 2.3, 0, 'lowpass', .021), air(1400, 760, 1.1, 3.2, 'bandpass', .012, .4), tone(240, 175, .20, 5.8, 'triangle', .007),
  ]),
  falseexit: ambience('falseexit', 'Ventilation des bureaux', 'Un ronflement de ballast et le souffle intermittent de la ventilation.', 9.4, [
    tone(100, 101, 1.6, 0, 'sine', .012), air(440, 320, 2.3, 2, 'lowpass', .016), tone(150, 149, .6, 6.7, 'sine', .009),
  ]),
  backstage: ambience('backstage', 'Bois du couloir', 'Une porte travaille doucement, suivie de deux petits craquements.', 10.1, [
    tone(178, 98, .42, 0, 'triangle', .011), tone(260, 130, .09, 2.5, 'triangle', .012), air(480, 280, 1.3, 4.6, 'lowpass', .014), tone(330, 220, .07, 6.4, 'triangle', .008),
  ]),
  coppernine: ambience('coppernine', 'Vent de la colonie', 'Le vent passe entre les poutrelles glacées.', 9.4, [
    air(990, 310, 2.8, 0, 'bandpass', .018, .5), tone(144, 105, .5, 4.2, 'triangle', .011),
  ]),
  silicacity: ambience('silicacity', 'Transformateurs du toit', 'Un bourdonnement bas et de petits signaux électroniques.', 7.3, [
    tone(95, 98, 2, 0, 'sine', .012), tone(890, 1050, .13, 3.4, 'sine', .009),
  ]),
  portaurora: ambience('portaurora', 'Promenade en bord de mer', 'Une vague douce et un clapot au pied des quais.', 8.5, [
    air(480, 1100, 1.8, 0, 'bandpass', .02, .55), air(1050, 390, 1.5, 3.3, 'bandpass', .015, .5),
  ]),
  gaslightwharf: ambience('gaslightwharf', 'Pontons dans la brume', 'Un cordage tendu grince au-dessus du clapotis.', 10.6, [
    tone(175, 95, .45, 0, 'triangle', .014), air(550, 220, 2.4, 4.1, 'lowpass', .019),
  ]),
  parkplanet: ambience('parkplanet', 'Air des jardins', 'Un souffle dans les feuilles accompagne un carillon lointain.', 9.3, [
    air(910, 1440, 2.2, 0, 'bandpass', .013, .5), tone(845, 838, .65, 3.7, 'sine', .009),
  ]),
  gameoverse: ambience('gameoverse', 'Balise orbitale', 'Les oscillateurs du quai orbital alternent deux signes brefs.', 7.1, [
    tone(265, 380, .22, 0, 'triangle', .013), tone(660, 486, .31, 1.7, 'sine', .010),
  ]),
  littledaisy: ambience('littledaisy', 'Résonance du club', 'Un parquet ancien travaille dans la salle voûtée.', 9.8, [
    tone(116, 60, .42, 0, 'triangle', .012), air(265, 160, 1.8, 3.1, 'lowpass', .014),
  ]),
  showgrounds: ambience('showgrounds', 'Roue des Showgrounds', 'Un axe métallique tourne lentement au loin.', 8.1, [
    tone(185, 147, .48, 0, 'triangle', .011), tone(172, 129, .34, 3.3, 'sine', .009),
  ]),
  simpleflipisland: ambience('simpleflipisland', 'Feuilles de cocotier', 'Les palmes bruissent au-dessus de la plage.', 7.8, [
    air(1160, 610, 1.4, 0, 'bandpass', .017, .5), air(745, 1120, 1.2, 2.9, 'bandpass', .014, .5),
  ]),
  undermap: ambience('undermap', 'Résonance sous la carte', 'Deux oscillations faibles traversent la salle quadrillée ; création sonore du jeu.', 11.7, [
    tone(66, 64, 2.7, 0, 'sine', .010), tone(440, 435, 1.5, 5.4, 'sine', .006),
  ]),
  barnoir: ambience('barnoir', 'Lumières après le service', 'Un faible bourdonnement électrique et un tintement synthétique espacé ; création du jeu.', 10.8, [
    tone(92, 93, 2.4, 0, 'sine', .009), air(390, 310, 1.6, 3.2, 'lowpass', .010), tone(1340, 1310, .14, 6.9, 'sine', .007),
  ]),
  softballfield: ambience('softballfield', 'Souffle sous les tribunes', 'Une brise basse et une légère résonance des structures ; création sonore du jeu, sans public enregistré.', 11.8, [
    air(430, 710, 2.6, 0, 'lowpass', .014), tone(108, 106, 1.8, 3.7, 'sine', .006), air(830, 460, 1.9, 7.4, 'bandpass', .009, .5),
  ]),
  memoryfracture: ambience('memoryfracture', 'Mémoire suspendue', 'Souffle feutré et tintements éloignés ; création sonore originale Encore.', 11.4, [
    air(520, 360, 2.3, 0, 'lowpass', .010), tone(1240, 1218, .45, 4.1, 'sine', .006), tone(830, 817, .62, 7.8, 'sine', .005),
  ]),
  abstractionthreshold: ambience('abstractionthreshold', 'Résonance de la faille', 'Deux oscillations graves espacées et un souffle faible ; création sonore originale Encore.', 11.9, [
    tone(64, 62, 2.6, 0, 'sine', .009), air(310, 190, 2.0, 4.3, 'lowpass', .009), tone(96, 94, 1.7, 8.0, 'triangle', .005),
  ]),
  ...Object.fromEntries(SIDESHOW_STAGES.map(({ id }) => [id, sideshowAmbiences[id]])),
  ...Object.fromEntries(CONTINUATION_20261214_STAGES.map(({ id }) => [id, continuationAmbiences[id]])),
  ...Object.fromEntries(CONTINUATION_20261214_C_STAGES.map(({ id }) => [id, continuationCAmbiences[id]])),
});
export const AMBIENCE_STAGE_IDS = Object.freeze(Object.keys(AUDIO_AMBIENCES));
