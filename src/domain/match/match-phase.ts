/**
 * Phase of a match as the simulation sees it. Pause is not a phase: a paused match is simply not
 * stepped (ARCHITECTURE §4). Systems declare the phases they run in; the pipeline skips the rest.
 */
export type MatchPhase = 'running' | 'ended';
