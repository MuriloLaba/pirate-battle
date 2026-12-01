import axios, { type AxiosInstance } from 'axios';

export interface HttpClientOptions {
  /** Prefix of every API path, for example `/api`. */
  readonly baseUrl: string;
  /** Request timeout in milliseconds; a timed-out request rejects with code `ECONNABORTED`. */
  readonly timeoutMs: number;
}

/** The single Axios instance every API module uses (ST-05). Created once in `app/`. */
export function createHttpClient({ baseUrl, timeoutMs }: HttpClientOptions): AxiosInstance {
  return axios.create({
    baseURL: baseUrl,
    timeout: timeoutMs,
    headers: { Accept: 'application/json' },
  });
}
