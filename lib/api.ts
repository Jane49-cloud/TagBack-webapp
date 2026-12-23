import { API_URL } from './config';

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  /** Public endpoints: do not send the session cookie */
  anonymous?: boolean;
}

function extractErrorMessage(data: unknown): string {
  if (!data || typeof data !== 'object') return 'Request failed. Please try again.';

  const obj = data as {
    error?: unknown;
    details?: { fieldErrors?: Record<string, string[] | undefined>; formErrors?: string[] };
  };

  const fieldErrors = obj.details?.fieldErrors;
  if (fieldErrors) {
    for (const [field, messages] of Object.entries(fieldErrors)) {
      if (messages && messages.length > 0) return `${field}: ${messages[0]}`;
    }
  }

  const formErrors = obj.details?.formErrors;
  if (formErrors && formErrors.length > 0) return formErrors[0];

  if (typeof obj.error === 'string' && obj.error.length > 0) return obj.error;

  return 'Request failed. Please try again.';
}

export async function api<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15_000);
  try {
    const res = await fetch(`${API_URL}${path}`, {
      signal: controller.signal,
      method: options.method ?? 'GET',
      credentials: options.anonymous ? 'omit' : 'include',
      headers: options.body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    });
    const body = await res.text();
    let data: unknown;
    try {
      data = JSON.parse(body);
    } catch {
      if (!res.ok) throw new ApiError('Request failed. Please try again.', res.status);
      if (res.status !== 204) throw new ApiError('Unexpected server response. Please try again.', 502);
    }
    if (!res.ok) throw new ApiError(extractErrorMessage(data), res.status);
    return data as T;
  } catch (err) {
    if (err instanceof ApiError) throw err;
    if (controller.signal.aborted) throw new ApiError('Request timed out. Please try again.', 408);
    throw new ApiError('Unable to reach Homuway servers. Check your connection.', 0);
  } finally {
    clearTimeout(timeout);
  }
}

export function getErrorMessage(err: unknown, fallback = 'Something went wrong'): string {
  if (err instanceof Error && err.message) return err.message;
  return fallback;
}
