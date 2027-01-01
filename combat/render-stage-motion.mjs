/** Small stage-specific ambient layers, drawn behind actors above the floor. */
import { CROSSOVER_STAGES } from './crossover-stages.mjs';
import { SIDESHOW_STAGES } from './sideshow-stages-20261214.mjs';
import { CONTINUATION_20261214_STAGES } from './continuation-stages-20261214-b.mjs';
import { CONTINUATION_20261214_C_STAGES } from './continuation-stages-20261214-c.mjs';
import { SCENERY_ANCHORS } from './render-stage-scenery.mjs';
export const AMBIENT_FLOOR = 568;
export const STAGE_AMBIENCES = Object.freeze({
  ...Object.fromEntries(CROSSOVER_STAGES.map(stage => [stage.id, stage.ambience])),
  ...Object.fromEntries(SIDESHOW_STAGES.map(stage => [stage.id, stage.ambience])),
  ...Object.fromEntries(CONTINUATION_20261214_STAGES.map(stage => [stage.id, stage.ambience])),
  ...Object.fromEntries(CONTINUATION_20261214_C_STAGES.map(stage => [stage.id, stage.ambience])),
  falseexit: 'Poussière sous les tubes fluorescents',
  undermap: 'Pulsations bleues sous la carte',
  barnoir: 'Lueurs discrètes des enseignes',
  softballfield: 'Halos lents des projecteurs',
  memoryfracture: 'Poussière autour du miroir brisé',
  abstractionthreshold: 'Regards lointains dans la faille',
  bigtop: 'Lueurs de piste', candy: 'Poussière de sucre', manor: 'Bougies du manoir', spudsy: 'Vapeur du comptoir',
  cellar: 'Présences du cellier', void: 'Reflets irisés', lake: 'Ondes du lac', training: 'Balayage de calibration',
  gloink: 'Formes du nid', kingdom: 'Scintillements de sucre', grounds: 'Nuages des terrains', backstage: 'Veilleuses du couloir',
});
const TAU = Math.PI * 2;
const normalFrame = value => Number.isFinite(value) ? Math.max(0, value) : 0;
const circle = (x, y, rx, ry, color, alpha = 1) => ({ kind: 'ellipse', x, y, rx, ry, color, alpha });
const stroke = (points, color, alpha = 1, width = 1) => ({ kind: 'line', points, color, alpha, width });

