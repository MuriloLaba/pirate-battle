# Performance and memory report

Measured on 2026-12-01 on the optimised production build (`npm run build && npm run preview`) with the scripts in `scripts/perf/` (D60). Raw data is in [perf/](perf/). Run them again with:

```powershell
npm run build
npm run preview
```

then, in a second terminal:

```powershell
npm run perf:match
```

```powershell
npm run perf:stress
```

```powershell
npm run perf:memory
```

## Reference environment

| Item          | Value                                                                       |
| ------------- | --------------------------------------------------------------------------- |
| CPU           | Intel Core Ultra X7 358H, 16 logical cores                                  |
| Memory        | 31 GB                                                                       |
| GPU           | Intel Arc B390 (ANGLE, Direct3D 11), hardware WebGL 2                       |
| OS            | Windows 11 (10.0.26300)                                                     |
| Browser       | Chromium 159.0.8154.6, headless, driven by Playwright                       |
| Viewport      | 1280 × 720, device pixel ratio 1                                            |
| Build         | `vite build` output served by `vite preview`, the same bundle that is deployed |

## Frame rate over a 3-minute match (PF-01, PF-02)

Each run plays a 180 s match in real time (the Pixi ticker, no manual clock) with keys pressed by a script. Frame times are the intervals between `requestAnimationFrame` callbacks. Entities are read from the test probe once a second: ships and cannonballs; effects are Pixi-only and not counted.

| Profile | Setup                | Pilot                                     | Frames | Average FPS | p50 frame | p95 frame | p99 frame | Worst frame | Frames over 20 ms | Long animation frames |
| ------- | -------------------- | ----------------------------------------- | -----: | ----------: | --------: | --------: | --------: | ----------: | ----------------: | --------------------: |
| Default | 180 s, enemy every 3 s | turns to the nearest enemy, front cannon | 10 791 |        60.0 |   16.7 ms |   16.7 ms |   16.8 ms |     16.8 ms |                 0 |                     0 |
| Stress  | 180 s, enemy every 1 s | sails in circles firing every gun        | 10 927 |        60.0 |   16.7 ms |   16.7 ms |   16.8 ms |     16.8 ms |                 0 |                     0 |

| Profile | Entities, peak | Entities, average | Enemies, peak | Cannonballs, peak | Player sunk and restarted |
| ------- | -------------: | ----------------: | ------------: | ----------------: | ------------------------: |
| Default |              6 |               4.4 |             3 |                 2 |                         0 |
| Stress  |             21 |              10.4 |            13 |                10 |                        12 |

The game holds the 60 FPS target in both profiles: not one frame in six minutes of play took longer than 16.8 ms, and Chromium reported no long animation frame (over 50 ms). The stress profile came close to the enemy cap (14): 13 enemies at once, 10 cannonballs, explosions and sinking hulls. It also restarted the match 12 times, so starting and tearing down matches was measured too. Per-second samples are in `perf/match-default.json` and `perf/match-stress.json`.

## React stays off the frame loop (AR-04)

During the same runs a `MutationObserver` counted every DOM change React made inside the HUD:

| Profile | HUD DOM changes | Per second | Frames per second |
| ------- | --------------: | ---------: | ----------------: |
| Default |             245 |       1.36 |                60 |
| Stress  |             455 |        2.50 |                60 |

The HUD changes about once or twice a second: when the clock passes a whole second, the score changes or health drops. It never changes once per frame. The status store only notifies when a displayed value changes (D44), and the stage is drawn by Pixi alone.

## Memory over 5 start, play and leave cycles (PF-03, AR-07)

Each cycle starts a match from the menu and plays it for 30 s: the ship sails, turns and fires all three weapons, and enemies spawn and fight. Then it pauses, leaves the match and waits one second on the menu. After each cycle the garbage collector is forced twice and the DevTools protocol reports the JS heap, DOM nodes and event listeners. The canvases are counted in the page. The run uses the app as players get it, without the test bridge.

| After                  | JS heap | DOM nodes | Event listeners | Canvases |
| ---------------------- | ------: | --------: | --------------: | -------: |
| Menu, before any match | 4.24 MB |       137 |             188 |        0 |
| Cycle 1                | 8.64 MB |       215 |             199 |        0 |
| Cycle 2                | 9.18 MB |       215 |             199 |        0 |
| Cycle 3                | 9.42 MB |       215 |             199 |        0 |
| Cycle 4                | 9.51 MB |       215 |             200 |        0 |
| Cycle 5                | 9.80 MB |       215 |             200 |        0 |

The first match loads and keeps the textures, sounds and the lazy match chunk, as designed. After that:

- DOM nodes, event listeners and canvases stay flat;
- no canvas or WebGL stage survives leaving;
- the heap grows 1.16 MB over the next four cycles.

### Investigating the growth

A 10-cycle run (`perf/memory-10-cycles.json`) grew from 8.72 MB to 10.47 MB, about 0.19 MB a cycle, by smaller steps over time. Heap snapshots after cycle 1 and cycle 10 were compared by object kind with `scripts/perf/diff-heap-snapshots.mjs`. The result is in `perf/heap-diff-cycle-1-to-10.txt`:

- 1.48 MB of the 2.0 MB difference is `(code)`: bytecode and optimised machine code that V8 compiles as more paths run. It is not game state, and it levels off as the code warms up.
- About 15 `MessageEvent`, `Generator` and `Promise` objects per cycle, under 10 KB a cycle, come from messages between the page and the MSW service worker for the requests a match makes.
- The rest is strings and small objects in the tens of kilobytes. No audio node, canvas, WebGL context or abort controller is retained beyond the ones the menu itself holds.

Conclusion: leaving a match releases its stage, ticker, listeners, views, pools and audio (AR-07). The remaining growth is JIT code plus a small amount of mock service worker bookkeeping, not a leak in the game.

## Limitations

- **One machine, headless.** Frames were measured on one laptop with an integrated GPU, in headless Chromium. Headless Chromium paces `requestAnimationFrame` at 60 Hz, so the figures show that every frame's work fits in 16.7 ms. They do not include the time the GPU takes to put the frame on a real display. A headed run (`PERF_HEADED=1`) opens a visible window instead.
- **The probe costs a little.** The frame runs read the test probe five times a second, which copies the world. Real players do not pay that cost, so the real game has a little more headroom than measured.
- **Scripted pilots.** Neither pilot plays like a person. The stress profile is built to keep many enemies and cannonballs alive, not to win.
- **Short memory runs.** The memory cycles cover 5 and 10 matches of 30 s each. A much longer session was not measured.
- **Phones not measured.** Mobile frame rates were not measured; the mobile E2E project checks behaviour only.
