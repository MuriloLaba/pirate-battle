// P8.1 (PF-01, PF-02, AR-04): plays one 3-minute match in real time on the optimised build and
// records the frame rate, the 95th percentile of the time between frames, the entity count every
// second and how often React touched the HUD. Two profiles (first argument):
// - default: 180 s, an enemy every 3 s, a pilot that aims the front cannon at the nearest enemy;
// - stress: 180 s, an enemy every second, a pilot that sails in circles firing every gun, so the
//   arena fills up to the enemy cap with many cannonballs and effects.
// Writes docs/reports/perf/match-<profile>.json.
//
// Needs the build served: `npm run build && npm run preview`. Then `npm run perf:match`.
// Functions passed to page.evaluate run in the browser, where these globals exist.
/* global window, document, requestAnimationFrame, MutationObserver */
import { mkdirSync, writeFileSync } from 'node:fs';

import {
  describeMachine,
  launchBrowser,
  openApp,
  percentile,
  probe,
  setOptions,
  startMatch,
} from './perf-browser.mjs';

const SESSION_SECONDS = 180;
const PROFILE = process.argv[2] === 'stress' ? 'stress' : 'default';
const SPAWN_SECONDS = PROFILE === 'stress' ? 1 : 3;
const DECISION_MS = 200;
const TURN_RATE = (150 * Math.PI) / 180;

function wrap(angle) {
  let a = angle;
  while (a > Math.PI) a -= 2 * Math.PI;
  while (a <= -Math.PI) a += 2 * Math.PI;
  return a;
}

/** Sails in circles and fires every gun without aiming; enemies live longer and pile up. */
async function circlingPilot(page) {
  await page.keyboard.down('KeyW');
  await page.keyboard.down('KeyD');
  await page.keyboard.press('KeyQ');
  await page.keyboard.press('KeyE');
  await page.waitForTimeout(DECISION_MS);
}

/** Holds the front cannon and turns toward the nearest enemy, like a player defending a spot. */
async function aimingPilot(page, match) {
  const me = match.entities.find((entity) => entity.shipType === 'player');
  const foes = match.entities.filter((e) => e.kind === 'ship' && e.faction === 'enemy');
  if (!me || foes.length === 0) {
    await page.waitForTimeout(DECISION_MS);
    return;
  }
  const gap = (e) => Math.hypot(e.x - me.x, e.y - me.y);
  const nearest = foes.reduce((best, e) => (gap(e) < gap(best) ? e : best));
  const turn = wrap(Math.atan2(nearest.x - me.x, -(nearest.y - me.y)) - me.heading);
  const key = turn > 0 ? 'KeyD' : 'KeyA';
  const turnMs = Math.min(DECISION_MS, (Math.abs(turn) / TURN_RATE) * 1000);
  if (turnMs > 20) {
    await page.keyboard.down(key);
    await page.waitForTimeout(turnMs);
    await page.keyboard.up(key);
  }
  await page.waitForTimeout(DECISION_MS - Math.min(turnMs, DECISION_MS));
}

const { browser, page } = await launchBrowser();
await openApp(page);
const machine = await describeMachine(browser, page);
await setOptions(page, { sessionSeconds: SESSION_SECONDS, spawnIntervalSeconds: SPAWN_SECONDS });
await startMatch(page);

// Frame times from requestAnimationFrame, and every change React makes to the HUD.
await page.evaluate(() => {
  const recorder = { frames: [], hudMutations: 0, longFrames: 0, running: true };
  try {
    new PerformanceObserver((list) => {
      recorder.longFrames += list.getEntries().length;
    }).observe({ type: 'long-animation-frame' });
  } catch {
    recorder.longFrames = null;
  }
  window.__perf = recorder;
  let last = performance.now();
  const tick = (now) => {
    recorder.frames.push(now - last);
    last = now;
    if (recorder.running) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  const hud = document.querySelector('.match-hud');
  if (hud) {
    new MutationObserver((records) => {
      recorder.hudMutations += records.length;
    }).observe(hud, { subtree: true, childList: true, characterData: true, attributes: true });
  }
});

const samples = [];
const started = Date.now();
let lastSample = 0;
let deaths = 0;
await page.keyboard.down('Space');
while (Date.now() - started < SESSION_SECONDS * 1000 + 2000) {
  const match = await probe(page);
  if (!match) break;
  const second = Math.floor((Date.now() - started) / 1000);
  if (second > lastSample) {
    lastSample = second;
    const count = (kind, faction) =>
      match.entities.filter((e) => e.kind === kind && (!faction || e.faction === faction)).length;
    samples.push({
      second,
      entities: match.entities.length,
      enemies: count('ship', 'enemy'),
      projectiles: count('projectile'),
      score: match.score,
    });
  }
  if (match.phase === 'ended') {
    if (match.endReason === 'time-up') break;
    // The pilot was sunk: start again so the run keeps three minutes of combat.
    deaths += 1;
    for (const key of ['Space', 'KeyW', 'KeyD']) await page.keyboard.up(key);
    await page.getByRole('button', { name: 'Play Again' }).click();
    await page.locator('main[data-match-state="running"]').waitFor();
    await page.keyboard.down('Space');
    continue;
  }
  if (PROFILE === 'stress') await circlingPilot(page);
  else await aimingPilot(page, match);
}
for (const key of ['Space', 'KeyW', 'KeyD']) await page.keyboard.up(key);

const recorded = await page.evaluate(() => {
  window.__perf.running = false;
  return {
    frames: window.__perf.frames.slice(1),
    hudMutations: window.__perf.hudMutations,
    longFrames: window.__perf.longFrames,
  };
});
await browser.close();

const seconds = recorded.frames.reduce((sum, ms) => sum + ms, 0) / 1000;
const result = {
  date: new Date().toISOString(),
  machine,
  profile: PROFILE,
  match: { sessionSeconds: SESSION_SECONDS, spawnIntervalSeconds: SPAWN_SECONDS, deaths },
  frames: {
    count: recorded.frames.length,
    seconds: Number(seconds.toFixed(1)),
    averageFps: Number((recorded.frames.length / seconds).toFixed(1)),
    p50FrameMs: Number(percentile(recorded.frames, 0.5).toFixed(2)),
    p95FrameMs: Number(percentile(recorded.frames, 0.95).toFixed(2)),
    p99FrameMs: Number(percentile(recorded.frames, 0.99).toFixed(2)),
    maxFrameMs: Number(Math.max(...recorded.frames).toFixed(2)),
    framesOver20Ms: recorded.frames.filter((ms) => ms > 20).length,
    longAnimationFrames: recorded.longFrames,
  },
  entities: {
    max: Math.max(...samples.map((s) => s.entities)),
    maxEnemies: Math.max(...samples.map((s) => s.enemies)),
    maxProjectiles: Math.max(...samples.map((s) => s.projectiles)),
    average: Number((samples.reduce((n, s) => n + s.entities, 0) / samples.length).toFixed(1)),
  },
  hud: {
    domMutations: recorded.hudMutations,
    perSecond: Number((recorded.hudMutations / seconds).toFixed(2)),
  },
  samples,
};

mkdirSync('docs/reports/perf', { recursive: true });
writeFileSync(`docs/reports/perf/match-${PROFILE}.json`, `${JSON.stringify(result, null, 2)}\n`);
console.log(JSON.stringify({ ...result, samples: `${String(samples.length)} samples` }, null, 2));
