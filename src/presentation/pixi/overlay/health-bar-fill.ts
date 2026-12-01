import type { HealthBarLook } from '../../../content/overlay/health-bars';

export class EmptyHealthBarError extends Error {
  constructor() {
    super('A health bar look needs at least one fill.');
    this.name = 'EmptyHealthBarError';
  }
}

/** The fill sprite for a health fraction: the first whose threshold the fraction is above. */
export function healthBarFillSprite(look: HealthBarLook, fraction: number): string {
  const fill = look.fills.find((candidate) => fraction > candidate.above) ?? look.fills.at(-1);
  if (!fill) throw new EmptyHealthBarError();
  return fill.sprite;
}
