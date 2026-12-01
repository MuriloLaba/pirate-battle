# Credits and licences

## Game assets

All files under [`assets/`](assets/) (sprites, sprite sheets, tile sheets, UI atlas, vector sources, sounds and reference images) were provided by Jungle Gaming in the challenge repository <https://github.com/junglegaming/game-developer-challenge> (commit `3158914`). They are used here only to complete the challenge.

The upstream repository ships no licence file. On 2026-11-30 the project owner confirmed that these assets may be used and published with this solution, in this public repository and its deployed build.

| Item                           | Value                                                                                      |
| ------------------------------ | ------------------------------------------------------------------------------------------ |
| Source                         | Jungle Gaming challenge repository, `3158914`                                              |
| Permission                     | Confirmed by the project owner, 2026-11-30                                                 |
| Licence name                   | Jungle Gaming: all rights reserved, provided for this challenge (no licence file upstream) |
| Original authorship of the art | Jungle Gaming, as published in the challenge repository                                    |

## Derived assets

None. `scripts/sync-assets.mjs` copies the files the game uses from `assets/` to `public/game-assets/` byte for byte (D24); nothing is converted, packed or generated. The UI uses the system font stack, so no font is shipped.

The Jungle Gaming logo on the menu backdrop is `assets/` art as well.
