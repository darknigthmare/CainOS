/**
 * Catalogs published before the abstraction expansion. Their explicit order is
 * part of seeded programme replay. Never derive these lists from the live roster.
 */
export const PRE_ABSTRACTION_FIGHTER_IDS = Object.freeze([
  'pomni','jax','ragatha','gangle','zooble','kinger','caine','bubble','gummigoo','loolilalu','gloinkqueen','fudge','abstractedkaufmo','baronmildenhall',
  'queenie','kaufmo','ribbit','scratch','wormo','bizco','rattie','spike','pinkcyclops','yellowclown','oyster','bulbcreature','abel','max','chad','orbsman','ming','marthamildenhall','ghostly','angel','disappearingguy','committeemember','shrimpnpc','chineseroomnpc','blueai','cookiebutterfly','gummyelephant','giantcentipede','spudsycustomer','candyguardcyan','candyguardblue','candyguardpurple','gummyworm','barrelmonkey','jeffery','mildenhallsouls','redmannequin','orangemannequin','yellowmannequin','magentamannequin',
]);
export const PRE_ABSTRACTION_STAGE_IDS = Object.freeze([
  'bigtop','candy','manor','spudsy','cellar','void','lake','training','gloink','kingdom','grounds','backstage',
  'coppernine','silicacity','portaurora','gaslightwharf','parkplanet','gameoverse','littledaisy','showgrounds','simpleflipisland',
  'falseexit','undermap','barnoir','softballfield',
]);

/** The complete 64-fighter / 27-stage release published before Sideshow. */
export const PRE_SIDESHOW_FIGHTER_IDS = Object.freeze([
  ...PRE_ABSTRACTION_FIGHTER_IDS,
  'cellarabstraction', 'aquaticabstraction', 'abstractedjax', 'abstractedqueenie', 'abstractedribbit',
  'originalabstractedpomni', 'originalabstractedragatha', 'originalabstractedgangle', 'originalabstractedkinger', 'originalabstractedzooble',
]);
export const PRE_SIDESHOW_STAGE_IDS = Object.freeze([
  ...PRE_ABSTRACTION_STAGE_IDS, 'memoryfracture', 'abstractionthreshold',
]);

/** The first Sideshow release, before the three interior additions. */
export const INITIAL_SIDESHOW_STAGE_IDS = Object.freeze([
  ...PRE_SIDESHOW_STAGE_IDS, 'sideshowtrain', 'sideshowroof',
]);

/** The complete 32-stage release before the next three scene additions. */
export const CONTINUATION_20261214_B_STAGE_IDS = Object.freeze([
  ...INITIAL_SIDESHOW_STAGE_IDS, 'pomniroom', 'therapyroom', 'caoffice',
]);

