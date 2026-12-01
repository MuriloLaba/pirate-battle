// Every network scenario of the mock API (MS-03 to MS-09), one entry each. Pick one with
// `?scenario=<id>` or on the Options screen; `success` is the default.
import { randomInt } from '../../shared/random/random-source';
import type { MockFailure, MockRequest, NetworkScenario } from './scenario';

const quick = ({ random }: MockRequest) => randomInt(random, 60, 200);
const always = (failure: MockFailure) => (): MockFailure => failure;
const unavailable: MockFailure = { kind: 'status', status: 503, code: 'unavailable' };

export const networkScenarios = {
  success: {
    label: 'Success',
    description: 'Every request answers within 200 ms.',
    dataset: 'standard',
    latency: quick,
  },
  empty: {
    label: 'Empty lists',
    description: 'No captain has recorded a match yet.',
    dataset: 'empty',
    latency: quick,
  },
  'many-pages': {
    label: 'Many pages',
    description: 'Ten times the usual records, for paging.',
    dataset: 'many',
    latency: quick,
  },
  slow: {
    label: 'Slow',
    description: 'Every answer takes 2.5 s.',
    dataset: 'standard',
    latency: () => 2500,
  },
  'variable-latency': {
    label: 'Variable latency',
    description: 'Answers take between 0.1 s and 2 s.',
    dataset: 'standard',
    latency: ({ random }) => randomInt(random, 100, 2000),
  },
  'out-of-order': {
    label: 'Out of order',
    description: 'Page 1 answers after 1.5 s, other pages at once, so answers cross.',
    dataset: 'standard',
    latency: ({ page }) => (page === 1 ? 1500 : 100),
  },
  timeout: {
    label: 'Timeout',
    description: 'No request ever answers; the client gives up.',
    dataset: 'standard',
    latency: quick,
    failure: always({ kind: 'hang' }),
  },
  offline: {
    label: 'Connection failure',
    description: 'Every request loses its connection.',
    dataset: 'standard',
    latency: quick,
    failure: always({ kind: 'network' }),
  },
  'client-error': {
    label: 'HTTP 400',
    description: 'The API rejects every request as bad.',
    dataset: 'standard',
    latency: quick,
    failure: always({ kind: 'status', status: 400, code: 'bad-request' }),
  },
  'server-error': {
    label: 'HTTP 500',
    description: 'The API fails every request.',
    dataset: 'standard',
    latency: quick,
    failure: always({ kind: 'status', status: 500, code: 'server-error' }),
  },
  'ranking-down': {
    label: 'Ranking read fails',
    description: 'The ranking answers 503; history and recording work.',
    dataset: 'standard',
    latency: quick,
    failure: ({ route }) => (route === 'leaderboard' ? unavailable : undefined),
  },
  'history-down': {
    label: 'History read fails',
    description: 'The match history answers 503; ranking and recording work.',
    dataset: 'standard',
    latency: quick,
    failure: ({ route }) => (route === 'player-matches' ? unavailable : undefined),
  },
  'write-timeout': {
    label: 'Timeout after recording',
    description: 'A new match is stored, but the first answer never comes; the resend finds it.',
    dataset: 'standard',
    latency: quick,
    hangAfterFirstWrite: true,
  },
  outage: {
    label: 'API down',
    description: 'Everything answers 503 until you switch back to Success.',
    dataset: 'standard',
    latency: quick,
    failure: always(unavailable),
  },
} as const satisfies Record<string, NetworkScenario>;

export type NetworkScenarioId = keyof typeof networkScenarios;

export const defaultScenarioId: NetworkScenarioId = 'success';

export function isNetworkScenarioId(id: string | null | undefined): id is NetworkScenarioId {
  return id !== null && id !== undefined && Object.hasOwn(networkScenarios, id);
}
