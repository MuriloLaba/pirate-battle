// Remaining time as the HUD shows it.

/** `m:ss`, e.g. 2:00, 0:09; seconds are rounded up. */
export function formatClock(seconds: number): string {
  const whole = Math.max(0, Math.ceil(seconds));
  const minutes = Math.floor(whole / 60);
  return `${String(minutes)}:${String(whole % 60).padStart(2, '0')}`;
}
