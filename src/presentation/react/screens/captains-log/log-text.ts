// Formats shared by the ranking and the history tables.
import { formatClock } from '../../text/format-clock';

const dateFormat = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeStyle: 'short' });

export function formatPlayedAt(iso: string): string {
  return dateFormat.format(new Date(iso));
}

export function formatDuration(seconds: number): string {
  return formatClock(Math.floor(seconds));
}

export function setupText(sessionSeconds: number, spawnIntervalSeconds: number): string {
  return `${String(sessionSeconds)} s matches, an enemy every ${String(spawnIntervalSeconds)} s`;
}