// Falling snow, warm room dust, airborne leaves and data lights all stay
// behind the actors. Offset, size and drift are local to each environment.
const crossoverParticles = {
  coppernine: [19, 18, 9, 2.1, 1.7, '#e3efff'], silicacity: [7, -8, 2, 1.2, 3.5, '#e5bfff'],
  portaurora: [11, -5, 15, 2.8, 1.0, '#efffff'], gaslightwharf: [9, -4, 5, 3.0, 1.7, '#dddfb2'],
  parkplanet: [10, 6, 12, 2.4, 1.3, '#fff2c2'], gameoverse: [14, -13, 3, 1.9, 1.9, '#94eeff'],
  littledaisy: [8, 3, 2, 1.2, 1.8, '#ffcc95'], showgrounds: [10, -3, 7, 1.7, 1.7, '#ffd493'],
  simpleflipisland: [12, 4, 16, 2.6, 1.2, '#e4ffba'],
};
/** Deterministic coordinates only: no RNG, wall clock or actor mutation. */
export function stageMotion(stage, frame = 0, reducedMotion = false, painted = false) {
  let id = typeof stage === 'string' ? stage : stage?.theme || stage?.id || 'bigtop';
  if (id === 'circus') id = 'bigtop';
  if (!Object.hasOwn(STAGE_AMBIENCES, id)) return { id, frame: 0, shapes: [] };
  const tick = reducedMotion ? 0 : normalFrame(frame), t = tick / 60, shapes = [];
  const wave = (rate, phase = 0) => Math.sin(t * rate + phase);
  if (Object.hasOwn(crossoverParticles, id)) {
    const [count, rise, drift, rx, ry, color] = crossoverParticles[id];
    for (let i = 0; i < count; i++) {
      const y = 100 + ((i * 73 + t * rise) % 398 + 398) % 398;
      const x = 35 + i * 1210 / count + wave(.46, i * 1.9) * drift;
      shapes.push(circle(x, y, rx, ry, color, .14 + .04 * wave(.6, i)));
    }
  } else if (painted && ['manor', 'spudsy', 'backstage'].includes(id)) {
    // The vector candles, counter and wall lamps have their own coordinates.
    // Give the painted architecture unanchored dust or heat motes instead.
    const color = { manor: '#ffe2bb', spudsy: '#fff0cd', backstage: '#ffdcb2' }[id];
    for (let i = 0; i < 13; i++) {
      const x = 44 + i * 95 + wave(0.43, i * 1.7) * 5;
      const y = 470 - (i * 39 + t * (3 + i % 3)) % 310;
      shapes.push(circle(x, y, 1 + i % 2, 1.4, color, 0.18));
    }
  } else if (['pomniroom', 'therapyroom', 'caoffice', 'pillowfort', 'presidentoffice', 'traincanyon'].includes(id)) {
    // As with the train, full paintings suppress these unanchored fallback
    // motes. They do not invent moving architecture or a new parallax layer.
    const color = { pomniroom: '#f0d7be', therapyroom: '#e3ceb5', caoffice: '#d6e5d7',
      pillowfort: '#d9c9e6', presidentoffice: '#eee0bd', traincanyon: '#f4d6a5' }[id];
    for (let i = 0; i < 7; i++) shapes.push(circle(100 + i * 177 + wave(.22, i) * 3,
      120 + i * 49 % 320, 1, 1.2, color, .06 + .015 * wave(.28, i)));
  } else if (id === 'sideshowtrain') {
    // Fallback dust only: full scenic paintings suppress procedural overlays.
    for (let i = 0; i < 9; i++) shapes.push(circle(95 + i * 135 + wave(.27, i) * 4,
      100 + i * 43 % 340, 1.1, 1.2, '#f4c985', .10 + .025 * wave(.31, i)));
  } else if (id === 'sideshowroof') {
    for (let i = 0; i < 6; i++) {
      const x = ((i * 223 + t * 38) % 1440) - 80, y = 116 + i * 61;
      shapes.push(stroke([[x - 34, y], [x, y - 2], [x + 25, y]], '#edddbc', .11, 1.2));
    }
  } else if (id === 'bigtop') {
    for (let i = 0; i < 7; i++) shapes.push(circle(145 + i * 165, 122 + wave(0.35, i) * 5, 8 + wave(0.8, i) * 1.5, 5, '#fff3b3', 0.15 + (wave(0.7, i) + 1) * 0.07));
  } else if (id === 'candy') {
    for (let i = 0; i < 18; i++) shapes.push(circle((73 + i * 139 + t * (2 + i % 3)) % 1280, 85 + ((i * 47 + t * (4 + i % 4)) % 425), 1.4 + i % 2, 1.4 + i % 2, ['#ffe5bb', '#fbb5db', '#d7eaff'][i % 3], 0.38));
  } else if (id === 'manor') {
    for (const [i, [x, y]] of SCENERY_ANCHORS.manor.candles.entries()) {
      shapes.push(circle(x, y, 9 + wave(4.2, i) * 2, 22 + wave(5.1, i) * 3, '#ffc779', 0.11));
      shapes.push(circle(x + wave(3.7, i) * 2, y, 2.7, 7 + wave(4.9, i) * 1.6, '#ffe4ab', 0.46));
    }
  } else if (id === 'spudsy') {
    for (const [i, [x, surface]] of SCENERY_ANCHORS.spudsy.steam.entries()) {
      const y = surface - 18 - ((t * 14 + i * 22) % 65);
      shapes.push(stroke([[x, y + 16], [x + wave(1.1, i) * 7, y + 8], [x + wave(1.1, i + 0.7) * 10, y]], '#ffe5ca', 0.13, 3));
    }
  } else if (id === 'cellar') {
    for (let i = 0; i < 7; i++) {
      const pulse = 0.1 + (wave(0.37, i * 1.7) + 1) * 0.06, x = 130 + i * 170, y = 195 + (i * 83 % 230);
      shapes.push(circle(x - 7, y, 3, 4, ['#d7afef', '#add7ea', '#e8dca8'][i % 3], pulse), circle(x + 7, y, 3, 4, '#ebd2ef', pulse));
    }
  } else if (id === 'void') {
    for (let i = 0; i < 5; i++) {
      const points = Array.from({ length: 10 }, (_, x) => [x * 144, 200 + i * 61 + Math.sin(x * 0.6 + t * 0.15 + i) * 14]);
      shapes.push(stroke(points, ['#a8b5f4', '#d3aff0', '#a3d9e1'][i % 3], 0.2, 2));
    }
  } else if (id === 'lake') {
    for (let i = 0; i < 12; i++) {
      const x = 60 + (i * 119 % 1150), y = 370 + (i * 31 % 160), length = 18 + (wave(0.8, i) + 1) * 13;
      shapes.push(stroke([[x - length, y], [x + length, y]], '#bedfe8', 0.14 + (wave(0.8, i) + 1) * 0.07, 1.5));
    }
  } else if (id === 'training') {
    const y = 125 + (t * 24 % 390);
    shapes.push(stroke([[80, y], [1200, y]], '#a7ffdf', 0.16, 2));
    for (let i = 0; i < 9; i++) shapes.push(circle(180 + i * 115, 120, 2, 2, '#bdffef', 0.25 + (wave(0.9, i) + 1) * 0.15));
  } else if (id === 'undermap') {
    // Quiet reflected light, not episode animation or a simulation effect.
    for (let i = 0; i < 3; i++) shapes.push(circle(170 + i * 470, 320 + i % 2 * 74,
      26 + wave(.22, i) * 4, 42 + wave(.19, i) * 5, '#243dcb', .025 + (wave(.31, i * 1.7) + 1) * .012));
  } else if (id === 'barnoir') {
    // Gentle light only, behind actors and clipped above the fixed floor.
    for (const [i, [x, y, color]] of [[76, 328, '#6bddb8'], [1002, 309, '#f49ccf'], [1184, 309, '#eebf65']].entries()) {
      shapes.push(circle(x, y, 30 + wave(.18, i) * 3, 36 + wave(.21, i) * 4, color, .018 + (wave(.27, i * 1.4) + 1) * .009));
    }
  } else if (id === 'softballfield') {
    // Subtle original light variation, behind actors and above the fixed floor.
    for (const [i, [x, y]] of [[385, 157], [585, 166], [787, 174], [990, 169]].entries()) {
      shapes.push(circle(x, y, 33 + wave(.14, i) * 2, 20 + wave(.16, i) * 2,
        '#e3efff', .018 + (wave(.19, i * 1.4) + 1) * .008));
    }
  } else if (id === 'memoryfracture') {
    for (let i = 0; i < 12; i++) {
      const x = 80 + i * 101 + wave(.24, i * 1.6) * 5;
      const y = 110 + (i * 67 + t * 2.1) % 350;
      shapes.push(circle(x, y, 1.3 + i % 2 * .4, 1.5, ['#cbe8ef', '#e6c7e4', '#d8c396'][i % 3], .13 + .03 * wave(.31, i)));
    }
  } else if (id === 'abstractionthreshold') {
    for (let i = 0; i < 8; i++) {
      const x = 170 + i * 133, y = 160 + i * 47 % 235;
      shapes.push(circle(x, y, 3.2, 2.2, ['#7bd9e6', '#da87cc', '#e7d76c'][i % 3], .07 + .025 * (wave(.22, i * 1.7) + 1)));
    }
  } else if (id === 'gloink') {
    for (let i = 0; i < 7; i++) {
      const x = 80 + i * 185, y = 170 + (i * 87 % 265), angle = t * (i % 2 ? -0.12 : 0.12) + i, radius = 9 + i % 3 * 3;
      shapes.push({ kind: 'polygon', points: Array.from({ length: 3 + i % 3 }, (_, n) => [x + Math.cos(angle + TAU * n / (3 + i % 3)) * radius, y + Math.sin(angle + TAU * n / (3 + i % 3)) * radius]), color: ['#edb77b', '#d3a5e9', '#9dd8c2'][i % 3], alpha: 0.22 });
    }
  } else if (id === 'kingdom') {
    for (let i = 0; i < 12; i++) {
      const x = 90 + i * 99, y = 140 + (i * 79 % 350), length = 2 + (wave(0.7, i * 1.9) + 1) * 2;
      shapes.push(stroke([[x - length, y], [x + length, y]], '#ffe4ad', 0.35, 1), stroke([[x, y - length], [x, y + length]], '#ffe4ad', 0.35, 1));
    }
  } else if (id === 'grounds') {
    for (let i = 0; i < 4; i++) {
      const x = ((i * 350 + t * 2.5) % 1480) - 100, y = 100 + i % 2 * 50;
      shapes.push(circle(x, y, 54, 13, '#e3e9ed', 0.14), circle(x + 36, y + 5, 40, 9, '#e3e9ed', 0.12));
    }
  } else if (id === 'falseexit') {
    for (let i = 0; i < 7; i++) {
      const x = 145 + i * 157 + wave(.33, i * 2.1) * 9;
      const y = 115 + (55 * i + 3.5 * t) % 344;
      shapes.push(circle(x, y, 1.3, 1.1, '#d5e2d1', .2 + .07 * wave(.62, i)));
    }
  } else if (id === 'backstage') {
    for (const [i, [x, y, radius]] of SCENERY_ANCHORS.backstage.lights.entries()) shapes.push(circle(x, y, radius * 1.5 + wave(0.5, i) * 2, radius + wave(0.5, i), '#ffe9b7', 0.07 + (wave(0.5, i) + 1) * 0.035));
  }
  return { id, frame: tick, shapes };
}

export function drawStageMotion(ctx, stage, frame = 0, reducedMotion = false, painted = false) {
  const motion = stageMotion(stage, frame, reducedMotion, painted);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 1280, AMBIENT_FLOOR); ctx.clip();
  for (const shape of motion.shapes) {
    ctx.globalAlpha = shape.alpha; ctx.beginPath();
    if (shape.kind === 'ellipse') ctx.ellipse(shape.x, shape.y, shape.rx, shape.ry, 0, 0, TAU);
    else {
      shape.points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
      if (shape.kind === 'polygon') ctx.closePath();
    }
    if (shape.kind === 'line') { ctx.strokeStyle = shape.color; ctx.lineWidth = shape.width; ctx.stroke(); }
    else { ctx.fillStyle = shape.color; ctx.fill(); }
  }
  ctx.restore();
  return motion;
}
