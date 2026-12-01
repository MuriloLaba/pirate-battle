// Plays the scenario on one request (MS-03 to MS-08): waits its latency, then answers with its
// failure, or with nothing so the handler answers normally.
import { delay, HttpResponse } from 'msw';

import type { ApiErrorBody } from '../../contracts/api-routes';
import type { MockRoute } from '../scenarios/scenario';
import type { MockNetwork } from './mock-network';

export function errorResponse(status: number, code: string, message: string): Response {
  const body: ApiErrorBody = { error: { code, message } };
  return HttpResponse.json(body, { status });
}

/** A Response that ends the request, or undefined to let the handler answer. */
export async function applyScenario(
  network: MockNetwork,
  route: MockRoute,
  page: number | null,
): Promise<Response | undefined> {
  // A page about to reload into another scenario answers nothing more (see start-mock-server).
  if (network.isClosed()) return HttpResponse.error();
  const scenario = network.scenario();
  const request = { route, page, random: network.random };
  await delay(scenario.latency(request));
  const failure = scenario.failure?.(request);
  if (!failure) return undefined;
  switch (failure.kind) {
    case 'network':
      return HttpResponse.error();
    case 'hang':
      await delay('infinite');
      return HttpResponse.error();
    case 'status':
      return errorResponse(failure.status, failure.code, `Mock scenario: ${failure.code}`);
  }
}
