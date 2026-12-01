# Asset catalog

What the upstream `assets/` folder contains and how the game uses it. The folder is read-only (see [SOURCE.md](../challenge/SOURCE.md)); the runtime manifest in `src/content/assets/` points at the served copies.

## 1. Folder map

| Path                                                          | Content                                                                                                                                                                                                                       | Used for                                                             |
| ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `png/default/` and `png/retina/`                              | Individual PNGs at 1× and 2× (true 2× only for `tiles/` and `ui/`; the "retina" ships, parts and effects have the 1× size, so they load at 1×, D29): `ships/`, `ship_parts/`, `effects/`, `tiles/`, `ui/{controls,hud,menu}/` | Runtime (pick density by `devicePixelRatio`)                         |
| `spritesheet/ui_sheet(.png/.json)`, `ui_sheet_retina`         | UI atlas 1024² and 2048², Pixi/TexturePacker JSON with `borders` (9-slice), `anchor` and extra `ui` metadata                                                                                                                  | Overhead bars in Pixi; React UI kit (CSS sprites or individual PNGs) |
| `spritesheet/ships_miscellaneous_sheet(.png/.xml)`, `_retina` | Ships, parts and effects atlas in Starling/Sparrow XML. Note: the retina PNG is also 1024 × 512, so it is not a true 2× sheet                                                                                                 | Optional; individual PNGs are simpler. Decide in P0.7                |
| `tilesheet/tiles_sheet.png`, `_retina`                        | 96 tiles of 64 × 64 (16 × 6 grid, no margin); retina 128 × 128                                                                                                                                                                | Arena map                                                            |
| `vector/*.svg`, `*.swf`                                       | Vector sources                                                                                                                                                                                                                | Not used at runtime                                                  |
| `sounds/*.wav`                                                | 26 effects and 2 loops (~6 MB total)                                                                                                                                                                                          | Audio cues; consider converting to OGG/MP3 in P0.7 with sources kept |
| `logo_jungle_gaming.svg`                                      | Brand logo                                                                                                                                                                                                                    | Menu corner, as in the samples                                       |
| `ui_scene_background.png`                                     | 918 × 515 blurred scene                                                                                                                                                                                                       | Menu background                                                      |
| `preview.png`, `sample*.png`                                  | Reference images of the expected look                                                                                                                                                                                         | Design reference only, never shipped                                 |

## 2. Ships: colour × damage stage

`ships/ship_N.png`, N = 1..24, is a 6 × 4 grid: **colour = (N − 1) mod 6**, **stage = ⌊(N − 1) / 6⌋**.

| Stage | N     | Meaning              |
| ----- | ----- | -------------------- |
| 0     | 1–6   | Intact               |
| 1     | 7–12  | Damaged (torn sails) |
| 2     | 13–18 | Heavily damaged      |
| 3     | 19–24 | Wreck (grey)         |

| Colour index | 0     | 1             | 2           | 3         | 4    | 5          |
| ------------ | ----- | ------------- | ----------- | --------- | ---- | ---------- |
| Sail         | white | black (skull) | red (cross) | green (x) | blue | yellow (x) |

Verified by eye on `ship_1`, `ship_2`, `ship_7`, `ship_13`, `ship_19`, `ship_24` and `preview.png`. The art is drawn with the bow (the pointed end) at the bottom and the flagpole at the stern; ship views add a half turn to the heading (D36). Dinghies (`dinghy_large_1..3`, `dinghy_small_1..3`) are available for future small enemies.

## 3. Tile sheet

`tiles/tile_N` is column `(N − 1) mod 16`, row `⌊(N − 1) / 16⌋` of `tilesheet/tiles_sheet.png`. Used in `content/arena/`:

| Tiles                    | Content                             |
| ------------------------ | ----------------------------------- |
| 1–3, 17–19, 33–35        | Sand island, 3 × 3                  |
| 6–9, 22–25, 38–41, 54–57 | Grass island with a sand rim, 4 × 4 |
| 73                       | Open water, tiles seamlessly        |
| 49–51, 65–67             | Rocks and mossy rocks (decoration)  |
| 70–72                    | Plants (decoration)                 |

Measured in the browser (mean colour difference across a shared edge): the designed neighbours differ by about 1 to 8, while repeated inner tiles differ by up to 43, so each island keeps its drawn size (D37).

## 4. Effects and ship parts

- `effects/explosion_1..3` (large to small), `effects/fire_1..2` (flames for damaged ships).
- `ship_parts/cannon_ball` is the projectile; `cannon`, `cannon_mobile`, `cannon_loose` for turrets or debris; `hull_*`, `sail_*`, `flag_*`, `pole`, `nest`, `crew_*`, `wood_*` allow composed ships and debris (`wood_*` as splinters on hit).

## 5. UI atlas frames

| Family   | Frames                                                                                                                                                                                                                                        |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| menu     | `panel_menu` (9-slice 32/40), `title_pirate_battle`, `button_primary_{normal,hover,pressed,disabled}`, `button_secondary_{normal,pressed}`                                                                                                    |
| controls | `button_round_{normal,hover,pressed}` (with `icon_center`, `icon_render_size`), icons `close`, `fire_front`, `fire_left`, `fire_right`, `forward`, `home`, `minus`, `pause`, `play`, `plus`, `restart`, `settings`, `turn_left`, `turn_right` |
| hud      | `counter_panel`, `health_frame`, `health_fill_{green,amber,red}`, `enemy_health_frame`, `enemy_health_fill_{green,red}`, `icon_heart`, `icon_score`, `icon_time`                                                                              |

The `ui` block of each frame gives `alpha_bounds` and layout rectangles in logical (1×) pixels from the sprite's top-left; the atlas `meta.ui` confirms `untrimmed_sprite_top_left` coordinates.

## 6. Sounds

| Group    | Files                                                                                                                |
| -------- | -------------------------------------------------------------------------------------------------------------------- |
| Cannons  | `cannon_fire_1..3`, `cannon_broadside`, `cannonball_water_hit_1..2`                                                  |
| Ships    | `ship_wood_hit_1..2`, `ship_collision`, `ship_explosion_1..2`, `ship_sinking`, `ship_sailing_loop`                   |
| Match    | `game_start`, `game_pause`, `game_resume`, `game_complete`, `game_over`, `score_point`, `health_low`, `time_warning` |
| UI       | `ui_click`, `ui_hover`, `ui_open`, `ui_close`, `ui_back`                                                             |
| Ambience | `ocean_ambience_loop`                                                                                                |

Mapping from domain events to sounds is data in `src/content/audio/sound-cues.ts`.
