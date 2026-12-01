// P8.2 (PF-03, AR-07): five cycles of starting a match, playing it for a while and leaving it. After
// each cycle the garbage collector runs and the JS heap, DOM nodes, event listeners and canvases
// are read through the Chrome DevTools Protocol. Growth that keeps going cycle after cycle would
// mean a leak. Writes docs/reports/perf/memory.json; PERF_HEAP_SNAPSHOTS=1 also saves a heap
// snapshot after the first and the last cycle to test-results/heap/.
//
// Needs the build served: `npm run build && npm run preview`. Then `npm run perf:memory`.
import { mkdirSync, writeFileSync } from 'node:fs';

import { describeMachine, launchBrowser, openApp, startMatch } from './perf-browser.mjs';

/** Five by default (PF-03); a number as the first argument runs more. */
const CYCLES = Number(process.argv[2] ?? 5);
const PLAY_MS = 30_000;

async function readMemory(cdp, page) {
  await cdp.send('HeapProfiler.collectGarbage');
  await cdp.send('HeapProfiler.collectGarbage');
  const { metrics } = await cdp.send('Performance.getMetrics');
  const metric = (name) => metrics.find((m) => m.name === name)?.value ?? 0;
  return {
    heapMb: Number((metric('JSHeapUsedSize') / 2 ** 20).toFixed(2)),
    domNodes: metric('Nodes'),
    listeners: metric('JSEventListeners'),
    canvases: await page.locator('canvas').count(),
  };
}

async function saveSnapshot(cdp, name) {
  if (process.env.PERF_HEAP_SNAPSHOTS !== '1') return;
  const chunks = [];
  const collect = ({ chunk }) => chunks.push(chunk);
  cdp.on('HeapProfiler.addHeapSnapshotChunk', collect);
  await cdp.send('HeapProfiler.takeHeapSnapshot', { reportProgress: false });
  cdp.off('HeapProfiler.addHeapSnapshotChunk', collect);
  mkdirSync('test-results/heap', { recursive: true });
  writeFileSync(`test-results/heap/${name}.heapsnapshot`, chunks.join(''));
}

/** Sails, turns and fires for a while, so the cycle makes projectiles, effects and enemies. */
async function play(page) {
  await page.keyboard.down('Space');
  await page.keyboard.down('KeyW');
  const until = Date.now() + PLAY_MS;
  let turn = 'KeyA';
  while (Date.now() < until) {
    if (await page.locator('main[data-match-state="ended"]').count()) break;
    await page.keyboard.down(turn);
    await page.waitForTimeout(700);
    await page.keyboard.up(turn);
    await page.keyboard.press('KeyQ');
    await page.keyboard.press('KeyE');
    turn = turn === 'KeyA' ? 'KeyD' : 'KeyA';
    await page.waitForTimeout(800);
  }
  await page.keyboard.up('KeyW');
  await page.keyboard.up('Space');
}

async function leave(page) {
  if (await page.getByRole('button', { name: 'Pause' }).count()) {
    await page.getByRole('button', { name: 'Pause' }).click();
    await page.getByRole('button', { name: 'Leave match' }).click();
  } else {
    await page.getByRole('button', { name: 'Main Menu' }).click();
  }
  await page.getByRole('button', { name: 'Play' }).waitFor();
}

const { browser, page } = await launchBrowser();
const cdp = await page.context().newCDPSession(page);
await cdp.send('Performance.enable');
// Without the test bridge: its recording sound player keeps every cue on purpose, which is not
// what players run.
await openApp(page, { bridge: false });
const machine = await describeMachine(browser, page);

const cycles = [{ cycle: 0, label: 'menu, before any match', ...(await readMemory(cdp, page)) }];
for (let cycle = 1; cycle <= CYCLES; cycle += 1) {
  await startMatch(page);
  await play(page);
  await leave(page);
  // Let the exit's own timers run out before measuring.
  await page.waitForTimeout(1000);
  cycles.push({ cycle, label: 'menu, after leaving', ...(await readMemory(cdp, page)) });
  if (cycle === 1) await saveSnapshot(cdp, 'after-cycle-1');
  if (cycle === CYCLES) await saveSnapshot(cdp, `after-cycle-${String(CYCLES)}`);
  console.log(JSON.stringify(cycles.at(-1)));
}
await browser.close();

const first = cycles[1];
const last = cycles.at(-1);
const result = {
  date: new Date().toISOString(),
  machine,
  playMsPerCycle: PLAY_MS,
  cycles,
  growthAfterFirstCycle: {
    heapMb: Number((last.heapMb - first.heapMb).toFixed(2)),
    domNodes: last.domNodes - first.domNodes,
    listeners: last.listeners - first.listeners,
  },
};
mkdirSync('docs/reports/perf', { recursive: true });
writeFileSync('docs/reports/perf/memory.json', `${JSON.stringify(result, null, 2)}\n`);
console.log(JSON.stringify(result.growthAfterFirstCycle, null, 2));
