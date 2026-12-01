import { describe, expect, it } from 'vitest';

import type { MatchStatus } from '../../../../application/match/match-status';
import { announcementFor } from './match-announcements';

const status = (patch: Partial<MatchStatus> = {}): MatchStatus => ({
  phase: 'running',
  pauseReason: null,
  score: 0,
  secondsLeft: 60,
  endReason: null,
  health: 100,
  maxHealth: 100,
  ...patch,
});

describe('match announcements (UI-07)', () => {
  it('announces the start once', () => {
    expect(announcementFor(null, status())).toBe('The battle has begun.');
    expect(announcementFor(status(), status({ secondsLeft: 59 }))).toBeNull();
  });

  it('never announces the ticking clock or the score', () => {
    expect(announcementFor(status({ secondsLeft: 30 }), status({ secondsLeft: 29 }))).toBeNull();
    expect(announcementFor(status({ score: 1 }), status({ score: 2 }))).toBeNull();
  });

  it('announces a resume, but leaves the pause to its dialog', () => {
    const paused = status({ pauseReason: 'manual' });
    expect(announcementFor(status(), paused)).toBeNull();
    expect(announcementFor(paused, status())).toBe('Battle resumed.');
  });

  it('warns once when the time runs low', () => {
    expect(announcementFor(status({ secondsLeft: 11 }), status({ secondsLeft: 10 }))).toBe(
      '10 seconds left.',
    );
    expect(announcementFor(status({ secondsLeft: 10 }), status({ secondsLeft: 9 }))).toBeNull();
  });

  it('warns once when the hull is badly damaged', () => {
    expect(announcementFor(status({ health: 40 }), status({ health: 30 }))).toBe(
      'Your hull is badly damaged.',
    );
    expect(announcementFor(status({ health: 30 }), status({ health: 20 }))).toBeNull();
  });

  it('says nothing once the match has ended', () => {
    expect(announcementFor(status(), status({ phase: 'ended', endReason: 'time-up' }))).toBeNull();
  });
});
