// Turns what Axios throws into an ApiFailure the app understands: timeout, offline, server,
// client, or an answer that does not match the contract.
import { isAxiosError } from 'axios';
import { ZodError } from 'zod';

import { ApiFailure } from '../../application/ports/match-records-api';

export function toApiFailure(error: unknown): ApiFailure {
  if (error instanceof ApiFailure) return error;
  if (error instanceof ZodError) return new ApiFailure('invalid-response');
  if (isAxiosError(error)) {
    if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
      return new ApiFailure('timeout');
    }
    const status = error.response?.status;
    if (status === undefined) return new ApiFailure('offline');
    return new ApiFailure(status >= 500 ? 'server' : 'client', status);
  }
  return new ApiFailure('offline');
}
