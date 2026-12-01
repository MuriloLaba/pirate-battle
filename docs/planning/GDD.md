# Game design document

What the player experiences and the default numbers. Every number here lives once in code, in `src/content/gameplay/` (CODE_STANDARDS principle 4); this file explains the intent. Requirement IDs refer to [REQUIREMENTS.md](../challenge/REQUIREMENTS.md).

## 1. Pitch

Pirate Battle: a top-down naval shooter. The player captains a ship among islands, dodging and sinking enemy ships that keep arriving until the timer runs out or the ship sinks. One point per enemy sunk by the player's cannons.

## 2. Units

World pixels (px) in a fixed logical arena; time in seconds of simulation time (s); angles in radians in code, degrees in this document for readability. Heading 0 points up the screen (north). The ship art is drawn with the bow at the bottom, so ship views add a half turn (`content/ships/ship-looks.ts`).

## 3. Arena

- Logical size **1920 × 1088 px** = 30 × 17 tiles of 64 px (tile sheet: 64 × 64, no margin).
- Water background with at least two islands built from sand and grass tiles; island cells block ships and projectiles (GP-13). Rocks and decorations on islands are visual only.
- The arena edge blocks ships and removes projectiles (GP-05, GP-16).
- Player spawns at a fixed safe point in open water: tile (15, 12), facing north toward a small sand island.
- Default map (`content/arena/arena-map.ts`): five rectangular islands of whole tiles, two sand (3 × 3) and three grass (4 × 4), each one tile of water away from the edge, so a ring of open water always surrounds the arena and edge spawns have room (GP-12). Islands keep the size the tile sheet draws them at, because their inner tiles show seams when repeated (D37).

## 4. Controls

| Action               | Keyboard             | Touch             |
| -------------------- | -------------------- | ----------------- |
| Sail forward         | `W` / `↑`            | Forward button    |
| Turn left / right    | `A` / `←`, `D` / `→` | Turn buttons      |
| Fire front           | `Space`              | Front fire button |
| Fire left broadside  | `Q`                  | Left fire button  |
| Fire right broadside | `E`                  | Right fire button |
| Pause                | `Esc` / `P`          | Pause button      |
| Sound on / off       | `M`                  | Sound button      |

Movement and firing work at the same time (GP-06). Bindings are data in `content/input/`. Game keys are captured only on the match screen while the match is running.

## 5. Player ship

| Parameter           | Default               |
| ------------------- | --------------------- |
| Health              | 100                   |
| Max speed           | 150 px/s              |
| Acceleration / drag | 300 px/s² / 1.5 per s |
| Turn rate           | 150°/s                |
| Collision radius    | 28 px                 |

## 6. Weapons

| Weapon          | Projectiles              | Direction | Damage each | Speed    | Range  | Cooldown |
| --------------- | ------------------------ | --------- | ----------- | -------- | ------ | -------- |
| Front cannon    | 1                        | ahead     | 20          | 520 px/s | 520 px | 0.5 s    |
| Left broadside  | 3, parallel, 16 px apart | 90° left  | 15          | 460 px/s | 380 px | 1.6 s    |
| Right broadside | 3, parallel, 16 px apart | 90° right | 15          | 460 px/s | 380 px | 1.6 s    |
| Shooter cannon  | 1                        | ahead     | 10          | 400 px/s | 420 px | 1.8 s    |

Broadsides each have their own cooldown, so left and right can alternate. Projectile radius 5 px.

## 7. Enemies

| Type        | Health | Speed    | Turn   | Behaviour                                                                                                                   | Damage                                                    |
| ----------- | ------ | -------- | ------ | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| **Chaser**  | 30     | 125 px/s | 140°/s | Steers toward the player; on contact explodes and is removed                                                                | 25 on contact; **no score** for the self-destruct (GP-20) |
| **Shooter** | 50     | 90 px/s  | 100°/s | Approaches until 300 px, keeps that distance, turns to aim, fires when the player is within 360 px and roughly ahead (±10°) | Shooter cannon                                            |

Both find their way around islands: with a clear line they head straight for the player, otherwise they follow a flow field over the water cells toward the player's cell (D39), and island collision still applies (GP-09). Enemy ships do not collide with each other, so a pack can overlap. Health is shown above every ship (GP-24). A destroyed enemy is removed at once; the player's ship stays as a wreck (D41).

## 8. Spawning

| Parameter                                    | Default                                                                                                          | Limits                     |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------- |
| Spawn interval (Options: "Enemy spawn time") | 3 s                                                                                                              | 1 to 10 s, step 0.5 s      |
| Distribution                                 | Chaser 60%, Shooter 40%                                                                                          | weights in the spawn table |
| Guarantee                                    | the first two spawns are one of each type, so both appear in every default match (GP-10)                         |                            |
| Minimum distance from player                 | 450 px                                                                                                           |                            |
| Spawn location                               | random free water cell along the arena margin; cell and its neighbours must be free of islands and ships (GP-12) |                            |
| Maximum alive enemies                        | 14 (spawns wait while at the cap)                                                                                |                            |

## 9. Match

| Parameter                                   | Default                                      | Limits                         |
| ------------------------------------------- | -------------------------------------------- | ------------------------------ |
| Session time (Options: "Game session time") | 120 s                                        | 60 to 180 s, step 10 s (GP-19) |
| Score                                       | +1 per enemy destroyed by player projectiles |                                |
| End reasons                                 | `time-up`, `destroyed`                       |                                |

The match uses a snapshot of the options taken at start (SC-09). Leaving the match screen or reloading abandons the match; abandoned matches are not recorded (SC-10).

## 10. Damage stages and feedback

Ship sprite stage by remaining health: above 66% intact, 34 to 66% damaged, 1 to 33% heavily damaged with fire, 0 wreck (sinks and fades). Player colour white sails; Chasers red; Shooters black (pirate flag). Firing shows a muzzle flash; impacts show splinters or a water splash; destruction shows the explosion sequence and a sound (GP-29, GP-30).

As built (P3.3 to P3.5): a hit shows a burst and four splinters; a ball ending its range on open water leaves a widening ring, one stopped by an island a puff of dust, one leaving the arena nothing. A sunk enemy explodes while its wreck shrinks and fades under the ships; the player's wreck stays, pale and low. Heavily damaged ships burn at two spots. Cannonballs leave a short fading trail. Every shot, hit, splash, ram, sinking, point, start, pause, resume, end, the 10-second warning and the low-health alarm (once, at 33%) has a sound; the sea loops under the match while it is played. Looks and volumes are data in `content/effects/effect-looks.ts` and `content/audio/sound-cues.ts`.

## 11. Screens

Main menu, Options, Match (with pause dialog), Result, Captain's Log (Ranking and Match History tabs). Reference images: `assets/sample_*.png`. Visual language: the wooden panel and gold buttons from the UI atlas over the blurred arena.

## 12. Balancing notes

Numbers aim for a 120 s match in which an average player sinks 15 to 30 enemies and takes real risk after about 60 s, when the enemy count grows. They will be tuned after the vertical slice; every change happens in `content/gameplay/` and is recorded here with the date.

- 2026-11-30, first full match: a test pilot that only turns toward the nearest enemy and holds the front cannon (`e2e/support/fight-back.ts`, seed 6) lasted the whole 120 s at full health and sank 39 enemies. Enemies are too weak against focused front fire; candidates are more Shooter health or range, Chasers that weave, or a longer front cannon cooldown. Not tuned yet.
