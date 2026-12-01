// One recorded match (DA-01, DA-02): who played, when, how it went and with which settings. Shared
// by the Axios client and the MSW handlers, so both read and write exactly this shape.
import { z } from 'zod';

export const endReasons = ['time-up', 'destroyed'] as const;

/** The settings a match is compared by in the ranking (DA-03): the two the player can change. */
export const matchSetupSchema = z.object({
  sessionSeconds: z.number().positive(),
  spawnIntervalSeconds: z.number().positive(),
});

export type MatchSetup = z.infer<typeof matchSetupSchema>;

export const matchRecordSchema = z.object({
  /** Made by the client when the match ends; the same id always means the same match (DA-08). */
  matchId: z.uuid(),
  playerId: z.uuid(),
  playerName: z.string().min(1).max(24),
  /** ISO 8601 time the match ended. */
  playedAt: z.iso.datetime(),
  score: z.number().int().nonnegative(),
  /** Active play time, without pauses, seconds. */
  durationSeconds: z.number().nonnegative(),
  endReason: z.enum(endReasons),
  setup: matchSetupSchema,
});

export type MatchRecord = z.infer<typeof matchRecordSchema>;

/** The answer to recording a match: the stored record, and whether this request created it. */
export const recordMatchResponseSchema = z.object({
  record: matchRecordSchema,
  created: z.boolean(),
});

export type RecordMatchResponse = z.infer<typeof recordMatchResponseSchema>;
