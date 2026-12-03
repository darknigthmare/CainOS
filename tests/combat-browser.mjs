import { rosterForMode, STAGES, getDedicatedStage, getFighter, MOVE_SLOTS } from '../combat/data.mjs';
/** End-to-end tests against a running static server. No test-only gameplay hooks. */
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

let playwright;
try { playwright = await import('playwright'); }
catch (error) {
  if (!process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES) throw error;
  playwright = await import(pathToFileURL(path.join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES, 'playwright/index.mjs')).href);
}
const base = process.env.COMBAT_TEST_URL || 'http://127.0.0.1:4178';
const output = path.resolve('audit-combat');
await fs.mkdir(output, { recursive:true });
const browser = await playwright.chromium.launch({ headless:true, executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined, args:['--no-sandbox','--disable-dev-shm-usage','--single-process','--no-zygote'] });
const errors=[], checks=[];
let mobileBrowser;
const context = await browser.newContext({ viewport:{width:1440,height:1000} });
const page = await context.newPage();
page.on('pageerror', error => errors.push(error.message));
page.on('response', response => { if(response.status()>=400 && response.url().startsWith(base)) errors.push(`HTTP ${response.status()} ${response.url()}`); });
const checked = (name,detail='') => { checks.push({name,detail,pass:true});console.log(`PASS ${name}${detail?` — ${detail}`:''}`); };
async function verifyFightViewport(surface) {
  const geometry = await surface.evaluate(() => {
    const arena = document.querySelector('#arena').getBoundingClientRect();
    const pause = document.querySelector('main [data-action="pause"]').getBoundingClientRect();
    return { width: innerWidth, height: innerHeight, scrollWidth: document.documentElement.scrollWidth,
      scrollHeight: document.documentElement.scrollHeight, arena: arena.toJSON(), pause: pause.toJSON() };
  });
  assert.ok(geometry.scrollWidth <= geometry.width + 1 && geometry.scrollHeight <= geometry.height + 1, JSON.stringify(geometry));
  for (const box of [geometry.arena, geometry.pause]) {
    assert.ok(box.width > 0 && box.height > 0 && box.left >= -1 && box.top >= -1);
    assert.ok(box.right <= geometry.width + 1 && box.bottom <= geometry.height + 1, JSON.stringify(box));
  }
  assert.ok(Math.abs(geometry.arena.width / geometry.arena.height - 16 / 9) < .015);
  assert.equal(await surface.locator('main .move-table:visible, main .control-strip:visible, main [data-action="movelist"]:visible, .masthead:visible').count(), 0);
}
async function verifyMobileCards(page, gridSelector, titleSelector, artworkSelector) {
  const layout = await page.locator(gridSelector).evaluate((grid, { titleSelector, artworkSelector }) => {
    const cards = [...grid.children];
    const first = cards[0].getBoundingClientRect();
    const title = cards[0].querySelector(titleSelector).getBoundingClientRect();
    const art = cards[0].querySelector(artworkSelector).getBoundingClientRect();
    grid.scrollTop = grid.scrollHeight;
    const reachedLast = cards.at(-1).getBoundingClientRect().top < grid.getBoundingClientRect().bottom;
    const scrolled = grid.scrollTop > 0;
    grid.scrollTop = 0;
    return { shortest: Math.min(...cards.map(card => card.offsetHeight)), artHeight: art.height,
      titleHeight: title.height, titleVisible: title.top >= first.top - 1 && title.bottom <= first.bottom + 1,
      paneHeight: grid.clientHeight, scrolled, reachedLast };
  }, { titleSelector, artworkSelector });
  assert.ok(layout.shortest >= 44 && layout.paneHeight >= 44, gridSelector + ' has a readable card and pane: ' + JSON.stringify(layout));
  assert.ok(layout.titleVisible && layout.titleHeight >= 9 && layout.artHeight >= 36, gridSelector + ' shows the title and illustration: ' + JSON.stringify(layout));
  assert.ok(layout.scrolled && layout.reachedLast, gridSelector + ' can scroll to its last card');
}
try {
  await page.goto(`${base}/combat/`,{waitUntil:'networkidle'});
  await page.waitForFunction(()=>window.Encore?.screen==='home');
  assert.equal(await page.locator('.mode-card[data-mode]').count(),9);
  await page.screenshot({path:path.join(output,'desktop-home.png'),fullPage:true});
  checked('Nine modes and standalone home render');
  await page.getByRole('button',{name:'Combattants',exact:true}).click();
  assert.equal(await page.locator('.move-table tbody tr').count(),10);
  await page.locator('[data-codex="gummigoo"]').click();
  assert.match(await page.locator('.codex-head h2').textContent(),/Gummigoo/);
  checked('Codex changes fighter and shows ten authored moves');
  await page.getByRole('button',{name:'Archives',exact:true}).click();
  await page.locator('#archive-search').fill('jax');
  await page.waitForTimeout(300);
  assert.ok(await page.locator('.archive-card').count()>1);
  assert.ok((await page.locator('.archive-card h3').allTextContents()).every(name=>/jax/i.test(name)));
  checked('Archive search filters real records');
  await page.getByRole('button',{name:'Réglages',exact:true}).click();
  await page.locator('[data-setting="rounds"]').selectOption('1');
  await page.locator('[data-setting="touch"]').selectOption('on');
  await page.locator('[data-setting="sound"]').uncheck();
  await page.reload({waitUntil:'networkidle'});
  assert.equal(await page.evaluate(()=>window.Encore.profile.settings.rounds),1);
  checked('Settings persist across reload');
  await page.locator('.mode-card[data-mode="training"]').click();
  assert.equal(await page.locator('.fighter-card').count(),rosterForMode('training').length);
  await page.locator('[data-action="choose-stage"]').click();
  const initialStages=[...STAGES,...['pomni','jax'].map(getDedicatedStage)];
  assert.deepEqual(await page.locator('.stage-card').evaluateAll(cards=>cards.map(card=>card.dataset.stage)),initialStages.map(stage=>stage.id));
  await page.locator('[data-stage="manor"]').click();
  await page.screenshot({path:path.join(output,'desktop-select.png'),fullPage:true});
  await page.locator('[data-action="start"]').click();
  await page.waitForFunction(()=>window.Encore?.ready);
  await page.waitForFunction(()=>window.Encore.snapshot?.phase==='fight');
  assert.equal(await page.locator('.touch-controls').count(),1);
  const before=await page.evaluate(()=>window.Encore.snapshot.fighters[0].x);
  await page.keyboard.down('KeyD');
  await page.waitForFunction(x => window.Encore.snapshot.fighters[0].x > x + 60, before);
  await page.keyboard.up('KeyD');
  await page.keyboard.press('KeyJ');
  await page.waitForFunction(()=>window.Encore.snapshot.fighters[0].stats.starts>0);
  checked('Training loads and responds to keyboard movement/attack');
  await verifyFightViewport(page);
  await page.locator('main [data-action="pause"]').click();
  await page.locator('#modal [data-action="training-tools"]').click();
  await page.locator('#training-dummy').selectOption('block');
  await page.locator('#training-boxes').check();
  await page.locator('#modal [data-action="resume"]').click();
  await page.waitForTimeout(300);
  await page.screenshot({path:path.join(output,'desktop-fight.png'),fullPage:true});
  await page.locator('[data-action="pause"]').click();
  const paused=await page.evaluate(()=>window.Encore.snapshot.frame);
  await page.waitForTimeout(300);
  assert.equal(await page.evaluate(()=>window.Encore.snapshot.frame),paused);
  await page.locator('#modal [data-action="resume"]').click();
  await page.waitForFunction(frame => window.Encore.snapshot.frame > frame, paused);
  checked('Pause stops simulation and resume restarts');
  await page.keyboard.press('Escape');
  const pausedSnapshot = await page.evaluate(() => window.Encore.snapshot);
  await page.locator('#modal [data-action="movelist"]').click();
  for (const [side, artist] of pausedSnapshot.fighters.entries()) {
    await page.locator(`#modal [data-move-side="${side}"]`).click();
    assert.equal(await page.locator(`#modal [data-move-side="${side}"]`).getAttribute('aria-pressed'), 'true');
    const rows = await page.locator('#modal .move-table tbody tr').allTextContents();
    const kit = getFighter(artist.id).moves;
    assert.equal(rows.length, MOVE_SLOTS.length);
    for (const [i, slot] of MOVE_SLOTS.entries()) assert.ok(rows[i].includes(kit[slot].name), kit[slot].name);
  }
  await page.waitForTimeout(180);
  assert.deepEqual(await page.evaluate(() => window.Encore.snapshot), pausedSnapshot);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('#modal [data-action="movelist"]').isVisible(), true);
  assert.deepEqual(await page.evaluate(() => window.Encore.snapshot), pausedSnapshot);
  await page.locator('#modal [data-action="resume"]').click();
  await page.waitForFunction(frame => window.Encore.snapshot.frame > frame, pausedSnapshot.frame);
  checked('Pause shows both selected kits, freezes the entire simulation through back navigation and resumes the same duel');
  await page.locator('[data-action="pause"]').click();await page.getByRole('button',{name:'Accueil',exact:true}).click();
  await page.locator('.mode-card[data-mode="local"]').click();
  await page.locator('[data-action="choose-stage"]').click();
  await page.locator('[data-action="start"]').click();await page.waitForFunction(()=>window.Encore.ready&&window.Encore.snapshot.phase==='fight');
  const secondBefore=await page.evaluate(()=>window.Encore.snapshot.fighters[1].x);
  await page.keyboard.down('ArrowLeft');
  await page.waitForFunction(x => window.Encore.snapshot.fighters[1].x < x - 25, secondBefore);
  await page.keyboard.up('ArrowLeft');
  checked('Player 2 has independent local controls');
  await page.locator('[data-action="pause"]').click();await page.getByRole('button',{name:'Accueil',exact:true}).click();
  await page.locator('.mode-card[data-mode="challenge"]').click();assert.equal(await page.locator('[data-challenge]').count(),6);
  await page.locator('[data-challenge="specialist"]').click();
  await page.locator('[data-action="choose-stage"]').click();
  await page.locator('[data-action="start"]').click();await page.waitForFunction(()=>window.Encore.ready && window.Encore.snapshot.phase==='fight');
  await page.locator('#arena').focus();
  // Use explicit UI controls so the exercise is a complete user journey.
  for(const key of ['KeyJ','KeyK','KeyI','KeyL']){await page.keyboard.press(key);await page.waitForTimeout(950);}
  await page.waitForFunction(()=>window.Encore.profile.challenges.includes('specialist'),null,{timeout:5000});
  checked('Challenge completion persists an earned result');
  await page.getByRole('button',{name:'Accueil',exact:true}).click();
  // Exercise the real OS boot and launcher rather than invoking OS methods.
  await page.goto(`${base}/`,{waitUntil:'domcontentloaded'});
  await page.locator('#boot-init-button').waitFor({state:'visible',timeout:15000});await page.locator('#boot-init-button').click();
  // Preserve and complete CainOS's existing first-use calibration gate.
  await page.locator('#btn-start-simulation').click();
  await page.locator('#btn-story-skip').click();
  await page.locator('#ep0-canvas').waitFor({state:'visible'});
  await page.keyboard.press('Enter');await page.keyboard.press('Enter');await page.keyboard.press('Enter');
  await page.waitForFunction(()=>!document.querySelector('#power-led').classList.contains('active'),null,{timeout:20000});
  await page.locator('#power-button').click();
  await page.locator('.desktop-icon[data-window="combat"]').waitFor({state:'visible',timeout:15000});
  await page.locator('.desktop-icon[data-window="combat"]').dblclick();
  const frame=page.frameLocator('#circus-combat-frame');
  await frame.locator('.mode-card[data-mode="training"]').waitFor();
  await frame.locator('.mode-card[data-mode="training"]').click();
  await frame.locator('[data-action="choose-stage"]').click();
  await frame.locator('[data-action="start"]').click();
  const loadedFrame=page.frames().find(f=>f.url().includes('embedded=1'));
  await loadedFrame.waitForFunction(()=>window.Encore.ready);
  await verifyFightViewport(loadedFrame);
  const hostBounds = await page.locator('#circus-combat-frame').boundingBox();
  const hostViewport = page.viewportSize();
  assert.ok(hostBounds.x >= -1 && hostBounds.y >= -1 && Math.abs(hostBounds.width-hostViewport.width)<=2 && Math.abs(hostBounds.height-hostViewport.height)<=2, JSON.stringify(hostBounds));
  await frame.locator('main [data-action="pause"]').click();
  await frame.locator('#modal [data-action="return-os"]').click();
  await page.locator('.desktop-icon[data-window="combat"]').waitFor({ state: 'visible' });
  const embeddedFrame=page.frames().find(f=>f.url().includes('embedded=1'));
  assert.ok(embeddedFrame);
  assert.equal(await embeddedFrame.evaluate(()=>window.Encore.paused),true);
  const closedFrame=await embeddedFrame.evaluate(()=>window.Encore.snapshot.frame);await page.waitForTimeout(250);
  assert.equal(await embeddedFrame.evaluate(()=>window.Encore.snapshot.frame),closedFrame);
  await page.locator('.desktop-icon[data-window="combat"]').dblclick();
  assert.ok(await frame.locator('#modal [data-action="resume"]').isVisible());
  checked('CainOS desktop launches the shared game and minimizing pauses it');
  await frame.locator('#modal [data-action="resume"]').click();
  await embeddedFrame.waitForFunction(()=>window.Encore.snapshot.phase==='fight'&&!window.Encore.paused);
  const embeddedProfile=await embeddedFrame.evaluate(()=>window.Encore.profile);
  for(let cycle=0;cycle<3;cycle++){
    await frame.locator('main [data-action="pause"]').click();
    if (cycle === 0 && await embeddedFrame.evaluate(() => document.fullscreenEnabled)) {
      await frame.locator('#modal [data-action="fullscreen"]').click();
      await page.waitForFunction(() => document.fullscreenElement === document.querySelector('#circus-combat-frame'));
    }
    await frame.locator('#modal [data-action="return-os"]').click();
    await page.waitForFunction(() => !document.fullscreenElement);
    await embeddedFrame.waitForFunction(()=>window.Encore.paused);
    const stopped=await embeddedFrame.evaluate(()=>window.Encore.snapshot.frame);
    await page.waitForTimeout(180);
    assert.equal(await embeddedFrame.evaluate(()=>window.Encore.snapshot.frame),stopped);
    await page.locator('.desktop-icon[data-window="combat"]').dblclick();
    assert.equal(await embeddedFrame.evaluate(()=>window.Encore.snapshot.frame),stopped);
    assert.deepEqual(await embeddedFrame.evaluate(()=>window.Encore.profile),embeddedProfile);
    await frame.locator('#modal [data-action="resume"]').click();
    await embeddedFrame.waitForFunction(frame=>window.Encore.snapshot.frame>frame,stopped);
  }
  checked('CainOS closes and reopens a live fight three times without duplicate loops','Each close freezes the exact simulation frame; reopening preserves the profile and requires explicit resume.');
  await page.screenshot({path:path.join(output,'cainos-integrated.png'),fullPage:true});
  await browser.close();
  mobileBrowser=await playwright.chromium.launch({ headless:true, executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined, args:['--no-sandbox','--disable-dev-shm-usage','--single-process','--no-zygote'] });
  const mobile=await mobileBrowser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  const phone=await mobile.newPage();phone.on('pageerror',e=>errors.push(`mobile: ${e.message}`));
  await phone.goto(`${base}/combat/`,{waitUntil:'networkidle'});
  assert.ok(await phone.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  for (const viewport of [{width:844,height:390}, {width:390,height:844}]) {
    await phone.setViewportSize(viewport);
    await phone.locator('nav [data-nav="archives"]').tap();
    await verifyMobileCards(phone, '.archive-grid', 'h3', 'canvas');
    await phone.locator('nav [data-nav="home"]').tap();
    await phone.locator('.mode-card[data-mode="training"]').tap();
    await verifyMobileCards(phone, '.roster', 'strong', 'canvas');
    await phone.locator('[data-action="choose-stage"]').tap();
    await verifyMobileCards(phone, '.stages', 'b', '.stage-thumbnail');
  }
  checked('Portrait and landscape mobile grids keep artwork, names and the last card accessible');
  await phone.locator('[data-action="start"]').click();await phone.waitForFunction(()=>window.Encore.ready && window.Encore.snapshot.phase==='fight');
  await verifyFightViewport(phone);
  assert.ok(await phone.locator('.touch-controls').isVisible());
  // Use real touch events; synthetic pointer ids cannot obtain capture in Chromium.
  await phone.locator('[data-control="light"]').tap();
  await phone.waitForFunction(()=>window.Encore.snapshot.fighters[0].stats.starts>0);
  assert.ok(await phone.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await phone.screenshot({path:path.join(output,'mobile-fight.png')});
  await phone.setViewportSize({width:844,height:390});
  await verifyFightViewport(phone);
  const touchKeys = await phone.locator('[data-control]:visible').evaluateAll(items => items.map(item => {
    const box=item.getBoundingClientRect();
    return box.width>0 && box.height>0 && box.left>=-1 && box.top>=-1 && box.right<=innerWidth+1 && box.bottom<=innerHeight+1;
  }));
  assert.ok(touchKeys.length>=8 && touchKeys.every(Boolean), 'All displayed landscape buttons must fit');
  await phone.locator('[data-action="pause"]').tap();
  await phone.locator('#modal [data-action="movelist"]').tap();
  await phone.locator('#modal [data-move-side="1"]').tap();
  assert.equal(await phone.locator('#modal .move-table tbody tr').count(),10);
  await phone.locator('#modal [data-action="pause-back"]').tap();
  await phone.locator('#modal [data-action="resume"]').tap();
  await phone.screenshot({path:path.join(output,'mobile-landscape-fight.png')});
  await phone.setViewportSize({width:390,height:844});
  // This Chromium build resets touch emulation after a full-page screenshot.
  // Capture only after the real touch journey; no touch fixture alters the game.
  await phone.locator('[data-action="pause"]').click();
  await phone.locator('dialog [data-action="home"]').click();
  await phone.screenshot({path:path.join(output,'mobile-home.png'),fullPage:true});
  checked('390px mobile layout and touch attack work without horizontal overflow');
  assert.deepEqual(errors,[]);
  await fs.writeFile(path.join(output,'browser-report.json'),JSON.stringify({base,checks,errors},null,2));
  console.log(`Browser QA: ${checks.length} journeys passed; no runtime/HTTP errors.`);
} catch(error){
  await page.screenshot({path:path.join(output,'failure.png'),fullPage:true}).catch(()=>{});
  await fs.writeFile(path.join(output,'browser-report.json'),JSON.stringify({base,checks,errors,failure:error.message},null,2));
  throw error;
} finally{await mobileBrowser?.close();await browser.close();}
