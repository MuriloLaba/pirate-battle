// How the Pixi stage is drawn. Gameplay sizes come from the gameplay config; these are rendering
// choices only.

export interface StageConfig {
  /** Clear colour: the open-sea blue of the water tiles, also used for the letterbox bars. */
  readonly backgroundColor: number;
  /** Highest renderer resolution; 2 keeps phones sharp without rendering 3× pixels. */
  readonly maxResolution: number;
}

export const stageConfig: StageConfig = {
  backgroundColor: 0x3aa6cf,
  maxResolution: 2,
};
