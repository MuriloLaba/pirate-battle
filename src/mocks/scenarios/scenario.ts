// What a network scenario can do to a mock request (MS-03 to MS-08): which data set answers, how
// long an answer takes, and how a request fails. Latency comes from a seeded random source, so a
// scenario behaves the same on every run (MS-10).
import type { RandomSource } from '../../shared/random/random-source';

export type MockRoute = 'leaderboard' | 'player-matches' | 'record-match';

export interface MockRequest {
  readonly route: MockRoute;
  /** Page asked for, reads only. */
  readonly page: number | null;
  readonly random: RandomSource;
}

/** network: the connection drops · hang: no answer, the client times out · status: an HTTP error */
export type MockFailure =
  | { readonly kind: 'network' }
  | { readonly kind: 'hang' }
  | { readonly kind: 'status'; readonly status: number; readonly code: string };

/** standard: the fixtures · empty: no records at all · many: several times the fixtures */
export type MockDataset = 'standard' | 'empty' | 'many';

export interface NetworkScenario {
  readonly label: string;
  readonly description: string;
  readonly dataset: MockDataset;
  /** Milliseconds before the answer. */
  latency(request: MockRequest): number;
  /** A failure instead of the answer, or nothing. */
  failure?(request: MockRequest): MockFailure | undefined;
  /** Stores a new record, then never answers that first request (MS-07). */
  readonly hangAfterFirstWrite?: boolean;
}
